# Grand Theft Auto IV Native Port for Nintendo Switch

GTA4NX is a native port of Grand Theft Auto IV for Nintendo Switch, based on the static recompilation of the original Xbox 360 executable.

Experience Liberty City directly on Nintendo Switch hardware, with an optimized native rendering pipeline, improved performance, corrected graphics, custom settings and continued development.

No game files are included. You must provide your own legitimate copy of Grand Theft Auto IV.

> [!IMPORTANT]
> **GTA4NX v163 — Master Edition is the current recommended release.**
>
> v163 fixes the mission crashes reported in previous versions (*No Love Lost*, *Paper Trail* and Elizabeta's missions) and adds full support for streaming with switch-frame-tap, with better performance while streaming. It keeps all of v158's optimizations.
>
> Recent community testing has reported performance between **26 and 30 FPS at stock clock speeds**, while an overclocked Nintendo Switch OLED achieved an average of **32 FPS**, with a recorded maximum of **41 FPS at 960×540**.
>
> Development remains active, with further performance improvements and Episodes from Liberty City support currently in development.

https://github.com/user-attachments/assets/1d96c072-dab0-4d0d-b4e4-3d3f17e054a4

## Installer

https://kabba536.github.io/Grand-Theft-Auto-IV-Native-Port-Nintendo-Switch/

## Download

### GTA4NX v163 — Master Edition

**[Download the latest release](https://github.com/kabba536/Grand-Theft-Auto-IV-Native-Port-Nintendo-Switch/releases/tag/v163-master-edition)**

Version 163 builds on v158, the most complete and visually stable GTA4NX release so far, and adds:

- **Mission crashes fixed.** The game no longer closes during the motorbike chase in *No Love Lost*, before the rocket hits the helicopter in *Paper Trail*, or in Elizabeta's missions. These crashes were not caused by memory or overclocking: the crash logs sent by testers all pointed to one function of the recompiled code that had a trap where a call belonged. v163 replaces it with the correct call.
- **Streaming with switch-frame-tap.** The game no longer closes when a stream starts, and while streaming GTA4NX leaves CPU core 3 to the stream for better performance. Without streaming, everything runs exactly as in v158.
- **All of v158's improvements** to performance, graphics, lighting, reflections, memory management, shader processing and gameplay stability.

Always download the runtime package from the release page.

**Do not mix executables, configuration files or shader caches from different versions.**

Previous releases remain available for historical purposes.

## Performance

The following results include recent community testing on actual Nintendo Switch hardware.

Performance varies depending on internal resolution, console model, clock speeds, location, time of day, traffic, weather and graphical effects.

### Latest community benchmark

**Nintendo Switch OLED — GTA4NX v158**

| Configuration | Value |
|---|---:|
| Internal resolution | 960 × 540 |
| CPU | 1785 MHz |
| GPU | 921 MHz |
| Memory | 1600 MHz |
| Minimum reported FPS | **27 FPS** |
| Average reported FPS | **32 FPS** |
| Maximum reported FPS | **41 FPS** |

### Community-reported gameplay performance

| Configuration | Reported performance |
|---|---|
| Stock clock speeds — 540p | **26–30 FPS** |
| Overclocked Switch OLED — 540p | **32 FPS average** |
| Maximum reported performance | **41 FPS** |
| Additional community reports | **27–30 FPS**, with occasional drops to 20–25 FPS |

These results are individual community reports rather than controlled benchmarks across every console and gameplay scenario.

A consistent 30 FPS experience across the entirety of Liberty City remains one of the project's main development objectives.

### Overclocking

Overclocking is optional.

GTA4NX can run at stock Nintendo Switch clock speeds. Higher clock speeds may improve performance, reduce frame-time spikes and help maintain smoother gameplay in demanding areas.

The clock speeds listed above describe an individual community test and should not be interpreted as universally safe or recommended settings.

## Graphics and visual improvements

Version 158 includes extensive corrections to the rendering pipeline.

### Lighting and HDR

- Corrected excessive white brightness.
- Improved HDR exposure calculations.
- Improved lighting consistency.
- Corrected shader arithmetic.
- Improved preservation of the original game's visual atmosphere.

### Shadows

- Improved vehicle and pedestrian shadows.
- Corrected shadow rendering inconsistencies.
- Improved depth-buffer handling.
- Corrected previously reported disappearing and flickering geometry.

### Reflections and transparency

- Improved vehicle reflections.
- Corrected reflection mipmap handling.
- Improved window and glass rendering.
- Corrected transparency inconsistencies.
- Addressed several previously reported flickering issues.

### Rendering optimizations

- Improved GPU synchronization.
- Reduced redundant graphics operations.
- Improved GPU resource management.
- Optimized shader processing.
- Improved rendering-state handling.
- Improved depth-buffer restoration.
- Improved graphics memory management.
- Reduced unnecessary memory transfers.

## CPU and system optimizations

GTA4NX includes ongoing optimization work designed specifically for Nintendo Switch hardware.

Development areas include:

- Multicore processing.
- Parallel rendering.
- CPU thread scheduling.
- Native ARM64 execution.
- Profile-guided optimization (PGO).
- Audio processing.
- Animation and job-worker processing.
- Memory allocation.
- Resource streaming.
- Texture management.
- Shader and pipeline caching.
- Frame-time consistency.

Further improvements are actively being developed, particularly for demanding city areas and stock-clock performance.

## GTA4NX Custom Menu

GTA4NX includes a custom in-game settings menu designed to allow players to configure their gameplay experience directly from the console.

### Opening the menu

Press the following buttons simultaneously:

**L + R + D-PAD UP**

The menu includes options for:

- Internal rendering resolution.
- Graphics settings.
- Performance settings.
- Frame-rate configuration.
- Control configuration.
- Advanced rendering options.
- Additional gameplay and system settings.

### Recommended performance configuration

Players looking for higher and more consistent frame rates can select:

**960 × 540 (540p)**

For players who prefer higher image quality, higher internal resolutions are also available, although these may increase GPU workload.

Some settings require a game restart before taking effect.

## Stability and playability

Version 163 fixes the mission crashes reported by the community in v158 and earlier versions. The fix was found through the `rex_crash.log` files sent by testers.

Version 158 underwent developer testing and community validation.

During the latest developer testing sessions:

- No crashes were encountered.
- No mission-breaking issues were encountered.
- General exploration and driving remained playable.
- Combat and mission gameplay remained functional.
- Previously reported major graphical regressions were addressed.
- The game remained playable without overclocking.

The community has also reported encouraging results regarding gameplay performance and responsiveness.

These observations apply to the reported testing sessions and do not guarantee that every mission, location or hardware configuration is free from issues.

## How it works

GTA4NX is not an emulator.

The original Xbox 360 PowerPC executable is statically recompiled ahead of time into native ARM64 machine code.

This allows Grand Theft Auto IV to execute directly on Nintendo Switch hardware.

The port includes a dedicated platform implementation and native rendering pipeline, together with audio processing, resource management, input handling, shader translation and hardware-specific optimizations.

The objective is to preserve the original Grand Theft Auto IV experience while making the best possible use of the Nintendo Switch's hardware.

## Requirements

- Nintendo Switch running custom firmware, such as Atmosphère.
- Your own legitimate Grand Theft Auto IV Xbox 360 disc image (USA).
- Grand Theft Auto IV Title Update 8 (`TU_1A581VI_...`).
- Approximately 10 GB of free storage on the SD card.
- Homebrew Menu running in title mode.

Overclocking is optional.

## Installation

1. Download the GTA4NX v163 runtime package from the GitHub Releases page, or use the [installer](https://kabba536.github.io/Grand-Theft-Auto-IV-Native-Port-Nintendo-Switch/).

2. Extract the package to the root of your Nintendo Switch SD card.

3. The runtime files should be installed in:

   ```text
   sdmc:/switch/gta4nx/
   ```

4. The runtime package includes:

   - `gta4nx.nro`
   - `gta4.toml`
   - Precompiled shader cache
   - Shader cache index

5. Extract your own Grand Theft Auto IV disc image and copy the game files and Title Update 8 to the corresponding installation directories:

   ```text
   sdmc:/switch/gta4nx/install/gta4_disc/
   sdmc:/switch/gta4nx/install/TU_1A581VI_.../
   ```

6. Open any installed Nintendo Switch game while holding **R** to enter the Homebrew Menu in title mode.

7. Select GTA IV.

8. Allow the initial installation and resource preparation to complete.

9. Enjoy Liberty City on your Nintendo Switch.

> [!WARNING]
> Do not launch GTA4NX through the Album application. Applet mode does not provide sufficient memory for the game.

**Spanish installation guide:** [Guía de instalación en español](INSTALL_ES.md)

## Updating from an older version

Copy the complete `switch` folder from the v163 release package to the root of your SD card and replace the corresponding runtime files.

Always use the executable, configuration file and shader cache provided together with the same release.

Do not mix runtime components from older builds.

Back up your save data and custom settings before updating.

## Known limitations

Despite the substantial improvements introduced up to v163, the Nintendo Switch still has hardware limitations.

- Extremely demanding city scenes may temporarily reduce frame rates.
- Heavy traffic, collisions, particles and complex lighting can increase processing costs.
- Stock clock speeds may result in occasional delayed texture loading.
- Initial shader and resource preparation may cause temporary stuttering.
- Performance varies depending on the selected internal resolution.
- Some players report that the lighting brightness shifts a few times when leaving an interior. This is under investigation.
- A perfectly locked 30 FPS experience across every area of Liberty City remains a development goal.

Further optimization and community testing are ongoing.

## Development roadmap

Future development will focus on:

- [ ] Consistently stable 30 FPS gameplay.
- [ ] Further CPU optimization.
- [ ] Further GPU optimization.
- [ ] Improved performance at stock clock speeds.
- [ ] Reduced frame-time spikes.
- [ ] Improved texture streaming.
- [ ] Further memory and resource-management improvements.
- [ ] Additional shader optimizations.
- [ ] Continued stability and compatibility testing.
- [ ] Additional custom menu improvements.
- [ ] Gyroscope support.
- [ ] Episodes from Liberty City support.
  - [ ] The Lost and Damned.
  - [ ] The Ballad of Gay Tony.

### Episodes from Liberty City

Development of Episodes from Liberty City support is currently underway.

Initial development milestones include:

- Xbox 360 executable analysis.
- Static recompilation.
- Native ARM64 compilation.
- Compilation of 1,435 shaders.
- SDK integration.
- Independent EFLC runtime development.

The expansions are not yet available for public gameplay.

The objective is to eventually deliver the complete Grand Theft Auto IV experience on Nintendo Switch, including both expansions.

## Reporting problems

If you encounter an issue, please open a GitHub issue and provide:

- GTA4NX version.
- Nintendo Switch model.
- Handheld or docked mode.
- Internal rendering resolution.
- CPU, GPU and memory clock speeds.
- Location in Liberty City.
- Description of the issue.
- Approximate gameplay duration before the issue occurred.
- Screenshots or video recordings, if available.
- Game logs compressed as a ZIP. If the game closed, include `logs/rex/rex_crash.log`: it shows exactly where the game stopped.

Logs directory:

```text
sdmc:/switch/gta4nx/logs/
```

Do not upload copyrighted game files, disc images or title updates.

## Support the project

GTA4NX is a free, non-commercial community project.

Countless hours have been invested in development, optimization, testing and correcting graphical issues to bring Grand Theft Auto IV to Nintendo Switch.

If you appreciate the work and would like to support continued development, you can contribute through PayPal.

**[Support GTA4NX through PayPal](https://www.paypal.com/pt/digital-wallet/send-receive-money/send-money)**

Recipient:

`kabbapaypal@gmail.com`

Contributions will be reinvested in development costs and future projects requested by the community.

Donations are entirely optional. They do not purchase access, features or guarantee release dates.

See [SUPPORT.md](SUPPORT.md) for additional information.

## Credits

**Kabba536** — GTA4NX development, Nintendo Switch optimizations, graphical corrections, performance improvements, custom in-game menu and project maintenance.

This Nintendo Switch port builds upon contributions, tools and technical foundations from the following projects and developers:

- **[Liberty Recompiled](https://github.com/OZORDI/LibertyRecomp)** — Original static recompilation of Grand Theft Auto IV for Xbox 360.
- **[LibertyRecompAndroid](https://github.com/vaduur/LibertyRecompAndroid)** (vaduur) — ARM64 porting foundations.
- **ReXGlue** (Tom Clay), derived from **Xenia** (Ben Vanik and contributors) — Xbox 360 recompilation runtime.
- **TheGabr0** — Shared technical foundations.
- **reNut** — Rendering and Xbox 360 porting foundations.
- **mesa-switch** (danfromtico, NaGaa95) — Nintendo Switch graphics development foundations.
- **StevensND** — Need for Speed: Most Wanted Nintendo Switch port and technical reference.
- **switchbrew / devkitPro** — Nintendo Switch homebrew libraries and development toolchain.
- **FFmpeg** — Audio decoding.
- **Community testers** — Gameplay testing, performance reports, bug reports and feedback.

Additional third-party notices and licensing information are provided in the corresponding project files.

Special thanks to everyone supporting, testing and contributing to the project.

## Source code

GTA4NX is distributed under the GNU General Public License v3 (GPL-3.0), subject to applicable third-party licensing terms.

Corresponding source code and build modifications must be made available in accordance with the applicable license requirements.

Building the project requires your own legitimate game executable.

No copyrighted game files are distributed with this project.

## License and disclaimer

See [LICENSE](LICENSE) for licensing information.

Grand Theft Auto IV and all associated intellectual property belong to Rockstar Games and Take-Two Interactive.

This is an independent, non-commercial fan project.

It is not affiliated with, sponsored by or endorsed by Rockstar Games, Take-Two Interactive or Nintendo.

Users must provide their own legitimate copy of Grand Theft Auto IV.

---

**Grand Theft Auto IV on Nintendo Switch.**

**Welcome to Liberty City.**

The project continues.
