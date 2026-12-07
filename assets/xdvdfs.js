/* GTA4NX - leitor de ISO da Xbox 360 (XDVDFS) que corre no browser.
 * A ISO e lida aos pedacos a partir do disco do proprio utilizador: nada e enviado para lado nenhum.
 * Funciona tambem no Node (para os testes): module.exports. */
(function (root) {
  'use strict';

  var SECTOR = 2048;
  var MAGIC = 'MICROSOFT*XBOX*MEDIA';
  // Onde comeca a particao do jogo: ISO so da particao (xiso), XGD2 (GTA IV), XGD1, XGD3.
  var PARTITION_OFFSETS = [0, 0xFD90000, 0x18300000, 0x2080000];

  // O disco USA para o qual o port e gerado (default.xex, execution info).
  var EXPECTED = { titleId: 0x545407F2, version: 5, mediaId: 0x6AC07221 };

  function latin1(bytes, start, len) {
    var s = '';
    for (var i = 0; i < len; i++) s += String.fromCharCode(bytes[start + i]);
    return s;
  }
  function u16le(b, o) { return b[o] | (b[o + 1] << 8); }
  function u32le(b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; }
  function u32be(b, o) { return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0; }

  // read(offset, length) -> Promise<Uint8Array>; size: tamanho total da ISO em bytes.
  function XIso(read, size) {
    this.read = read;
    this.size = size;
    this.partition = -1;
    this.rootSector = 0;
    this.rootSize = 0;
  }

  XIso.prototype.open = async function () {
    for (var i = 0; i < PARTITION_OFFSETS.length; i++) {
      var p = PARTITION_OFFSETS[i];
      var at = p + 32 * SECTOR;
      if (at + SECTOR > this.size) continue;
      var v = await this.read(at, SECTOR);
      if (latin1(v, 0, 20) === MAGIC && latin1(v, 0x7EC, 20) === MAGIC) {
        this.partition = p;
        this.rootSector = u32le(v, 20);
        this.rootSize = u32le(v, 24);
        return true;
      }
    }
    return false;
  };

  XIso.prototype.offsetOf = function (sector) { return this.partition + sector * SECTOR; };

  // As entradas de uma pasta: uma arvore binaria dentro dos setores da pasta.
  XIso.prototype.readDir = async function (sector, size) {
    if (!size) return [];
    var bytes = await this.read(this.offsetOf(sector), size);
    var out = [], seen = {}, stack = [0];
    while (stack.length) {
      var off = stack.pop();
      if (off + 14 > bytes.length || seen[off]) continue;
      seen[off] = true;
      var left = u16le(bytes, off), right = u16le(bytes, off + 2);
      if (left === 0xFFFF && right === 0xFFFF) continue;  // enchimento no fim de um setor
      var nameLen = bytes[off + 13];
      if (off + 14 + nameLen > bytes.length) continue;
      out.push({
        name: latin1(bytes, off + 14, nameLen),
        sector: u32le(bytes, off + 4),
        size: u32le(bytes, off + 8),
        isDir: (bytes[off + 12] & 0x10) !== 0
      });
      if (left && left !== 0xFFFF) stack.push(left * 4);
      if (right && right !== 0xFFFF) stack.push(right * 4);
    }
    out.sort(function (a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    return out;
  };

  // Todos os ficheiros e pastas: [{path, isDir, sector, size}], pais antes dos filhos.
  XIso.prototype.walk = async function () {
    var list = [], queue = [{ path: '', sector: this.rootSector, size: this.rootSize }];
    var dirs = 0;
    while (queue.length) {
      var d = queue.shift();
      if (++dirs > 100000) throw new Error('directory tree too large');
      var entries = await this.readDir(d.sector, d.size);
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        if (!e.name || e.name === '.' || e.name === '..' || /[\\/]/.test(e.name)) continue;
        var path = d.path ? d.path + '/' + e.name : e.name;
        list.push({ path: path, isDir: e.isDir, sector: e.sector, size: e.size });
        if (e.isDir) queue.push({ path: path, sector: e.sector, size: e.size });
      }
    }
    return list;
  };

  // A execution info do default.xex (cabecalho XEX2, big endian).
  function parseXex(b) {
    if (b.length < 0x18 || latin1(b, 0, 4) !== 'XEX2') return null;
    var count = u32be(b, 0x14);
    for (var i = 0; i < count && 0x18 + i * 8 + 8 <= b.length; i++) {
      var key = u32be(b, 0x18 + i * 8), val = u32be(b, 0x1C + i * 8);
      if (key === 0x00040006 && val + 20 <= b.length) {
        return {
          mediaId: u32be(b, val),
          version: u32be(b, val + 4),
          baseVersion: u32be(b, val + 8),
          titleId: u32be(b, val + 12),
          disc: b[val + 18],
          discCount: b[val + 19]
        };
      }
    }
    return null;
  }

  XIso.prototype.readXexInfo = async function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (!e.isDir && e.path.toLowerCase() === 'default.xex') {
        return parseXex(await this.read(this.offsetOf(e.sector), Math.min(e.size, 65536)));
      }
    }
    return null;
  };

  function hex8(n) { return ('00000000' + (n >>> 0).toString(16).toUpperCase()).slice(-8); }

  var api = { XIso: XIso, parseXex: parseXex, EXPECTED: EXPECTED, SECTOR: SECTOR, hex8: hex8,
              PARTITION_OFFSETS: PARTITION_OFFSETS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GTA4NXIso = api;
})(typeof self !== 'undefined' ? self : this);
