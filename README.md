\# tgsofts Interactive Lab — Project Template 🧪⚡



A clean, modular, zero-dependency template for building bilingual (Hebrew / English) interactive STEM \& educational web laboratories using vanilla HTML, CSS, HTML5 Canvas, and the Web Audio API.



\---



\## 🎯 Project Context \& Architecture Rules (For AI \& Developers)

When generating a new laboratory from this template, strictly follow this architecture:



1\. \*\*Zero Dependencies:\*\* Pure Vanilla JS, HTML5 Canvas (`800x440`), and procedural Web Audio API (`sound.js`).

2\. \*\*Fixed Core Files (Do Not Modify):\*\*

&#x20;  - `style.css` — Light, Monday-inspired card UI with 10 colored tab dots (`blue`, `green`, `purple`, `orange`, `pink`, `cyan`, `indigo`, `red`, `teal`, `gold`) and responsive mobile tab scrolling.

&#x20;  - `sound.js` — Built-in tactile audio synthesizer (`SoundFX.tick()`, `SoundFX.pop()`, `SoundFX.chime()`, `SoundFX.thud()`, `SoundFX.toggleMute()`).

&#x20;  - `app.js` — Generic controller that automatically binds `sim1`..`sim10` (`Sim1`..`Sim10`), handles RTL/LTR language switching, renders controls/presets/metrics, and encodes experiment state into shareable URLs.

3\. \*\*Standardized Naming Convention:\*\*

&#x20;  - Simulation files are always named `sim-1.js` through `sim-10.js`.

&#x20;  - Each file exports an IIFE module named `Sim1` through `Sim10` with the exact interface:

&#x20;    `{ state, getControls, setParam, reset, togglePlay, getMetrics, update, draw }`

&#x20;  - Translation keys in `i18n.js` use `tabSim1`..`tabSim10` and `formulaSim1`..`formulaSim10`.

&#x20;  - Presets in `presets.js` use keys `sim1`..`sim10`.

4\. \*\*Control Types Supported by `app.js`:\*\*

&#x20;  - \*\*Slider (default):\*\* `{ key, label, min, max, step, unit, val }`

&#x20;  - \*\*Toggle:\*\* `{ key, label, type: "toggle", val, options: \[{ value, label }] }`

5\. \*\*Standard Chained Footer:\*\*

&#x20;  Always include `tgsofts`, phone (`0525914007`), email (`tziongvili@gmail.com`), and a subtle link to the \*\*immediately preceding lab\*\* in the series (`https://tgsofts.github.io/<prev-lab>/`).

6\. \*\*Code Generation Rule:\*\*

&#x20;  Generate simulation files in small batches (2–3 files per message) and use `new Array(...)` when initializing short numeric arrays to ensure clean copy-pasting without formatting truncation.



\---



\## 📂 Template Folder Structure

```text

template/

├── index.html      # Replace LAB\_NAME and PREV\_LAB\_SLUG / PREV\_LAB\_NAME

├── style.css       # Fixed UI stylesheet

├── sound.js        # Fixed Web Audio API sound engine

├── app.js          # Fixed generic simulation controller

├── i18n.js         # Bilingual dictionary (he / en) to populate per lab

├── presets.js      # Quick experiment presets (sim1..sim10) to populate per lab

├── sim-1.js        # Simulation module 1 (exports Sim1)

├── ...

└── sim-10.js       # Simulation module 10 (exports Sim10)

```



\---



\## 🚀 Quick Workflow for a New Lab

1\. Duplicate the `template/` folder and rename it to `<lab-name>/`.

2\. In `index.html`, replace `LAB\_NAME` with `<lab-name>`, and update the footer link (`PREV\_LAB\_SLUG` \& `PREV\_LAB\_NAME`) to point to the previous lab in the series.

3\. Generate `i18n.js`, `presets.js`, and `sim-1.js` through `sim-10.js`.

4\. Test locally in browser and deploy to `https://tgsofts.github.io/<lab-name>/`.



\---



\*\*Created by tgsofts\*\*  

📞 0525914007  

✉️ tziongvili@gmail.com



