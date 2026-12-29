# Cosmic Atlas

**Explore the Solar System, the Milky Way, and the wider universe in your browser.**

Cosmic Atlas is an interactive 3D astronomy experience built with Next.js, React Three Fiber, and astronomical reference data. Follow planets and moons, explore distant galaxies, and run hands-on simulations in the Astronomy Lab. This edition is maintained by **Prabhmannat Singh**.

[Features](#explore) · [Run locally](#run-locally) · [Controls](#controls) · [Astronomy Lab](#astronomy-lab) · [Data and accuracy](#data-and-accuracy) · [License and credits](#license-and-credits)

## See it in action

![A tour of Cosmic Atlas, from Earth and the Solar System to the Astronomy Lab](docs/media/cosmic-atlas-tour.webp)

[Watch the recorded tour (MP4)](docs/media/cosmic-atlas-tour.mp4)

| Earth and object profiles | Solar System |
| --- | --- |
| ![Earth with its object profile and follow controls](docs/media/cosmic-earth.png) | ![Solar System with orbit lines and planets](docs/media/cosmic-solar-system.png) |
| Milky Way | Astronomy Lab |
| ![The Milky Way and labeled objects](docs/media/cosmic-galaxy.png) | ![Astronomy Lab experiments](docs/media/cosmic-lab.png) |

[View the Body Observatory screenshot](docs/media/cosmic-observatory.png)

### A wider view

The universe view brings the Local Group and large-scale structures into one scene:

![Zoomed-out view of the Local Group and the surrounding universe in Cosmic Atlas](docs/media/cosmic-universe-wide.png)

### Galaxies to explore

The observatory gallery also includes these astronomical images. The images below are observations, while the interactive scenes are visualizations.

| Andromeda Galaxy (M31) | Triangulum Galaxy (M33) |
| --- | --- |
| ![Infrared image of the Andromeda Galaxy](public/images/gallery/target/m31.jpg) | ![Infrared image of the Triangulum Galaxy](public/images/gallery/target/m33.jpg) |
| [NASA/JPL-Caltech](https://images.nasa.gov/details/PIA26276) | [NASA/JPL-Caltech](https://images.nasa.gov/details/PIA11970) |

| Large Magellanic Cloud | Small Magellanic Cloud |
| --- | --- |
| ![Infrared image of the Large Magellanic Cloud](public/images/gallery/target/lmc.jpg) | ![Composite image of the Small Magellanic Cloud](public/images/gallery/target/smc.jpg) |
| [NASA/JPL-Caltech/STScI](https://images.nasa.gov/details/PIA07136) | [ESA/NASA/JPL-Caltech/CSIRO/NANTEN2/C. Clark (STScI)](https://images.nasa.gov/details/PIA25164) |

## Explore

- **Four scales:** move between planet, Solar System, galaxy, and universe views using the control panel or keyboard shortcuts.
- **Interactive Solar System:** view planetary orbits, moons, comets, and asteroids; select an object to inspect its properties and fly to or follow it.
- **Deep-space destinations:** explore the Milky Way, Sagittarius A*, the Orion Nebula, nearby galaxies, and other modeled astronomical objects.
- **Exploration controls:** open the side panel to adjust simulation speed, audio, orbit lines, labels, display effects, and automatic tours.
- **Object profiles:** read descriptions and catalog facts, inspect selected imagery, and follow a link to the corresponding Wikipedia topic.
- **Cosmic events:** trigger solar-flare and coronal-mass-ejection demonstrations and observe events in the simulation.
- **Responsive controls:** use mouse and keyboard on desktop or touch gestures and compact panels on mobile.

## Astronomy Lab

Open **Controls → Enter the Astronomy Lab**, or visit `/lab` while the app is running.

| Experience | What you can explore |
| --- | --- |
| Midsummer Twin Meteor Showers | Explore a night sky and meteor-shower observing field. |
| Body Observatory | Choose from 23 close-up targets and adjust observation parameters. |
| Total Solar Eclipse | Explore recreated eclipse events and their timelines. |
| Lunar Eclipse | Explore total, partial, and penumbral eclipse scenarios. |

Gallery images are labeled as observations or illustrations. Observational image credits and source links appear on the relevant observatory cards; additional asset information is in [the attribution guide](docs/attribution.md).

## Run locally

**Requirements:** Node.js 22 or newer, npm, and a modern browser with WebGL support. Hardware-accelerated graphics are recommended.

```bash
git clone https://github.com/PRABHMANNAT/Computational-Astronomy-Simulations.git
cd Computational-Astronomy-Simulations
npm ci
npm run dev:3100
```

Open **http://localhost:3100/**. If port 3100 is occupied, use `npm run dev:3200` and open port 3200 instead. The ordinary `npm run dev` command uses Next.js's default port 3000.

To create a production static export:

```bash
npm run build
npx serve out
```

`npm run build` writes the static site to `out/`. Serve that directory with a static web server; opening files directly from the filesystem can prevent resources and routes from loading.

## Controls

| Action | Control |
| --- | --- |
| Rotate / zoom / pan | Drag / scroll / right-drag |
| Select an object | Click or tap it |
| Switch views | `1` planet · `2` Solar System · `3` galaxy · `4` universe |
| Pause or resume | `Space` |
| Mute or unmute | `M` |
| Toggle orbit lines / labels | `O` / `L` |
| Fly to selected object | `F` |
| Previous / next tour stop | `[` / `]` |
| Hide or show interface | `H` |
| Galaxy reference frame / vertical expansion | `G` / `V` in galaxy view |

On touch screens, drag to rotate and pinch to zoom. Shortcuts are ignored while typing in an input. Some older material in [the controls guide](docs/en/controls.md) describes the upstream interface; the controls shown in the app take precedence.

### Direct links

- `/?body=earth` — open the main simulation focused on Earth.
- `/lab` — open the Astronomy Lab.
- `/lab/observatory` — browse close-up targets.
- `/lab/observatory/betelgeuse` — open a specific observatory target.
- `/?mode=kiosk&tour=all` — start an automatic tour; interaction pauses it temporarily.

Replace `localhost:3100` with the address where you host the static export.

## Project structure

```text
src/app/                 Next.js pages, layouts, and lab routes
src/components/Scene/    Solar System, galaxy, and universe scenes
src/components/Lab/      Interactive lab and observatory experiences
src/components/UI/       Controls, object profiles, and loading screen
src/data/                Catalog entries and gallery image credits
src/hooks/               Shared React hooks
src/store/               Zustand simulation state
src/utils/               Astronomy, rendering, and navigation utilities
public/data/             Baked catalog and survey data
public/textures/         Planetary and celestial textures
docs/                    Guides, science notes, and project media
```

## Development

```bash
npm run type-check  # TypeScript
npm run lint        # ESLint
npm test            # Jest and React Testing Library
npm run build       # Production static export
```

Cosmic Atlas starts in English and offers free access to simulations. Tests cover the public routes and exercise the legacy supporter components separately. See [the changelog](CHANGELOG.md) for recent changes.

**Stack:** Next.js 16, React 19, TypeScript, Three.js, React Three Fiber, GLSL, Zustand, Tailwind CSS, Web Audio API, and Jest.

### Optional Cloudflare Web Analytics

By default, the static export sends no Cloudflare analytics requests. To enable collection, register the production hostname in Cloudflare Web Analytics. Set both variables for the production build in Vercel and redeploy.

| Variable | Value |
| --- | --- |
| `CLOUDFLARE_WEB_ANALYTICS_HOSTNAME` | The registered hostname only, such as `example.com`, without a scheme, port, or path |
| `CLOUDFLARE_WEB_ANALYTICS_TOKEN` | The 32-character hexadecimal public site token from the site's beacon snippet |

The token is public in the exported page. Never supply an API key or account token. The beacon runs only on the exact configured hostname, so preview URLs and local builds stay separate.

## Data and accuracy

The project draws on sources including NASA/JPL, Gaia DR3, SIMBAD, the 2MASS Redshift Survey, and DSS2. Orbits and object information use scientific reference data where available. Some sizes, distances, motion, event frequencies, visual effects, and sound are adjusted for clarity or artistic presentation; the app is an educational visualization rather than a precision navigation tool. See [science notes](docs/en/science-notes.md), [how it works](docs/en/how-it-works.md), and [asset attribution](docs/attribution.md).

## License and credits

This edition is maintained by **Prabhmannat Singh**. Copyright in contributions belongs to their respective authors; Prabhmannat Singh is credited for contributions to this edition. See [NOTICE](NOTICE.md).

Cosmic Atlas is derived from [Stellar Odyssey](https://github.com/HowardZlh/stellar-odyssey) by HowardZlh and contributors. The source code remains available under the [GNU Affero General Public License v3.0](LICENSE). Upstream copyright and license notices remain in effect; this repository does not claim ownership of upstream contributions. Third-party images, textures, fonts, models, and datasets may have separate terms. The original **Stellar Odyssey** name and identity are not granted by the upstream open-source license.
