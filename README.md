# Md Arif Shekh — Portfolio

An immersive single-page portfolio built around one idea: the site should look
like the thing I actually work on. Every element is framed the way an object
detector frames what it has found, and the background is a latent space you fly
through as you scroll.

**Live:** https://arifshekhk8.github.io/portfolio/

![Social card: the name inside a detection box labelled "person 0.98", over a neural point cloud](./public/og-image.jpg)

---

## What is in here

| Section | What it holds |
| --- | --- |
| Hero | Name, portrait inside a detection box, a `class:` line that scrambles between roles, and four headline numbers |
| About | Bio, education record, languages |
| Experience | Current role: full-time Full-Stack Developer at Real Capita Group since October 2026 |
| Work | 12 projects with the numbers that were actually measured, filterable, each opening a full case study, plus 7 smaller builds |
| Journey | 17 dated milestones from SSC in 2019 to now |
| Skills | 5 banks of segmented level meters |
| Awards | 6 competition results, 8 participations, 9 certificates and letters in a lightbox |
| Contact | Email, profiles, references, and a form that composes a mailto |

## The design

Machine-vision telemetry. A navy-void base with mint teal for confident
signal and amber for measured values, on a scan grid under a grain plate.

- **Display:** Bricolage Grotesque
- **Prose:** Newsreader
- **Telemetry:** JetBrains Mono

The recurring motif is the detection box: four corner brackets and a class
label carrying a confidence score. It frames the name and the
portrait in the hero, project cards on hover, and the cursor itself, which locks
onto whatever it is pointing at.

## The 3D layer

No models, no textures, no downloaded art. All of it is generated in GLSL.

**`NeuralField`** seeds 9,000 points across 14 z-planes with heavy jitter, so
the cloud reads as stacked network layers rather than a starfield. Each point
carries its own drift phase, takes pointer parallax weighted by depth, and
recycles through a modulo on z, which is what makes the forward flight
endless. An activation pulse sweeps along z and briefly brightens whatever it
crosses. Positions come from a seeded mulberry32 generator, so the scene is
identical on every visit.

**`ScanGrid`** is a ground plane with a derivative-based anti-aliased grid and
a scan line running toward the horizon.

Scroll position and pointer position live in refs, not state, so moving the
mouse or the page never re-renders the React tree.

### Performance

Three device tiers are probed from CPU cores, device memory, pointer type and
WebGL support:

| Tier | Particles | DPR | Bloom |
| --- | --- | --- | --- |
| high | 9,000 | 1–1.5 | yes |
| mid | 3,800 | 1–1.5 | no |
| low | none, static gradient instead | 1 | no |

`prefers-reduced-motion` forces the low tier, skips the preloader and reveals
all content immediately. The three.js bundle sits behind a dynamic import, so
first paint costs about 85 KB gzipped rather than 345 KB.

**`FrameDriver`** decides when the scene draws. It caps the canvas at 30 fps,
eases the drift to a stop after six seconds without input, and stops drawing
entirely until the visitor moves, scrolls or types again. It also stops when
the tab goes to the background. The scene clock only advances with drawn
frames, so the field picks up where it left off.

Content is never hidden behind JavaScript: the scroll-reveal styles are scoped
to a class React adds on mount, so if the bundle fails or stalls the page still
reads as plain content.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the build
npm run lint     # oxlint
```

The CV is built from [`cv/cv.html`](cv/cv.html). Print it to
`public/Md-Arif-Shekh-CV.pdf` from Chrome (A4, no headers or footers) after
editing.

Pushing to `main` builds and publishes to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The Vite base
path switches to `/portfolio/` when `DEPLOY_TARGET=gh-pages`, so local dev and
the deployed site both work without editing anything.

## Layout

```
src/
  data/        every piece of content: profile, experience, projects, skills, journey, achievements
  sections/    Hero, About, Employment, Work, Journey, Skills, Awards, Contact, Footer
  components/
    canvas/    Experience, FrameDriver, NeuralField, ScanGrid, Effects
    ui/        Nav, Cursor, Preloader, DetectionBox, ProjectCard, CaseStudy, Lightbox
  hooks/       useScrollProgress, usePointer, useReveal, useScrollSpy, useScramble
  styles/      tokens, reset, base, motifs, and one file per section
  utils/       device tier probe
public/
  certificates/  certificate scans as WebP previews, plus original PDFs where available
```

Content lives entirely in `src/data`. Adding a project means adding an object
to `projects.js`; nothing in the components needs touching. Link public
repositories only: a project with an empty `links` list says its code is private.

## Built with

React 19 · Three.js · React Three Fiber · postprocessing · Vite 8 · Sass ·
lucide-react · oxlint

## Contact

- Email: [shekharif409@gmail.com](mailto:shekharif409@gmail.com)
- GitHub: [@arifshekhk8](https://github.com/arifshekhk8)
- LinkedIn: [arif-shekh](https://www.linkedin.com/in/arif-shekh/)
- Kaggle: [@arifshekh](https://www.kaggle.com/arifshekh)
