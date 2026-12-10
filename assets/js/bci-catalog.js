(function () {
  // Color palettes for Color-by / Legend modes: Modality, Species, and Task
  const METHOD_COLORS = {
    "Utah Array": "#ffb44f", // warm amber (intracortical Utah arrays)
    MEA: "#ff8c69",         // coral-orange (other intracortical MEAs: FMA, microwire, etc.)
    Neuropixels: "#ffe066", // bright gold (intracortical high-density probe)
    ECoG: "#63d6ff",        // luminous cyan (outer dura / cortical surface)
    sEEG: "#bea1ff",        // bright violet (mid-depth penetrating)
    DBS: "#ff89c0",         // pink/magenta (deep subcortical STN/thalamus)
    fMRI: "#9ca4ff",        // indigo (extracranial whole-brain)
  };

  const SPECIES_COLORS = {
    Human: "#63d6ff",       // cyan
    NHP: "#ffb44f",         // amber
    Mouse: "#bea1ff",       // violet
    Songbird: "#5ce4a8",    // emerald
  };

  const TAG_COLORS = {
    cursor: "#63d6ff",
    speech: "#ff89c0",
    finger: "#ff8c69",
    "reach-grasp": "#ffb44f",
    "motor-imagery": "#9ca4ff",
    perception: "#56f0d2",
    vision: "#7ec8ff",
    naturalistic: "#d29cff",
    // Meta tags (filters only; Color-by Task ignores these)
    "closed-loop": "#5ce4a8",
    "open-loop": "#9ad0b0",
    chronic: "#ffe066",
    benchmark: "#b8c7d9",
    longitudinal: "#c4a484",
  };

  // Curated datasets with:
  // - `method` / `species` / `lab` as a string or array (multi-tag filters)
  // - `lab` tags link same-lab edges & drive the Lab filter chips
  // - `sublab` (specific site/collaborator detail shown on card)
  // - `papers` (estimated published papers using the dataset -> drives node radius)
  // - cleaned `tags` (no overlap with method or species)
  // - anatomical `region`, `depth`, and SVG coordinates `(x, y)` in 880x620 brain space
  const DATA = [
{
    "id": "braingate-20yr",
    "name": "BrainGate 20-year array yield & cursor decoding (2026)",
    "method": "Utah Array",
    "species": "Human",
    "n": "14 participants (20 arrays)",
    "lab": "BrainGate",
    "sublab": "Multi-site",
    "authors": "Downey, Hochberg",
    "papers": 18,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 466,
    "y": 136,
    "insight": "Multi-site clinical iBCI: long-horizon array yield and cursor-decoding SNR across the first 14 BrainGate/BrainGate2 participants—emphasizes longevity and electrode count scaling over a single task design.",
    "scale": "2,289 yield sessions; 729 closed-loop cursor sessions; sessions typically ~2–5 h (≈2×/week)",
    "task": "Cursor control (Radial-8, grid, Fitts, variants); yield from all research sessions",
    "tags": ["cursor", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.x0k6djj1h",
    "paper": "Downey et al., 2026",
    "paperUrl": "https://www.nature.com/articles/s41591-026-04530-3"
  },
{
    "id": "mindful",
    "name": "MINDFUL — unsupervised iBCI instability monitoring (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (T5, T11)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Pun, Hochberg",
    "papers": 8,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 447,
    "y": 140,
    "insight": "Same Utah/BrainGate hardware lineage, different question: label-free instability monitoring under a fixed decoder—tracks when to recalibrate rather than maximizing peak bitrate.",
    "scale": "T5: 6 sessions / ~1.4 h over 28 days; T11: 15 sessions / ~2.4 h over ~4 months",
    "task": "Closed-loop 2D cursor (random target; center-out point-and-click)",
    "tags": ["cursor", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.n2z34tn5s",
    "paper": "Pun et al., 2024",
    "paperUrl": "https://doi.org/10.1038/s42003-024-06784-4"
  },
{
    "id": "t12-speech",
    "name": "T12 attempted speech → text BCI (BrainGate) (2023)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T12)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Willett, Henderson",
    "papers": 48,
    "region": "Ventral precentral (6v) + area 44",
    "depth": "Intracortical",
    "x": 403,
    "y": 249,
    "insight": "Large-vocabulary attempted-speech → text iBCI: 25 sessions of sentence production from ventral premotor / Broca arrays—distinct from handwriting (H2) and cursor tasks.",
    "scale": "12,100 sentences across ~25 sessions (~4 months); ~41±4 min neural data/day; ~140 min/day incl. breaks",
    "task": "Attempted speaking of cued sentences (plus orofacial instructed-delay blocks)",
    "tags": ["speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.x69p8czpq",
    "paper": "Willett et al., 2023",
    "paperUrl": "https://doi.org/10.1038/s41586-023-06377-x"
  },
{
    "id": "nomad",
    "name": "NOMAD — unsupervised multi-day cursor recalibration (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T11)",
    "lab": "BrainGate",
    "sublab": "Emory",
    "authors": "Karpowicz, Pandarinath",
    "papers": 14,
    "region": "Motor cortex (M1 hand area)",
    "depth": "Intracortical",
    "x": 442,
    "y": 176,
    "insight": "Nonlinear Manifold Alignment with Dynamics (NoMAD) for unsupervised iBCI decoder stabilization—human T11 release; paper also analyzes separate monkey motor datasets.",
    "scale": "2 NWB sessions · 192-ch 20-ms binned spikes + cursor/target",
    "task": "Cursor / memory-guided blocks used to evaluate unsupervised recalibration",
    "tags": ["cursor", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.q83bk3jtp",
    "paper": "Karpowicz et al., 2025",
    "paperUrl": "https://doi.org/10.1038/s41467-025-59652-y"
  },
{
    "id": "gesture-t5-t11",
    "name": "Attempted hand-gesture encoding (T5/T11) (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (T5, T11)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Vargas-Irwin, Hochberg",
    "papers": 10,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 457,
    "y": 135,
    "insight": "Attempted hand-gesture encoding in precentral ensembles—discrete gesture vocabulary vs continuous cursor or speech.",
    "scale": "8,249 attempted hand gestures (processed features)",
    "task": "Attempted hand gestures with intracortical arrays",
    "tags": ["finger", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.cvdncjtcq",
    "paper": "Vargas-Irwin et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Vargas-Irwin%20et%20al.%2C%202024"
  },
{
    "id": "wodlinger-arm-control",
    "name": "10-DoF anthropomorphic prosthetic arm control (2015)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL",
    "authors": "Wodlinger, Collinger",
    "papers": 26,
    "region": "Motor cortex (M1 arm/hand)",
    "depth": "Intracortical",
    "x": 475,
    "y": 145,
    "insight": "Human Utah-array motor cortex recordings for high-DoF prosthetic arm reach/grasp/hand-shape control (Wodlinger/Downey/Collinger, UPitt RNEL).",
    "scale": "Clinical iBCI sessions · 7–10 DoF robotic arm control",
    "task": "Attempted reach, orientation, and hand shaping for anthropomorphic prosthetic arm control",
    "tags": ["reach-grasp", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000954",
    "paper": "Wodlinger et al., 2015",
    "paperUrl": "https://doi.org/10.1088/1741-2560/12/1/016011"
  },
{
    "id": "link",
    "name": "LINK — years-long macaque 2-DoF finger BMI (2025)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "1 (Monkey N)",
    "lab": "Chestek",
    "sublab": "University of Michigan",
    "authors": "Temmar, Chestek",
    "papers": 12,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 461,
    "y": 179,
    "insight": "Dexterous finger BMI lineage: years-long 2-DoF finger manipulandum with SBP/TCR features—optimized for chronic finger decoding and long-timescale ML benchmarks.",
    "scale": "312 sessions on 303 days spanning 1,242 days",
    "task": "2-DoF finger manipulandum (center-out & random); chronic M1",
    "tags": ["finger", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/001201",
    "paper": "Temmar et al., 2025",
    "paperUrl": "https://chesteklab.github.io/LINK_dataset/"
  },
{
    "id": "nason-finger-bmi",
    "name": "Closed-loop individuated finger-group BMI (Chestek) (2021)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 (monkeys N, W)",
    "lab": "Chestek",
    "sublab": "University of Michigan",
    "authors": "Nason, Chestek",
    "papers": 18,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 429,
    "y": 149,
    "insight": "Closed-loop intracortical BMI for simultaneous independent index vs middle-ring-small finger-group movements (Chestek lab, Michigan).",
    "scale": "Utah-array M1 · multi-session closed-loop finger control",
    "task": "Real-time linear decoding of two individuated finger groups",
    "tags": ["finger", "closed-loop"],
    "url": "https://dandiarchive.org/dandiset/000953",
    "paper": "Nason et al., 2021",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2021.08.009"
  },
{
    "id": "mc-maze",
    "name": "NLB MC_Maze — macaque delayed maze reaching (2010)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "1 (Jenkins)",
    "lab": ["Shenoy", "Churchland"],
    "sublab": "Stanford / Columbia",
    "authors": "Churchland, Shenoy",
    "papers": 165,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 421,
    "y": 167,
    "insight": "Neural Latents Benchmark (NLB’21) motor-cortex set: macaque M1+PMd Utah-array delayed maze reaches—classic preparatory dynamics / population-geometry corpus (NLB ships standard + scaled S/M/L splits).",
    "scale": "NLB’21 MC_Maze · full session 2,869 trials + larger maze split",
    "task": "Delayed maze reaching with many reach conditions",
    "tags": ["reach-grasp", "benchmark"],
    "url": "https://dandiarchive.org/dandiset/000128",
    "paper": "Churchland et al., 2010",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2010.09.015"
  },
{
    "id": "sabes-indy-loco",
    "name": "NLB MC_RTT / Sabes Indy–Loco continuous reaching (2017)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 (Indy, Loco)",
    "lab": "Sabes",
    "sublab": "UCSF",
    "authors": "O'Doherty, Sabes",
    "papers": 145,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 451,
    "y": 185,
    "insight": "Neural Latents Benchmark (NLB’21) MC_RTT session (self-paced random-target reaches) drawn from the Sabes Indy/Loco macaque M1 continuous-reaching corpus—widely reused for decoder and latent-dynamics work beyond NLB.",
    "scale": "NLB’21 MC_RTT curated session · parent Indy/Loco release ~47 sessions",
    "task": "Self-paced random-target continuous reaching with hand kinematics",
    "tags": ["reach-grasp", "chronic", "benchmark"],
    "url": "https://doi.org/10.5281/zenodo.3854034",
    "paper": "O'Doherty et al., 2017",
    "paperUrl": "https://doi.org/10.1088/1741-2552/aa9e95"
  },
{
    "id": "miller-nu-motor",
    "name": "Northwestern M1/PMd reach & wrist-force Utah arrays (2018)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "multiple macaques",
    "lab": ["Miller", "Slutzky"],
    "sublab": "Northwestern",
    "authors": "Gallego",
    "papers": 95,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 435,
    "y": 122,
    "insight": "Standard macaque M1/PMd spiking datasets during center-out reach, random-target reach, and isometric wrist tasks—foundational for latent manifold & decoder alignment studies.",
    "scale": "Multi-session M1/PMd Utah array + EMG / wrist-force recordings",
    "task": "Center-out reach, random-target reach, and isometric wrist force tasks",
    "tags": ["finger", "reach-grasp"],
    "url": "https://github.com/limblab",
    "paper": "Gallego et al., 2020",
    "paperUrl": "https://doi.org/10.1038/s41593-019-0555-4"
  },
{
    "id": "area2-bump",
    "name": "NLB Area2_Bump — macaque area 2 reach perturbations (2020)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "1 macaque (NLB session release)",
    "lab": ["Miller", "Slutzky"],
    "sublab": "Northwestern",
    "authors": "Chowdhury, Miller",
    "papers": 85,
    "region": "Somatosensory area 2",
    "depth": "Intracortical",
    "x": 500,
    "y": 149,
    "insight": "Neural Latents Benchmark (NLB’21) somatosensory set: area 2 during center-out reaching with unexpected mechanical arm bumps—input-driven corrective / sensory-feedback dynamics (Chowdhury/Miller).",
    "scale": "NLB’21 Area2_Bump · center-out reaches with mechanical arm bumps",
    "task": "Center-out reaching with random mechanical perturbations",
    "tags": ["reach-grasp", "benchmark"],
    "url": "https://dandiarchive.org/dandiset/000127",
    "paper": "Chowdhury et al., 2020",
    "paperUrl": "https://doi.org/10.7554/eLife.48198"
  },
{
    "id": "perich-pmd1",
    "name": "M1/PMd sequential reaching (CRCNS pmd-1) (2018)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 macaques (4 sessions)",
    "lab": "Miller",
    "sublab": "Northwestern",
    "authors": "Perich, Miller",
    "papers": 60,
    "region": "Dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 413,
    "y": 130,
    "insight": "Macaque M1 and dorsal premotor spikes during a sequential reaching task (Perich/Lawlor/Kording/Miller)—CRCNS motor-cortex download, not Flint center-out.",
    "scale": "~385 MB MATLAB · Utah arrays in M1 + PMd during sequential reaches",
    "task": "Sequential on-screen cursor reaches to multiple targets per trial",
    "tags": ["reach-grasp"],
    "url": "https://crcns.org/data-sets/motor-cortex/pmd-1",
    "paper": "Perich et al., 2018",
    "paperUrl": "https://doi.org/10.6080/K0FT8J72"
  },
{
    "id": "pesaran-saccade-reach",
    "name": "Gaze-anchoring reach–saccade (Hagan/Pesaran) (2022)",
    "method": "MEA",
    "species": "NHP",
    "n": "2 macaques",
    "lab": "Pesaran",
    "sublab": "NYU / UPenn",
    "authors": "Hagan, Pesaran",
    "papers": 32,
    "region": "Posterior parietal cortex (PPC)",
    "depth": "Intracortical",
    "x": 569,
    "y": 167,
    "insight": "Parietal reach and saccade-region recordings during coordinated looking and reaching (gaze anchoring)—tests inhibitory communication between areas.",
    "scale": "Large trial database across reach–saccade and saccade-only conditions",
    "task": "Reach–saccade vs saccade-only tasks with second-target delays",
    "tags": ["reach-grasp", "naturalistic", "chronic"],
    "url": "https://github.com/mauhagan/Hagan2022Nature",
    "paper": "Hagan & Pesaran, 2022",
    "paperUrl": "https://doi.org/10.1038/s41586-022-04631-2"
  },
{
    "id": "dmfc-rsg",
    "name": "NLB DMFC_RSG — Ready–Set–Go timing (2019)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "1",
    "lab": "Jazayeri",
    "sublab": "MIT",
    "authors": "Sohn, Jazayeri",
    "papers": 75,
    "region": "Dorsomedial frontal cortex (DMFC)",
    "depth": "Intracortical",
    "x": 372,
    "y": 118,
    "insight": "Neural Latents Benchmark (NLB’21) cognitive-timing set: dorsomedial frontal cortex during Ready–Set–Go interval reproduction—latent states without moment-by-moment kinematics as the primary readout.",
    "scale": "NLB’21 DMFC_RSG · 1 session (interval reproduction; eye/hand Go)",
    "task": "Ready–Set–Go time-interval estimation and reproduction",
    "tags": ["perception", "benchmark"],
    "url": "https://dandiarchive.org/dandiset/000130",
    "paper": "Sohn et al., 2019",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2019.06.012"
  },
{
    "id": "rouse-schieber-reach-grasp",
    "name": "M1 reach-to-grasp with EMG (Rouse/Schieber) (2016)",
    "method": "MEA",
    "species": "NHP",
    "n": "1",
    "lab": ["Rouse", "Schieber"],
    "sublab": "Kansas / Rochester",
    "authors": "Rouse, Schieber",
    "papers": 16,
    "region": "Motor cortex (M1 arm/hand)",
    "depth": "Intracortical",
    "x": 470,
    "y": 173,
    "insight": "Floating microelectrode arrays in monkey M1 during an object×location reach-to-grasp task with intramuscular EMG (Rouse/Schieber).",
    "scale": "2 monkeys · M1 FMAs + 16-ch upper-extremity EMG",
    "task": "Reach to, grasp, and manipulate objects at varied locations",
    "tags": ["reach-grasp", "open-loop"],
    "url": "https://dandiarchive.org/dandiset/000941",
    "paper": "Rouse & Schieber, 2016",
    "paperUrl": "https://doi.org/10.1523/JNEUROSCI.1716-16.2016"
  },
{
    "id": "ppc-finger",
    "name": "PPC Utah-array attempted finger presses (2022)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (NS / P1)",
    "lab": "Andersen",
    "sublab": "Caltech",
    "authors": "Guan, Andersen",
    "papers": 18,
    "region": "Posterior parietal cortex (PPC)",
    "depth": "Intracortical",
    "x": 564,
    "y": 177,
    "insight": "PPC Utah-array attempted finger presses in a tetraplegic participant (Guan/Andersen)—stable finger representational structure after paralysis.",
    "scale": "10 sessions · ~96-ch PPC Utah array · ~4,080 finger-press trials",
    "task": "Attempted finger-press BCI task (PPC Utah array)",
    "tags": ["finger"],
    "url": "https://dandiarchive.org/dandiset/000147",
    "paper": "Guan et al., 2022",
    "paperUrl": "https://doi.org/10.7554/eLife.74478"
  },
{
    "id": "finger-rl",
    "name": "Finger_RL — PPC + motor cortex finger BMI (2023)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2",
    "lab": "Andersen",
    "sublab": "Caltech",
    "authors": "Guan, Andersen",
    "region": "PPC + M1 hand-knob",
    "depth": "Intracortical",
    "x": 554,
    "y": 175,
    "insight": "Bimanual attempted finger movements from PPC and M1 hand-knob arrays—extends PPC_Finger toward right/left hand comparisons.",
    "scale": "PPC + motor-cortex arrays · attempted left/right finger movements",
    "task": "Attempted individual finger movements of right and left hands",
    "tags": ["finger"],
    "url": "https://dandiarchive.org/dandiset/000252",
    "paper": "Guan et al., J Neural Eng 2023",
    "paperUrl": "https://doi.org/10.1088/1741-2552/acd3b1"
  },
{
    "id": "human-npx",
    "name": "Human cortex Neuropixels (acute intraoperative) (2022)",
    "method": "Neuropixels",
    "species": "Human",
    "n": "8 (11 insertions with units)",
    "lab": ["Cash"],
    "sublab": "MGH / Harvard",
    "authors": "Paulk, Cash",
    "papers": 28,
    "region": "Superior temporal gyrus (+ MFG, ventral motor, angular)",
    "depth": "Intracortical",
    "x": 430,
    "y": 318,
    "insight": "Acute intraoperative Neuropixels in human cortex during neurosurgery—depth-resolved populations, not chronic closed-loop BCI.",
    "scale": "~2.8 h total · up to ~100 simultaneous units",
    "task": "Acute intraoperative cortical recording (incl. ventral motor); not closed-loop BCI",
    "tags": ["reach-grasp"],
    "url": "https://dandiarchive.org/dandiset/000397",
    "paper": "Paulk et al., 2022",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2022.05.007"
  },
{
    "id": "tostado-songbird-ra",
    "name": "Songbird RA Neuropixels during singing (2024)",
    "method": "Neuropixels",
    "species": "Songbird",
    "n": "4 zebra finches",
    "lab": ["Gentner", "Gilja"],
    "sublab": "UC San Diego",
    "authors": "Tostado-Marcos, Gilja",
    "papers": 12,
    "region": "RA (song motor nucleus; laryngeal motor cortex analog)",
    "depth": "Intracortical",
    "x": 407,
    "y": 268,
    "insight": "Zebra finch RA (and HVC) Neuropixels during awake naturalistic singing—population dynamics and vocal reconstruction (Tostado-Marcos/Arneodo/Gentner/Gilja).",
    "scale": "Neuropixels 1.0 in RA (± HVC in 2 birds) + song audio",
    "task": "Awake singing; motif-aligned RA population activity and audio reconstruction",
    "tags": ["speech", "naturalistic"],
    "url": "https://dandiarchive.org/dandiset/001046",
    "paper": "Tostado-Marcos et al., 2024",
    "paperUrl": "https://arxiv.org/abs/2407.06244"
  },
{
    "id": "allen-npx",
    "name": "Allen Visual Coding — mouse Neuropixels (2021)",
    "method": "Neuropixels",
    "species": "Mouse",
    "n": "58 mice (passive viewing experiments)",
    "lab": "Allen",
    "sublab": "Allen Institute",
    "authors": "Siegle",
    "papers": 320,
    "region": "Primary visual cortex (V1)",
    "depth": "Intracortical",
    "x": 716,
    "y": 264,
    "insight": "Standardized Neuropixels survey of the mouse visual system during visual stimuli (Allen Brain Observatory)—not a motor BCI, but the main public high-density probe reference.",
    "scale": "Tens of thousands of units across visual cortex, thalamus, hippocampus",
    "task": "Visual stimulus encoding / Neuropixels population physiology",
    "tags": ["perception", "vision"],
    "url": "https://portal.brain-map.org/circuits-behavior/visual-coding-neuropixels",
    "paper": "Siegle et al., 2021",
    "paperUrl": "https://doi.org/10.1038/s41586-020-03171-x"
  },
{
    "id": "ibl-npx",
    "name": "IBL brain-wide Neuropixels during decision-making (2023)",
    "method": "Neuropixels",
    "species": "Mouse",
    "n": "multi-lab cohort",
    "lab": "IBL",
    "sublab": "International Brain Laboratory",
    "authors": "IBL",
    "papers": 90,
    "region": "Multi-region intracortical",
    "depth": "Intracortical",
    "x": 480,
    "y": 305,
    "insight": "Standardized Neuropixels across labs during decision-making—open methods/infrastructure reference for large-scale probe data sharing.",
    "scale": "Brain-wide map release (multi-lab Neuropixels)",
    "task": "Decision-making behavioral task with brain-wide Neuropixels",
    "tags": ["perception"],
    "url": "https://www.internationalbrainlab.org/data",
    "paper": "International Brain Laboratory, Nature 2021",
    "paperUrl": "https://doi.org/10.1038/s41586-021-03287-6"
  },
{
    "id": "ajile12",
    "name": "AJILE12 — naturalistic long-term ECoG + pose (2022)",
    "method": "ECoG",
    "species": "Human",
    "n": "12",
    "lab": ["Brunton", "Rao"],
    "sublab": "UW Neural Systems",
    "authors": "Peterson, Brunton",
    "papers": 38,
    "region": "Sensorimotor Surface",
    "depth": "Subdural / Dura Surface",
    "x": 485,
    "y": 109,
    "insight": "Naturalistic behavior-first ECoG: days of unconstrained movement + pose from epilepsy monitoring—contrast with cued syllable or finger-flexion paradigms.",
    "scale": "55 days · ~1,280 h neural (@ 500 Hz, ≥64 electrodes / participant)",
    "task": "Naturalistic upper-body movement + pose (passive clinical monitoring)",
    "tags": ["naturalistic", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000055",
    "paper": "Peterson et al., 2022",
    "paperUrl": "https://doi.org/10.1038/s41597-022-01280-y"
  },
{
    "id": "miller-ecog",
    "name": "Kai Miller multi-task ECoG library (2019)",
    "method": "ECoG",
    "species": "Human",
    "n": "34 patients",
    "lab": "Kai Miller",
    "sublab": "UW / Stanford SDR",
    "authors": "Miller",
    "papers": 180,
    "region": "Sensorimotor Surface",
    "depth": "Subdural / Dura Surface",
    "x": 454,
    "y": 104,
    "insight": "Harmonized multi-task ECoG library (same amp/settings): fingerflex, gestures, imagery, speech—lets you compare tasks within one recording ecosystem.",
    "scale": "204 datasets across 16 behavioral experiments (~7.8 GB)",
    "task": "Finger flexion, gestures, motor imagery, speech, and more",
    "tags": ["speech", "finger", "motor-imagery"],
    "url": "https://purl.stanford.edu/zk881ps0522",
    "paper": "Miller et al., 2019",
    "paperUrl": "https://doi.org/10.1038/s41562-019-0678-3"
  },
{
    "id": "bcic-iv-4",
    "name": "BCI Competition IV Dataset 4 — ECoG finger flexion (2008)",
    "method": "ECoG",
    "species": "Human",
    "n": "3 (competition release)",
    "lab": "Kai Miller",
    "sublab": "University of Washington",
    "authors": "Miller",
    "papers": 260,
    "region": "Motor Hand Surface",
    "depth": "Subdural / Dura Surface",
    "x": 472,
    "y": 95,
    "insight": "Competition-packaged finger-flexion subset of the Miller library—standardized train/test splits for decoding methods rather than naturalistic behavior.",
    "scale": "Finger-flexion runs @ 1 kHz (48–64 ECoG channels)",
    "task": "Cued individual finger flexion (data-glove labels)",
    "tags": ["finger", "benchmark"],
    "url": "https://www.bbci.de/competition/iv/",
    "paper": "Miller & Schalk, J Neural Eng 2008",
    "paperUrl": "https://doi.org/10.1088/1741-2560/5/1/001"
  },
{
    "id": "bnci-ecog",
    "name": "BNCI ECoG motor imagery (UW / Ojemann) (2012)",
    "method": "ECoG",
    "species": "Human",
    "n": "10",
    "lab": "Kai Miller",
    "sublab": "UW Neurosurgery · Ojemann",
    "authors": "Miller",
    "papers": 42,
    "region": "Premotor / M1 Surface",
    "depth": "Subdural / Dura Surface",
    "x": 469,
    "y": 76,
    "insight": "Classic motor-imagery BCI framing on subdural ECoG—classification of imagery classes, distinct from Chang-style overt speech production grids.",
    "scale": "64–106 subdural ECoG channels / participant",
    "task": "1-class motor-imagery BCI",
    "tags": ["motor-imagery", "benchmark"],
    "url": "https://bnci-horizon-2020.eu/database/data-sets",
    "paper": "Miller et al., 2012",
    "paperUrl": "https://scholar.google.com/scholar?q=Miller%20et%20al.%2C%202012"
  },
{
    "id": "chang-hd-ecog",
    "name": "UCSF HD-ECoG during CV syllable production (2013)",
    "method": "ECoG",
    "species": "Human",
    "n": "4",
    "lab": "Chang",
    "sublab": "UCSF",
    "authors": "Bouchard, Chang",
    "papers": 110,
    "region": "Ventral Sensorimotor / Speech Surface",
    "depth": "Subdural / Dura Surface",
    "x": 294,
    "y": 263,
    "insight": "Speech neuroscience workhorse: dense 256-ch grid over sensorimotor cortex during read-aloud CV syllables—articulatory organization, not motor-imagery BCI classes.",
    "scale": "31 blocks of 256-ch HD-ECoG during CV syllable production",
    "task": "Read-aloud consonant–vowel syllables",
    "tags": ["speech"],
    "url": "https://dandiarchive.org/dandiset/000019",
    "paper": "Bouchard et al., 2013",
    "paperUrl": "https://doi.org/10.1038/nature11911"
  },
{
    "id": "neurotycho-food-tracking",
    "name": "NeuroTycho macaque ECoG — contralateral food tracking (2010)",
    "method": "ECoG",
    "species": "NHP",
    "n": "multiple macaques (incl. K)",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Chao, Nagasaka, Fujii",
    "papers": 55,
    "region": "Frontoparietal Surface",
    "depth": "Subdural / Epidural ECoG",
    "x": 548,
    "y": 188,
    "insight": "Canonical open macaque ECoG arm-decoding corpus—contralateral food tracking with synchronized 1 kHz ECoG + 120 Hz motion (Chao/Fujii).",
    "scale": "Multi-session food-tracking (subdural + epidural variants)",
    "task": "Contralateral hand food-tracking with synchronized motion capture",
    "tags": ["reach-grasp", "chronic"],
    "url": "https://neurotycho.org/food-tracking-task",
    "paper": "Chao et al., 2010",
    "paperUrl": "https://doi.org/10.3389/fneng.2010.00003"
  },
{
    "id": "neurotycho-anesthesia-sleep",
    "name": "NeuroTycho macaque ECoG — anesthesia & sleep (2013)",
    "method": "ECoG",
    "species": "NHP",
    "n": "4 macaques (M1–M4)",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Yanagawa, Chao, Fujii",
    "papers": 40,
    "region": "Lateral Cortical Surface",
    "depth": "Subdural ECoG",
    "x": 566,
    "y": 214,
    "insight": "Whole-hemisphere macaque ECoG across awake, anesthetic (KT/MD/PF), and natural sleep—large-scale conscious vs unconscious information-flow benchmark.",
    "scale": "Multi-agent anesthesia + natural-sleep sessions (1 kHz ECoG)",
    "task": "Eyes-open/closed awake, ketamine/medetomidine/propofol anesthesia, recovery, natural sleep",
    "tags": ["perception", "naturalistic", "chronic"],
    "url": "https://neurotycho.org/anesthesia-and-sleep-task",
    "paper": "Yanagawa et al., 2013",
    "paperUrl": "https://doi.org/10.1371/journal.pone.0080845"
  },
{
    "id": "neurotycho-visual-grating",
    "name": "NeuroTycho macaque ECoG — visual grating directions",
    "method": "ECoG",
    "species": "NHP",
    "n": "macaque (head-fixed)",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Fujii, Nagasaka",
    "papers": 25,
    "region": "Occipital / Temporal Surface",
    "depth": "Subdural ECoG",
    "x": 612,
    "y": 268,
    "insight": "Passive 4 Hz moving-grating ECoG with eye position—surface visual-motion responses complementary to Utah V1/V4 arrays.",
    "scale": "1 kHz ECoG + eye tracking; stimulus events on channel 129",
    "task": "Passive viewing of gratings moving in eight directions (2 s on/off)",
    "tags": ["perception", "vision", "chronic"],
    "url": "https://neurotycho.org/visual-grating-task",
    "paper": "NeuroTycho Visual Grating",
    "paperUrl": "https://wiki.neurotycho.org/Visual_Grating_Task_Details"
  },
{
    "id": "neurotycho-social-competition",
    "name": "NeuroTycho macaque ECoG — social food competition",
    "method": "ECoG",
    "species": "NHP",
    "n": "1 recorded + paired partners",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Fujii, Nagasaka",
    "papers": 30,
    "region": "Frontoparietal Surface",
    "depth": "Subdural ECoG",
    "x": 534,
    "y": 232,
    "insight": "Social-hierarchy food competition with ECoG + dual-monkey motion/eye tracking—rare naturalistic social-motor surface corpus.",
    "scale": "1 kHz ECoG from one monkey; 120 Hz motion (both monkeys + experimenter) + eye tracking",
    "task": "Dyadic food competition under dominant vs submissive pairings",
    "tags": ["reach-grasp", "naturalistic", "chronic"],
    "url": "https://neurotycho.org/social-competition-task",
    "paper": "NeuroTycho Social Competition",
    "paperUrl": "https://wiki.neurotycho.org/"
  },
{
    "id": "neurotycho-emotional-movie",
    "name": "NeuroTycho macaque ECoG — emotional movie viewing",
    "method": "ECoG",
    "species": "NHP",
    "n": "macaque (head-fixed)",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Fujii, Nagasaka",
    "papers": 20,
    "region": "Temporal / Frontoparietal Surface",
    "depth": "Subdural ECoG",
    "x": 588,
    "y": 302,
    "insight": "Six-clip naturalistic movie viewing with synchronized ECoG + eye tracking—affective/visual free-viewing surface dynamics.",
    "scale": "1 kHz ECoG + 120 Hz eye tracking across six movie clips",
    "task": "Passive viewing of six emotional movie clips (no food reward)",
    "tags": ["perception", "vision", "naturalistic", "chronic"],
    "url": "https://neurotycho.org/emotional-movie-task",
    "paper": "NeuroTycho Emotional Movie",
    "paperUrl": "https://wiki.neurotycho.org/Emotional_Movie_Task_Details"
  },
{
    "id": "neurotycho-fixation",
    "name": "NeuroTycho macaque ECoG during central fixation",
    "method": "ECoG",
    "species": "NHP",
    "n": "macaques (128-ch grids)",
    "lab": ["Fujii", "Nagasaka"],
    "sublab": "RIKEN BSI · NeuroTycho",
    "authors": "Fujii, Nagasaka",
    "papers": 18,
    "region": "Frontoparietal Surface",
    "depth": "Subdural ECoG",
    "x": 520,
    "y": 206,
    "insight": "128-channel subdural ECoG during central fixation with dense eye-position sampling—baseline fixation corpus for NeuroTycho analyses.",
    "scale": "128 subdural electrodes · 1 kHz ECoG · 500 Hz eye position (merged multi-day uploads)",
    "task": "Hold gaze at central FP until offset; water/juice reward + beep",
    "tags": ["perception", "vision", "chronic"],
    "url": "https://neurotycho.org/fixation-task",
    "paper": "NeuroTycho Fixation",
    "paperUrl": "https://wiki.neurotycho.org/Fixation_Details"
  },
{
    "id": "visual-ecog",
    "name": "Human visual-cortex ECoG during image viewing (2022)",
    "method": "ECoG",
    "species": "Human",
    "n": "11",
    "lab": ["Winawer"],
    "sublab": "NYU Winawer lab · clinical collaborators",
    "authors": "Groen, Winawer",
    "papers": 18,
    "region": "Occipital / Visual Surface",
    "depth": "Subdural / Dura Surface",
    "x": 720,
    "y": 195,
    "insight": "Visual cortex ECoG during image viewing—perception-oriented grids vs speech/motor BCI grids.",
    "scale": "11 subjects · 2 sessions",
    "task": "Visual stimulation / image viewing with ECoG",
    "tags": ["perception", "vision"],
    "url": "https://openneuro.org/datasets/ds004194",
    "paper": "Groen et al., J Neurosci 2022",
    "paperUrl": "https://doi.org/10.1523/JNEUROSCI.1812-21.2022"
  },
{
    "id": "braintreebank",
    "name": "Brain Treebank — movie-watching sEEG + language parses (2024)",
    "method": "sEEG",
    "species": "Human",
    "n": "10 subjects (~43 h)",
    "lab": ["Kreiman", "Barbu"],
    "sublab": "MIT CSAIL / CBMM · Boston Children’s Hospital",
    "authors": "Wang, Yaari, Kreiman, Barbu",
    "papers": 24,
    "region": "Temporal / Auditory–Speech Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 353,
    "y": 389,
    "insight": "Largest public sEEG corpus of grounded naturalistic language: Hollywood movies with manually corrected transcripts, word onsets, and Universal Dependencies parses aligned to intracranial field potentials (BCH epilepsy monitoring).",
    "scale": "10 subjects · avg ~168 electrodes · ~43 h movie watching · >38k sentences / 223k words",
    "task": "Naturalistic movie watching with linguistically annotated dialogue (speech/language perception)",
    "tags": ["speech", "perception", "vision", "naturalistic"],
    "url": "https://braintreebank.dev/",
    "paper": "Wang, Yaari et al., NeurIPS 2024",
    "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/aefa2385b3f33abf1526ae4e2c208cd9-Abstract-Datasets_and_Benchmarks_Track.html"
  },
{
    "id": "maastricht-3d-reach",
    "name": "Maastricht 3D reaching sEEG (2022)",
    "method": "sEEG",
    "species": "Human",
    "n": "18 participants",
    "lab": "Herff",
    "sublab": "Maastricht University",
    "authors": "Herff",
    "papers": 10,
    "region": "Sensorimotor / Parietal Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 508,
    "y": 178,
    "insight": "Multi-site human sEEG recordings across 18 participants performing 3D goal-directed reaching tasks (co-authored with Christian Herff’s group)—brain-wide motor decoding benchmark.",
    "scale": "18 participants · multi-site sEEG with 3D kinematics",
    "task": "3D goal-directed reaching tasks across distributed human sEEG contacts",
    "tags": ["reach-grasp"],
    "url": "https://www.maastrichtuniversity.nl/",
    "paper": "Herff et al., 2022",
    "paperUrl": "https://scholar.google.com/scholar?q=Christian+Herff+3D+reaching+sEEG"
  },
{
    "id": "dutch-seeg",
    "name": "Dutch single-word reading sEEG (2022)",
    "method": "sEEG",
    "species": "Human",
    "n": "10",
    "lab": "Herff",
    "sublab": "Maastricht–Kempenhaeghe",
    "authors": "Verwoert, Herff",
    "papers": 42,
    "region": "Temporal / Perisylvian Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 372,
    "y": 402,
    "insight": "Speech BCI from distributed sEEG contacts: short, tightly controlled single-word reading—ideal for synthesis/decoding baselines across heterogeneous depth coverage.",
    "scale": "~5 min task / participant (100 words); 1,103 recorded contacts total",
    "task": "Read-aloud single Dutch words",
    "tags": ["speech"],
    "url": "https://doi.org/10.17605/osf.io/nrgx6",
    "paper": "Verwoert et al., 2022",
    "paperUrl": "https://doi.org/10.1038/s41597-022-01542-9"
  },
{
    "id": "du-in-seeg",
    "name": "Du-IN — Chinese word-reading + daily-life sEEG (2024)",
    "method": "sEEG",
    "species": "Human",
    "n": "12",
    "lab": "Liu",
    "sublab": "Du-IN project",
    "authors": "Liu",
    "papers": 12,
    "region": "Temporal / Speech Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 339,
    "y": 396,
    "insight": "Longer sEEG + self-supervised pretraining angle: hours of task and daily-life recordings for masked modeling / discrete-unit speech decoding in Chinese.",
    "scale": "~3 h task + ~12 h non-task wake ≈ ~15 h / participant (@ 2 kHz)",
    "task": "Read-aloud Chinese words (61-word set); plus daily-life sEEG",
    "tags": ["speech", "naturalistic"],
    "url": "https://github.com/liulab-repository/Du-IN",
    "paper": "Liu et al., 2024",
    "paperUrl": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/92559987ee79e42a2b01d534a54682ee-Abstract-Conference.html"
  },
{
    "id": "gentner-seeg",
    "name": "Passive natural-speech listening sEEG (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "10",
    "lab": "Gentner",
    "sublab": "UC San Diego",
    "authors": "Mai",
    "papers": 11,
    "region": "Superior Temporal / Auditory",
    "depth": "Mid-Depth (sEEG)",
    "x": 354,
    "y": 373,
    "insight": "Perception-side speech: 10 epilepsy patients passively listening to conversational passages with comprehension probes—complements production-focused Herff/Chang datasets.",
    "scale": "11 recordings · ~9.1 h total",
    "task": "Passive listening to natural speech",
    "tags": ["speech", "perception"],
    "url": "https://openneuro.org/datasets/ds004703",
    "paper": "Mai et al., 2023",
    "paperUrl": "https://scholar.google.com/scholar?q=Mai%20et%20al.%2C%202023"
  },
{
    "id": "utrecht-film",
    "name": "Pippi — audiovisual film iEEG–fMRI (2022)",
    "method": "sEEG",
    "species": "Human",
    "n": "~51 (iEEG ± fMRI cohort)",
    "lab": "Ramsey",
    "sublab": "UMC Utrecht",
    "authors": "Berezutskaya, Ramsey",
    "papers": 30,
    "region": "Temporal–Occipital Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 691,
    "y": 241,
    "insight": "Pippi Longstocking naturalistic film watching with paired iEEG+fMRI (Berezutskaya et al.)—the PIPPI component of iMINDBench for cross-institution decoding evaluation.",
    "scale": "51 iEEG + 30 fMRI participants (short audiovisual film)",
    "task": "Naturalistic audiovisual perception",
    "tags": ["perception", "vision", "naturalistic"],
    "url": "https://openneuro.org/datasets/ds003688",
    "paper": "Berezutskaya et al., 2022",
    "paperUrl": "https://doi.org/10.1038/s41597-022-01173-0"
  },
{
    "id": "rutishauser-film",
    "name": "Bang! You're Dead — multimodal movie iEEG + fMRI (2024)",
    "method": ["sEEG", "fMRI", "MEA"],
    "species": "Human",
    "n": "20 iEEG (11 with pre-op 3T fMRI)",
    "lab": ["Rutishauser", "Adolphs"],
    "sublab": "Cedars-Sinai / Caltech",
    "authors": "Keles, Adolphs, Rutishauser",
    "papers": 16,
    "region": "Medial temporal / hippocampus",
    "depth": "Mid-Depth (sEEG) + extracranial fMRI",
    "x": 385,
    "y": 420,
    "insight": "Multimodal Bang! You're Dead corpus: single-neuron + LFP/iEEG during epilepsy monitoring (DANDI 000623) with matched pre-surgical 3T fMRI in 11 participants (OpenNeuro ds004798)—movie watching + recognition memory; BYD track in iMINDBench.",
    "scale": "20 participants intracranial (spikes/LFP/iEEG + eye tracking); 11 overlapping fMRI subjects; ~8 min film excerpt",
    "task": "Naturalistic film viewing + recognition memory with multimodal neural, eye-tracking, and fMRI",
    "tags": ["perception", "vision", "naturalistic"],
    "url": "https://dandiarchive.org/dandiset/000623",
    "fmriUrl": "https://openneuro.org/datasets/ds004798/versions/1.0.5",
    "paper": "Keles et al., Sci Data 2024",
    "paperUrl": "https://doi.org/10.1038/s41597-024-03029-1"
  },
{
    "id": "ram-memory",
    "name": "DARPA RAM — intracranial verbal free-recall (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "large RAM cohort",
    "lab": "Litt",
    "sublab": "UPenn · DARPA RAM",
    "authors": "Kahana",
    "papers": 115,
    "region": "Medial Temporal / Memory",
    "depth": "Mid-Depth (sEEG)",
    "x": 495,
    "y": 449,
    "insight": "Verbal free-recall and memory tasks from the Restoring Active Memory program—cognitive iEEG rather than effector BCIs.",
    "scale": "BIDS iEEG free-recall and related memory tasks",
    "task": "Verbal free-recall / memory encoding & retrieval",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds004789",
    "paper": "Kahana et al., 2023",
    "paperUrl": "https://scholar.google.com/scholar?q=Kahana%20et%20al.%2C%202023"
  },
{
    "id": "ieeg-org",
    "name": "IEEG.org — clinical epilepsy iEEG archive (2016)",
    "method": "sEEG",
    "species": "Human",
    "n": "1200+ datasets (portal)",
    "lab": "Litt",
    "sublab": "UPenn",
    "authors": "Wagenaar, Litt",
    "papers": 210,
    "region": "Distributed Cortical–Temporal",
    "depth": "Mid-Depth (sEEG)",
    "x": 406,
    "y": 441,
    "insight": "Portal-scale epilepsy electrophysiology archive (streamable)—not one task, but a primary discovery surface for human iEEG.",
    "scale": "1200+ human/animal intracranial EEG datasets",
    "task": "Clinical epilepsy electrophysiology (heterogeneous tasks/metadata)",
    "tags": ["perception"],
    "url": "https://www.ieeg.org/",
    "paper": "Wagenaar et al., 2015",
    "paperUrl": "https://scholar.google.com/scholar?q=Wagenaar%20et%20al.%2C%202015"
  },
{
    "id": "rockhill-seeg",
    "name": "sEEG during forced two-choice decisions (2022)",
    "method": "sEEG",
    "species": "Human",
    "n": "8",
    "lab": ["Swann"],
    "sublab": "OHSU / collaborators",
    "authors": "Rockhill, Swann",
    "papers": 7,
    "region": "Frontal / Cingulate Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 247,
    "y": 189,
    "insight": "Decision-making sEEG during forced two-choice tasks—cognitive control signals from depth electrodes.",
    "scale": "8 sEEG subjects · forced two-choice decision task",
    "task": "Forced two-choice behavioral task with sEEG",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds004085",
    "paper": "Rockhill et al., J Neural Eng 2023",
    "paperUrl": "https://doi.org/10.1088/1741-2552/acae0a"
  },
{
    "id": "epilepsy-bids",
    "name": "Multicenter epilepsy BIDS-iEEG (OpenNeuro) (2020)",
    "method": "sEEG",
    "species": "Human",
    "n": "multi-center cohort",
    "lab": ["Hermes"],
    "sublab": "OpenNeuro multicenter",
    "authors": "Holdgraf, Hermes",
    "papers": 40,
    "region": "Distributed Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 513,
    "y": 359,
    "insight": "Standardized BIDS-iEEG clinical epilepsy recordings—infrastructure dataset for tools, not a single BCI task.",
    "scale": "Multicenter BIDS-iEEG release",
    "task": "Clinical epilepsy monitoring (standardized BIDS packaging)",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds003029",
    "paper": "Holdgraf, Hermes et al., Sci Data 2019",
    "paperUrl": "https://doi.org/10.1038/s41597-019-0105-7"
  },
{
    "id": "mni-atlas",
    "name": "MNI normative open iEEG atlas (wake & sleep) (2018)",
    "method": "sEEG",
    "species": "Human",
    "n": "106",
    "lab": "Frauscher",
    "sublab": "Montreal Neurological Institute",
    "authors": "Frauscher",
    "papers": 85,
    "region": "Normative Whole-Brain Depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 530,
    "y": 352,
    "insight": "Normative intracranial EEG atlas of non-epileptic tissue in wakefulness and sleep—reference physiology, not a BCI decoding task.",
    "scale": "~1,700+ normal bipolar channels across wake/N2/N3/REM clips",
    "task": "Resting-state and sleep normative iEEG atlas",
    "tags": ["perception"],
    "url": "https://nemar.org/dataset/nm000362",
    "paper": "Frauscher et al., Brain 2018",
    "paperUrl": "https://doi.org/10.1093/brain/awy035"
  },
{
    "id": "meg-stn-lfp",
    "name": "Simultaneous MEG + STN LFP (externalized DBS) (2011)",
    "method": "DBS",
    "species": "Human",
    "n": "20 (Parkinson’s, externalized DBS)",
    "lab": ["Litvak", "Brown"],
    "sublab": "UCL / Oxford",
    "authors": "Litvak, Oswal, Brown",
    "papers": 20,
    "region": "Subthalamic Nucleus (STN)",
    "depth": "Deep Subcortical",
    "x": 455,
    "y": 327,
    "insight": "Systems electrophysiology of STN–cortex loops: simultaneous MEG + STN LFP with meds on/off—movement physiology, not cortical iBCI cursors.",
    "scale": "Rest / hold / move blocks with MedOn & MedOff conditions",
    "task": "Simultaneous MEG and STN LFP during rest, forearm hold, and fist-clenching",
    "tags": ["finger"],
    "url": "https://openneuro.org/datasets/ds004998",
    "paper": "Litvak et al., Brain 2011 / J Neurosci 2012",
    "paperUrl": "https://doi.org/10.1093/brain/awq332"
  },
{
    "id": "dareplane-adbs",
    "name": "Dareplane closed-loop adaptive DBS (CopyDraw) (2024)",
    "method": "DBS",
    "species": "Human",
    "n": "1 (Parkinson’s)",
    "lab": "Tangermann",
    "sublab": "Freiburg / Dareplane",
    "authors": "Cavallo",
    "papers": 6,
    "region": "STN (+ Epidural ECoG)",
    "depth": "Deep Subcortical",
    "x": 452,
    "y": 343,
    "insight": "Adaptive DBS BCI software stack: same patient under off / open-loop / closed-loop aDBS during CopyDraw—highlights stimulation control loops vs decoding-only BCIs.",
    "scale": "Days 2–4 post-implant; STN LFP + epidural ECoG + EOG",
    "task": "CopyDraw with DBS off, open-loop DBS, and closed-loop adaptive DBS",
    "tags": ["closed-loop", "reach-grasp"],
    "url": "https://nemar.org/dataset/nm000433",
    "paper": "Cavallo et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Cavallo%20et%20al.%2C%202024"
  },
{
    "id": "stn-bart",
    "name": "STN LFP during balloon analogue risk task (2017)",
    "method": "DBS",
    "species": "Human",
    "n": "14 (Parkinson’s, intraoperative)",
    "lab": ["Turner"],
    "sublab": "Duke",
    "authors": "Pearson, Turner",
    "papers": 14,
    "region": "Subthalamic Nucleus (STN)",
    "depth": "Deep Subcortical",
    "x": 442,
    "y": 318,
    "insight": "Cognitive neuroscience in the OR: STN LFP during a risk-taking decision task—decision impulsivity, not prosthetic limb control.",
    "scale": "Intraoperative STN LFP during BART (derivative @ 200–250 Hz)",
    "task": "Self-paced balloon analogue risk task during DBS surgery",
    "tags": ["perception"],
    "url": "https://nemar.org/dataset/nm000401",
    "paper": "Pearson et al., 2017",
    "paperUrl": "https://scholar.google.com/scholar?q=Pearson%20et%20al.%2C%202017"
  },
{
    "id": "stn-dystonia",
    "name": "STN/thalamic LFP during cervical dystonia DBS (2024)",
    "method": "DBS",
    "species": "Human",
    "n": "7 (12 hemispheres)",
    "lab": "Tan",
    "sublab": "Oxford BNDU",
    "authors": "Wiest",
    "papers": 16,
    "region": "STN / VL Thalamus",
    "depth": "Deep Subcortical",
    "x": 439,
    "y": 334,
    "insight": "Stimulation-evoked LFP physiology (ERNA, gamma) during DBS ramps in dystonia—device titration insights rather than behavioral decoding benchmarks.",
    "scale": "68 continuous recordings · ~9.65 h total (@ 4096 Hz)",
    "task": "Externalized DBS lead LFP during stimulation ramps (STN / zona incerta / VL thalamus)",
    "tags": ["chronic", "perception"],
    "url": "https://nemar.org/dataset/nm000443",
    "paper": "Wiest et al., 2024",
    "paperUrl": "https://doi.org/10.1016/j.jdbs.2024.03.003"
  },
{
    "id": "es-fmri",
    "name": "Concurrent electrical stimulation fMRI (es-fMRI) (2020)",
    "method": "fMRI",
    "species": "Human",
    "n": "26",
    "lab": ["Howard", "Adolphs"],
    "sublab": "Iowa HBRL / Caltech",
    "authors": "Oya, Howard, Adolphs",
    "papers": 22,
    "region": "Whole-Brain + Stim",
    "depth": "Extracranial / Whole-Brain",
    "x": 300,
    "y": 210,
    "insight": "Concurrent intracranial electrical stimulation and fMRI—causal network mapping complementary to neurofeedback BCIs.",
    "scale": "26 epilepsy patients with electrical-stimulation fMRI; resting-state BOLD ~4.8 min/session",
    "task": "Electrical stimulation fMRI mapping during epilepsy evaluation",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds002799",
    "paper": "Thompson et al., Scientific Data 2020",
    "paperUrl": "https://doi.org/10.1038/s41597-020-00595-y"
  },
{
    "id": "kunz-inner-speech",
    "name": "Inner / attempted speech in motor cortex (Kunz) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "4 (T12, T15, T16, T17)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Kunz, Henderson",
    "papers": 1,
    "region": "Ventral precentral (6v) + 55b",
    "depth": "Intracortical (Utah)",
    "x": 412,
    "y": 244,
    "insight": "This is the exact public 2025 Cell dataset used by the RuxyTrace thought-transfer page: inner/imagined speech, attempted speech, 50-word and open-vocabulary sentence blocks, plus privacy / keyword-gating experiments.",
    "scale": "10.8 GB · sentenceData + multiple verbal/cognitive task archives",
    "task": "Inner speech, attempted speech, isolated verbal behaviors, sentence decoding, and keyword-gated privacy-control tasks",
    "tags": ["speech", "closed-loop", "open-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.gf1vhhn1j",
    "paper": "Kunz et al., 2025",
    "paperUrl": "https://www.cell.com/cell/fulltext/S0092-8674(25)00681-6"
  },
{
    "id": "huth-ds003020",
    "name": "Semantic speech reconstruction fMRI (Huth) (2023)",
    "method": "fMRI",
    "species": "Human",
    "n": "8 training (+ held-out test package for 3)",
    "lab": "Huth",
    "sublab": "UT Austin",
    "authors": "LeBel, Tang, Huth",
    "papers": 3,
    "region": "Distributed cortex",
    "depth": "Extracranial (fMRI)",
    "x": 248,
    "y": 305,
    "insight": "Narrative-listening fMRI for voxelwise semantic models (LeBel training corpus) plus the Tang et al. held-out OpenNeuro test package (imagined/attended speech and silent-video conditions).",
    "scale": "Training: 27 natural stories × 8 participants (~370 min each; 3 with extended 82-story / 949-min sets). Held-out test: 3 subjects (UTS01–UTS03) with imagined/attended speech + video tasks (ds004510).",
    "task": "Passive narrative listening; imagined/attended speech and silent-video semantic reconstruction evaluation",
    "tags": ["speech", "perception", "naturalistic"],
    "url": "https://openneuro.org/datasets/ds003020",
    "paper": "LeBel et al., Sci Data 2023; Tang et al., Nat Neurosci 2023",
    "paperUrl": "https://doi.org/10.1038/s41593-023-01304-9"
  },
{
    "id": "gusman-anthropomorphicity",
    "name": "Motor cortex during anthropomorphic action observation (2026)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (T11, T17)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Gusman, Hochberg",
    "papers": 1,
    "region": "Precentral 6d (hand knob) + 6v",
    "depth": "Intracortical",
    "x": 453,
    "y": 164,
    "insight": "Observation-driven motor-cortex encoding: single-unit responses scale with how human-like the observed effector looks (hand → robot → dots), with open-loop active/passive grip conditions—useful for embodiment and prosthetic-avatar design.",
    "scale": "~231 MB · multiple JD / Naive-JD / Virtual Effector sessions across T11 and T17 arrays",
    "task": "Passive and attempted observation of grasp-like movements by human, robot, and jittered-dot effectors with anthropomorphicity ratings",
    "tags": ["finger", "perception", "open-loop", "chronic"],
    "url": "https://doi.org/10.5061/dryad.37pvmcw08",
    "paper": "Gusman et al., 2026",
    "paperUrl": "https://doi.org/10.1073/pnas.2537457123"
  },
{
    "id": "gusman-drag-drop",
    "name": "Multi-gesture drag-and-drop cursor BCI (T5/T11) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (T5, T11)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Gusman, Hochberg",
    "papers": 1,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 454,
    "y": 158,
    "insight": "Sustained multi-gesture iBCI control: Gesture Hero hold durations (1–4 s) plus closed-loop multi-gesture drag-and-drop with a latch decoder—bridges discrete click vocabularies and long-hold computer interactions.",
    "scale": "~8.2 GB · Gesture Hero sessions for T5/T11 plus two T11 drag-and-drop sessions (1344 neural features @ 20 ms)",
    "task": "Sustained hand-gesture attempts and closed-loop 2D cursor multi-gesture click / drag-and-drop",
    "tags": ["cursor", "finger", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.98sf7m0v1",
    "paper": "Gusman et al., 2025",
    "paperUrl": "https://scholar.google.com/scholar?q=Gusman%20et%20al.%2C%202025"
  },
{
    "id": "willett-handwriting",
    "name": "Attempted handwriting → text Utah-array BCI (2021)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T5)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Willett, Henderson",
    "papers": 220,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 449,
    "y": 127,
    "insight": "Canonical high-rate communication iBCI: attempted handwriting decoded to text at ~90 char/min (Willett et al., BrainGate T5). Public Dryad/DANDI releases of the handwriting corpus.",
    "scale": "1,000 sentences / 43,501 characters over 10.7 h (two 96-ch Utah arrays)",
    "task": "Attempted handwriting sentence copy with real-time RNN brain-to-text decoding",
    "tags": ["speech", "finger", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.wh70rxwx6",
    "paper": "Willett et al., 2021",
    "paperUrl": "https://www.nature.com/articles/s41586-021-03506-2"
  },
{
    "id": "corp-plugplay",
    "name": "CORP — plug-and-play handwriting decoder stability (2023)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T5)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Fan, Henderson",
    "papers": 35,
    "region": "Motor cortex (M1 hand area)",
    "depth": "Intracortical",
    "x": 434,
    "y": 168,
    "insight": "Year-long handwriting BCI stability: Continual Online Recalibration with Pseudo-labels (CORP) without interrupting the user—benchmark for unsupervised decoder maintenance.",
    "scale": "21 released sessions (11 seed + 10 online eval); additional holdouts planned for competition",
    "task": "Instructed-delay handwriting sentence copy with frozen vs continually recalibrated RNN decoding",
    "tags": ["speech", "finger", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.hqbzkh1p6",
    "paper": "Fan et al., 2023",
    "paperUrl": "https://doi.org/10.52202/075280-1831"
  },
{
    "id": "jude-bimanual-typing",
    "name": "Bimanual QWERTY typing neuroprosthesis (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (BrainGate2)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Jude, Hochberg",
    "papers": 2,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 460,
    "y": 161,
    "insight": "Finger-attempt typing on a familiar QWERTY layout: bimanual key selection with language-model sentence decoding—higher throughput than many continuous cursor paradigms.",
    "scale": "~38 GB across two participants with six arrays each · calibration + free-typing blocks",
    "task": "Isolated finger movements, open-loop calibration sentences, and free closed-loop typing",
    "tags": ["speech", "finger", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.cz8w9gjjk",
    "paper": "Jude et al., Nat Neurosci 2026",
    "paperUrl": "https://doi.org/10.1038/s41593-026-02218-y"
  },
{
    "id": "jude-anarthria-speech",
    "name": "Speech iBCI in anarthria / locked-in (T17) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T17)",
    "lab": "BrainGate",
    "sublab": "Brown",
    "authors": "Jude, Hochberg",
    "papers": 1,
    "region": "Precentral 6v + 55b (T17)",
    "depth": "Intracortical",
    "x": 411,
    "y": 225,
    "insight": "Speech decoding under longstanding anarthria and ventilator dependence—tests phoneme vs linguistic-unit strategies when articulator movement is absent.",
    "scale": "~19 GB of session blocks with threshold crossings / spike power",
    "task": "Internal speech of phonemes, words, and sentences without vocalization",
    "tags": ["speech", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.vq83bk481",
    "paper": "Jude et al., 2025",
    "paperUrl": "https://scholar.google.com/scholar?q=Jude%20et%20al.%2C%202025"
  },
{
    "id": "card-speech-t15",
    "name": "Rapid-cal speech neuroprosthesis (T15 / Card) (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T15)",
    "lab": "BrainGate",
    "sublab": "UC Davis",
    "authors": "Card, Brandman",
    "papers": 40,
    "region": "Ventral precentral (55b, d6v, 4, v6v)",
    "depth": "Intracortical",
    "x": 419,
    "y": 232,
    "insight": "NEJM speech BCI with four arrays (256 ch): 30-min calibration to high accuracy and months of conversational use—core Brain-to-Text ’25 competition corpus.",
    "scale": "11,000+ copy-task trials across 45 sessions / ~20 months; 22k+ personal-use sentences; paper: 30 min calibration + 1.4 h further training on day 2",
    "task": "Attempted speech copy-task and self-paced conversation-mode decoding to text/TTS",
    "tags": ["speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.dncjsxm85",
    "paper": "Card et al., 2024",
    "paperUrl": "https://doi.org/10.1056/nejmoa2314132"
  },
{
    "id": "t15-speech-cursor",
    "name": "Speech-motor cortex cursor + click BCI (T15) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T15)",
    "lab": "BrainGate",
    "sublab": "UC Davis",
    "authors": "Singer-Clark, Brandman",
    "papers": 5,
    "region": "Ventral precentral (d6v; T15 speech arrays)",
    "depth": "Intracortical",
    "x": 422,
    "y": 219,
    "insight": "Same speech-motor implant site used for 2D cursor + click via non-speech motor imagery—shows speech arrays can dual-purpose as computer mouse control.",
    "scale": "Multi-session · 10 ms neural features, targets, cursor, and online decoder outputs",
    "task": "Closed-loop radial/grid target acquisition with dwell or click selection",
    "tags": ["cursor", "speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.prr4xgxzq",
    "paper": "Singer-Clark et al., Nat Med 2026",
    "paperUrl": "https://doi.org/10.1038/s41591-026-04414-6"
  },
{
    "id": "wandelt-grasp-speech",
    "name": "Grasp + speech decoding from SMG/PMv/S1 (2022)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (tetraplegic)",
    "lab": "Andersen",
    "sublab": "Caltech",
    "authors": "Wandelt, Andersen",
    "papers": 25,
    "region": "SMG / PMv / S1 (multi-array)",
    "depth": "Intracortical",
    "x": 522,
    "y": 242,
    "insight": "Multi-area grasp-circuit decoding: spoken color/grasp labels and motor imagery from three Utah arrays outside classic hand-knob M1.",
    "scale": "~1.1 GB preprocessed firing-rate tables across imagery and speech conditions",
    "task": "Spoken colors/grasps and motor-imagery grasp decoding",
    "tags": ["speech", "reach-grasp", "motor-imagery", "chronic", "longitudinal"],
    "url": "https://zenodo.org/records/7618556",
    "paper": "Wandelt et al., 2022",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2022.03.009"
  },
{
    "id": "podcast-ecog",
    "name": "Podcast listening — naturalistic language ECoG (2025)",
    "method": "ECoG",
    "species": "Human",
    "n": "9",
    "lab": "Hasson",
    "sublab": "Princeton / multicenter",
    "authors": "Zada, Hasson",
    "papers": 8,
    "region": "Language / auditory cortex (mixed grids/strips/depths)",
    "depth": "Cortical surface (+ some depth)",
    "x": 328,
    "y": 385,
    "insight": "Naturalistic narrative-listening ECoG with aligned transcripts and LLM embeddings—language-encoding benchmark rather than closed-loop control.",
    "scale": "9 participants / 1,330 electrodes; 30-minute podcast (~5k words) with raw + high-gamma derivatives",
    "task": "Passive listening to a naturalistic spoken narrative with linguistic feature annotations",
    "tags": ["speech", "perception", "naturalistic"],
    "url": "https://openneuro.org/datasets/ds005574",
    "paper": "Zada et al., 2025",
    "paperUrl": "https://doi.org/10.1038/s41597-025-05462-2"
  },
{
    "id": "natraj-ecog-bci",
    "name": "Long-term ECoG 3D directional BCI (2025)",
    "method": "ECoG",
    "species": "Human",
    "n": "1 (tetraplegic)",
    "lab": "Chang",
    "sublab": "UCSF · Ganguly lineage",
    "authors": "Natraj, Ganguly",
    "papers": 6,
    "region": "Sensorimotor cortex",
    "depth": "Cortical surface (ECoG)",
    "x": 457,
    "y": 87,
    "insight": "Chronic 128-ch ECoG directional neuroprosthesis: multi-day representational plasticity during 3D imagined-movement BCI control.",
    "scale": "~4.8 GB long-term training/control recordings",
    "task": "Imagined 3D directional targets (6 axes + origin) under contextual BCI control",
    "tags": ["reach-grasp", "motor-imagery", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/001535",
    "paper": "Natraj et al., J Neural Eng 2024",
    "paperUrl": "https://doi.org/10.1088/1741-2552/ad5c02"
  },
{
    "id": "churchland-reach",
    "name": "Macaque reaching — Churchland / Shenoy Utah arrays (2012)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2",
    "lab": ["Shenoy", "Churchland"],
    "sublab": "Stanford / Columbia",
    "authors": "Churchland, Shenoy",
    "papers": 180,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 419,
    "y": 143,
    "insight": "Foundational macaque reach dynamics dataset (two 96-ch Utah arrays)—population preparation/execution analyses and NLB-adjacent reuse.",
    "scale": "~10 M1+PMd reaching sessions",
    "task": "Right-hand reaching tasks with multi-electrode population recordings",
    "tags": ["reach-grasp", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000070",
    "paper": "Churchland et al., 2012",
    "paperUrl": "https://doi.org/10.1038/nature10950"
  },
{
    "id": "even-chen-delay",
    "name": "Premotor delay-period activity across cursor tasks (2019)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2",
    "lab": "Shenoy",
    "sublab": "Stanford",
    "authors": "Even-Chen, Shenoy",
    "papers": 40,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 439,
    "y": 145,
    "insight": "Delay-period structure and variability across multiple cursor-task designs—useful for preparatory-activity and BMI state-estimation work.",
    "scale": "12 sessions / ~39.5 GB with spikes, LFP, hand/eye/cursor kinematics",
    "task": "Four variants of cursor-movement tasks with instructed delays",
    "tags": ["cursor", "reach-grasp"],
    "url": "https://dandiarchive.org/dandiset/000121",
    "paper": "Even-Chen et al., 2019",
    "paperUrl": "https://doi.org/10.1038/s41593-019-0505-1"
  },
{
    "id": "perich-longterm",
    "name": "Long-term stable M1/PMd reaching manifolds (2018)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "4",
    "lab": ["Miller", "Gallego"],
    "sublab": "Northwestern",
    "authors": "Perich, Miller",
    "papers": 55,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 426,
    "y": 131,
    "insight": "Large multi-monkey chronic reaching corpus spanning center-out and continuous random-target acquisition—built for long-term manifold stability.",
    "scale": "111 sessions / ~13.2 GB across up to four macaques",
    "task": "Center-out and continuous random-target reaching",
    "tags": ["reach-grasp", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000688",
    "paper": "Gallego, Perich et al., Nat Neurosci 2020",
    "paperUrl": "https://doi.org/10.1038/s41593-019-0555-4"
  },
{
    "id": "athalye-cursor-bmi",
    "name": "Athalye/Carmena closed-loop 2D cursor BMI (2017)",
    "method": "MEA",
    "species": "NHP",
    "n": "2",
    "lab": "Carmena",
    "sublab": "UC Berkeley",
    "authors": "Athalye, Carmena",
    "papers": 30,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical (microwire)",
    "x": 470,
    "y": 155,
    "insight": "Closed-loop 2D BMI cursor with chronic microwire arrays—tests invariant neural dynamics across different movement commands.",
    "scale": "13 sessions / ~1 GB binned spikes + BMI kinematics/targets",
    "task": "Closed-loop 2D cursor BMI control",
    "tags": ["cursor", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000404",
    "paper": "Athalye et al., Neuron 2017",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2017.07.024"
  },
{
    "id": "wojcik-reach",
    "name": "Macaque motor-cortex reach Utah arrays (Wojcik) (2023)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2",
    "lab": "Wojcik",
    "sublab": "Wojcik lab",
    "authors": "Wojcik",
    "papers": 12,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 420,
    "y": 155,
    "insight": "Additional chronic macaque motor corpus frequently reused in large-scale primate spike piles / foundation-model pretraining.",
    "scale": "~50 sessions across 2 macaques",
    "task": "Motor / reaching-related intracortical recordings",
    "tags": ["reach-grasp", "chronic"],
    "url": "https://doi.org/10.5061/dryad.c2fqz61kb",
    "paper": "Wojcik et al., 2023",
    "paperUrl": "https://scholar.google.com/scholar?q=Wojcik%20et%20al.%2C%202023"
  },
{
    "id": "rutishauser-sternberg",
    "name": "Sternberg working-memory human single neurons (2024)",
    "method": "sEEG",
    "species": "Human",
    "n": "21 patients / 41 sessions",
    "lab": "Rutishauser",
    "sublab": "Cedars-Sinai",
    "authors": "Kyzar",
    "papers": 20,
    "region": "MTL + medial frontal",
    "depth": "Mid-Depth (microwires / depth)",
    "x": 477,
    "y": 450,
    "insight": "Rare human single-unit working-memory corpus (concept cells + persistent activity)—complements film-viewing DANDI 000623 from the same lab.",
    "scale": "1,809 neurons across screening + Sternberg WM tasks (~9.8 GB)",
    "task": "Image-based Sternberg working memory with encoding, maintenance, and probe judgments",
    "tags": ["perception"],
    "url": "https://dandiarchive.org/dandiset/000469",
    "paper": "Kyzar et al., 2024",
    "paperUrl": "https://doi.org/10.1038/s41597-024-02943-8"
  },
{
    "id": "wilson-prit-cursor",
    "name": "Unsupervised long-horizon cursor recalibration (PRI-T) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T5; T11 personal-use withheld)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Wilson, Willett",
    "papers": 8,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 466,
    "y": 145,
    "insight": "Guy Wilson’s long-horizon cursor nonstationarity dataset: HMM/PRI-T target inference for unsupervised recalibration across years of T5 closed-loop cursor use, with a 1-month online recalibration comparison.",
    "scale": "~1.7 GB · multi-year historical T5 cursor sessions + 1-month online recalibration blocks (T11 freeform withheld for PHI)",
    "task": "Closed-loop 2D cursor / Fitts-style control with unsupervised vs supervised recalibration comparisons",
    "tags": ["cursor", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.1jwstqk6g",
    "paper": "Wilson et al., 2025",
    "paperUrl": "https://doi.org/10.1038/s41551-025-01536-z"
  },
{
    "id": "wairagkar-voice-synth",
    "name": "Instantaneous brain-to-voice synthesis (participant T15) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T15)",
    "lab": "BrainGate",
    "sublab": "UC Davis",
    "authors": "Wairagkar, Brandman",
    "papers": 12,
    "region": "Ventral precentral (55b, d6v, 4, v6v)",
    "depth": "Intracortical",
    "x": 413,
    "y": 253,
    "insight": "Closed-loop brain-to-voice (not just text): synthesizes audible speech with intonation/singing control from 256-ch speech-motor arrays—Singer-Clark is a core coauthor on the T15 voice pipeline.",
    "scale": "~27 GB neural + control-experiment package with residual vocalization / IMU measurements",
    "task": "Attempted speech with real-time voice synthesis feedback; prosody and short melody modulation",
    "tags": ["speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.2280gb64f",
    "paper": "Wairagkar et al., 2025",
    "paperUrl": "https://scholar.google.com/scholar?q=Wairagkar%20et%20al.%2C%202025"
  },
{
    "id": "srinivasan-speech-modes",
    "name": "Speech mode & loudness encoding in vPCG (T15) (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (T15 lineage / UC Davis)",
    "lab": "BrainGate",
    "sublab": "UC Davis",
    "authors": "Srinivasan, Brandman",
    "papers": 3,
    "region": "Ventral precentral (area 6v / orofacial)",
    "depth": "Intracortical",
    "x": 406,
    "y": 259,
    "insight": "Encoding of speech mode and loudness in ventral precentral gyrus—complements Card/Wairagkar/Singer-Clark T15 speech BCI releases with paralinguistic dimensions.",
    "scale": "Intracortical speech-BCI sessions · 5–10 min task blocks within each session (UC Davis)",
    "task": "Attempted speech across modes/loudness conditions in ventral precentral cortex",
    "tags": ["speech", "perception", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.2547d7x5w",
    "paper": "Srinivasan et al., Nat Commun 2026",
    "paperUrl": "https://doi.org/10.1038/s41467-026-71284-4"
  },
{
    "id": "macaque-vr-nav",
    "name": "Macaque intracortical BCI for VR navigation (2024)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "macaques (Janssen lab)",
    "lab": "Janssen",
    "sublab": "KU Leuven",
    "authors": "Saussus",
    "papers": 6,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 430,
    "y": 141,
    "insight": "Intracortical BCI for virtual-reality navigation in macaques—bridges lab center-out paradigms toward more ecological navigation control.",
    "scale": "Intracortical recordings during VR navigation BCI",
    "task": "Intracortical decoding for navigation in virtual reality",
    "tags": ["cursor", "reach-grasp", "closed-loop"],
    "url": "https://doi.org/10.5061/dryad.2bvq83c34",
    "paper": "Saussus et al., Sci Adv 2025",
    "paperUrl": "https://doi.org/10.1126/sciadv.adw3876"
  },
{
    "id": "macaque-pmv-bmi",
    "name": "Macaque ventral premotor intracortical BMI (2024)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "macaques (see Dryad README)",
    "lab": ["Janssen", "Theys"],
    "sublab": "KU Leuven",
    "authors": "De Schrijver",
    "papers": 5,
    "region": "Ventral premotor (PMv)",
    "depth": "Intracortical",
    "x": 377,
    "y": 250,
    "insight": "BMI decoding from PMv rather than classic M1/PMd—tests grasp/action representations in ventral premotor cortex for prosthetic control.",
    "scale": "Intracortical ventral premotor BMI sessions",
    "task": "Intracortical brain-machine interface control driven by ventral premotor activity",
    "tags": ["reach-grasp", "closed-loop"],
    "url": "https://doi.org/10.5061/dryad.jsxksn0qd",
    "paper": "De Schrijver et al., Sci Rep 2026",
    "paperUrl": "https://doi.org/10.1038/s41598-026-38536-1"
  },
{
    "id": "deo-wholebody-mosaic",
    "name": "Whole-body effector mosaic on human precentral gyrus (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "8 (20 arrays)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Deo, Henderson",
    "papers": 10,
    "region": "Precentral gyrus (dorsal to ventral, 20 arrays)",
    "depth": "Intracortical",
    "x": 435,
    "y": 186,
    "insight": "Single-neuron map of whole-body representations across the human precentral gyrus—intermixed limb/orofacial/speech tuning beyond a simple homunculus.",
    "scale": "20 Utah arrays across 8 BrainGate participants · delayed whole-body movement conditions",
    "task": "Delayed attempted or executed movements spanning multiple body effectors",
    "tags": ["finger", "reach-grasp", "motor-imagery", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.mpg4f4rg5",
    "paper": "Deo et al., 2026",
    "paperUrl": "https://doi.org/10.1038/s41586-026-10653-x"
  },
{
    "id": "dds-velocity",
    "name": "Discrete-direction vs continuous velocity cursor BCI (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "simulation + human-operated iBCI setting",
    "lab": "Danziger",
    "sublab": "Danziger lab",
    "authors": "Alcolea",
    "papers": 4,
    "region": "Motor cortex (M1 hand area)",
    "depth": "Intracortical",
    "x": 428,
    "y": 159,
    "insight": "Discrete Direction Selection (DDS) decoder for iBCI cursor velocity—shows choosing from a small option set can beat continuous velocity decoding.",
    "scale": "DDS decoder evaluation in human-operated real-time iBCI simulation",
    "task": "Intracortical cursor velocity control comparing discrete-option vs continuous decoders",
    "tags": ["cursor", "closed-loop"],
    "url": "https://doi.org/10.5061/dryad.wh70rxwx6",
    "paper": "Alcolea et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Alcolea%20et%20al.%2C%202024"
  },
{
    "id": "chestek-finger-context",
    "name": "Finger BMI robustness across task contexts (2023)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 (monkeys N, W)",
    "lab": "Chestek",
    "sublab": "University of Michigan",
    "authors": "Mender, Chestek",
    "papers": 18,
    "region": "Motor cortex (M1 hand area)",
    "depth": "Intracortical",
    "x": 452,
    "y": 174,
    "insight": "Shows finger-BMI prediction error rises across task contexts (springs/wrist posture) even when online control remains usable—relevant to FES hand restoration.",
    "scale": "Offline 1-DoF/2-DoF finger kinematics + EMG under spring/wrist context changes",
    "task": "Predicting finger movements across varying BMI / FES-relevant task contexts",
    "tags": ["finger", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.p2ngf1vtn",
    "paper": "Mender et al., 2023",
    "paperUrl": "https://doi.org/10.7554/eLife.82598"
  },
{
    "id": "prep-encoding-human",
    "name": "Preparatory vs execution encoding in human motor cortex (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "multiple BrainGate participants (see Dryad README)",
    "lab": "BrainGate",
    "sublab": "Emory",
    "authors": "Rigotti-Thompson, Pandarinath",
    "papers": 8,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 456,
    "y": 143,
    "insight": "Human preparatory vs execution activity for intended movement—implications for when iBCI decoders should listen during instructed-delay control.",
    "scale": "Intracortical delayed-movement sessions separating preparation vs execution",
    "task": "Delayed intended-movement tasks separating preparatory and execution encoding",
    "tags": ["cursor", "motor-imagery", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.brv15dvr9",
    "paper": "Rigotti-Thompson et al., Curr Biol",
    "paperUrl": "https://doi.org/10.1016/j.cub.2026.07.040"
  },
{
    "id": "adan-cyclegan-bci",
    "name": "ADAN/Cycle-GAN domain adaptation for iBCI drift (2023)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "NHP iBCI",
    "lab": "Miller",
    "sublab": "Northwestern",
    "authors": "Ma, Miller",
    "papers": 20,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 460,
    "y": 154,
    "insight": "Adversarial-domain methods (ADAN/Cycle-GAN) to keep iBCI decoders accurate as neural statistics drift—complement to MINDFUL/Wilson unsupervised recalibration.",
    "scale": "Intracortical BMI sessions for adversarial recalibration analyses",
    "task": "Offline/online evaluation of adversarial domain adaptation for long-term decoding stability",
    "tags": ["cursor", "reach-grasp", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.cvdncjt7n",
    "paper": "Ma et al., eLife 2023",
    "paperUrl": "https://doi.org/10.7554/eLife.84296"
  },
{
    "id": "deo-bimanual-rnn",
    "name": "Bimanual movement control with RNN decoders (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "BrainGate participant(s)",
    "lab": "BrainGate",
    "sublab": "Stanford NPTL",
    "authors": "Deo, Shenoy",
    "papers": 25,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 449,
    "y": 150,
    "insight": "Multi-effector iBCI: RNN-enabled bimanual control rather than single-cursor/single-arm decoding—expands functional restoration beyond one effector.",
    "scale": "Bimanual BCI sessions ~10–15 min; ~25 min open-loop/day; eval days with 4–8 × 5-min blocks",
    "task": "Brain control of bimanual movements with recurrent neural network decoders",
    "tags": ["finger", "reach-grasp", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.5061/dryad.sn02v6xbb",
    "paper": "Deo et al., Sci Rep 2024",
    "paperUrl": "https://doi.org/10.1038/s41598-024-51617-3"
  },
{
    "id": "touch-exploration-s1",
    "name": "Human S1 Utah arrays during multisensory touch (2023)",
    "method": "Utah Array",
    "species": "Human",
    "n": "human S1 implant",
    "lab": ["Andersen"],
    "sublab": "Caltech",
    "authors": "Rosenthal, Andersen",
    "papers": 8,
    "region": "Somatosensory cortex (S1 hand)",
    "depth": "Intracortical",
    "x": 494,
    "y": 159,
    "insight": "Human S1 multisensory tactile exploration of arm/finger stimuli—complements motor iBCI corpora with sensory-side intracortical data.",
    "scale": "Human S1 tactile stimulation recordings",
    "task": "Multisensory tactile stimuli to arm and finger during S1 recording",
    "tags": ["finger", "perception"],
    "url": "https://dandiarchive.org/dandiset/000401",
    "paper": "Rosenthal et al., Cell Reports 2023",
    "paperUrl": "https://doi.org/10.1016/j.celrep.2023.112312"
  },
{
    "id": "cortec-bci2000",
    "name": "CorTec BrainInterchange intracranial + BCI2000 (2023)",
    "method": "ECoG",
    "species": "Human",
    "n": "intracranial BCI2000 sessions",
    "lab": "Schalk",
    "sublab": "CorTec / BCI2000",
    "authors": "Schalk",
    "papers": 4,
    "region": "Cortical surface / intracranial",
    "depth": "Cortical surface (implantable grid)",
    "x": 484,
    "y": 82,
    "insight": "Intracranial recordings through CorTec BrainInterchange with BCI2000—practical closed-loop implant stack for ECoG-style BCI research.",
    "scale": "Intracranial BCI2000/CorTec package",
    "task": "Intracranial BCI2000 sessions using CorTec BrainInterchange hardware",
    "tags": ["closed-loop", "cursor"],
    "url": "https://dandiarchive.org/dandiset/000571",
    "paper": "Schalk et al., 2023",
    "paperUrl": "https://scholar.google.com/scholar?q=Schalk%20et%20al.%2C%202023"
  },
{
    "id": "neurotask-keygrasp",
    "name": "NeuroTask — key/grasp multi-subject motor benchmark (2024)",
    "method": "ECoG",
    "species": "Human",
    "n": "multi-subject / multi-session",
    "lab": ["Miller"],
    "sublab": "Northwestern",
    "authors": "Filipe",
    "papers": 3,
    "region": "Sensorimotor cortex",
    "depth": "Cortical surface / intracranial",
    "x": 469,
    "y": 112,
    "insight": "Multi-task, multi-session, multi-subject neural benchmark centered on key/grasp behaviors—built for cross-subject generalization tests.",
    "scale": "NeuroTask Key Grasp benchmark",
    "task": "Key / grasp related neural analysis across tasks, sessions, and subjects",
    "tags": ["finger", "reach-grasp", "benchmark"],
    "url": "https://dandiarchive.org/dandiset/001059",
    "paper": "Ma et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Ma%20et%20al.%2C%202024"
  },
{
    "id": "mc-cycle",
    "name": "Macaque M1/PMd Utah arrays during pedal cycling (2022)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "macaque motor cortex",
    "lab": "Churchland",
    "sublab": "Columbia",
    "authors": "Churchland",
    "papers": 10,
    "region": "Motor cortex hand-knob (M1 / area 4–6d)",
    "depth": "Intracortical",
    "x": 445,
    "y": 168,
    "insight": "Continuous rhythmic cycling in macaque motor cortex—complements discrete reach/maze tasks with ongoing locomotor-like kinematics.",
    "scale": "Motor cortex spiking during cycling",
    "task": "Cycling / rhythmic motor behavior with population spiking",
    "tags": ["reach-grasp", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/001330",
    "paper": "Schroeder, Perkins et al., J Neurosci 2022",
    "paperUrl": "https://doi.org/10.1523/jneurosci.2687-20.2021"
  },
{
    "id": "microecog-pseudoword",
    "name": "Intraoperative micro-ECoG during pseudoword repetition (2024)",
    "method": "ECoG",
    "species": "Human",
    "n": "speech micro-ECoG",
    "lab": ["Cogan"],
    "sublab": "Duke",
    "authors": "Cogan",
    "papers": 5,
    "region": "Speech / sensorimotor cortex",
    "depth": "Cortical surface (µECoG)",
    "x": 277,
    "y": 264,
    "insight": "Micro-ECoG during pseudoword speech repetition—high-density surface speech production data distinct from Chang HD-ECoG syllable sets.",
    "scale": "Micro-ECoG pseudoword repetition",
    "task": "Speech repetition of pseudowords with micro-ECoG recordings",
    "tags": ["speech"],
    "url": "https://dandiarchive.org/dandiset/001638",
    "paper": "Mugler et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Mugler%20et%20al.%2C%202024"
  },
{
    "id": "imindbench",
    "name": "iMINDBench — multi-institution movie iEEG decoding (2026)",
    "method": "sEEG",
    "species": "Human",
    "n": "3 datasets / 15 tasks (5+29+5 subject-session units)",
    "lab": ["Yue", "Shanechi"],
    "sublab": "Caltech · USC NSEIP (Shanechi)",
    "authors": "Chau, Hashemi, Shanechi, Yue",
    "papers": 1,
    "region": "Distributed intracranial (multi-institution)",
    "depth": "Mid-Depth (sEEG / iEEG; some ECoG coverage in sources)",
    "x": 414,
    "y": 426,
    "insight": "Shared 15-task naturalistic movie-watching decoding benchmark across BrainTreeBank/Neuroprobe, Bang! You're Dead, and Pippi—with fixed splits and preprocessing tracks for fair iEEG foundation-model comparison.",
    "scale": "Three harmonized corpora via torch_brain/brainsets; Main evaluation units: NeuroprobeV2 (5), BYD (29), PIPPI (5)",
    "task": "Fifteen aligned decoding tasks during naturalistic audiovisual movie watching (onset and related Neuroprobe-style targets)",
    "tags": ["speech", "perception", "vision", "naturalistic", "benchmark"],
    "url": "https://imindbench.github.io/",
    "paper": "Chau et al., 2026",
    "paperUrl": "https://arxiv.org/abs/2609.18104"
  },
{
    "id": "omni-ieeg",
    "name": "Omni-iEEG — multi-center epilepsy HFO benchmark (2026)",
    "method": "sEEG",
    "species": "Human",
    "n": "302 patients / ~178 h (255 in main split)",
    "lab": ["Roychowdhury", "Asano", "Nariai"],
    "sublab": "UCLA / Wayne State sources",
    "authors": "Duan, Zhang, Roychowdhury",
    "papers": 2,
    "region": "Distributed intracranial (8 centers)",
    "depth": "Mid-Depth (sEEG + ECoG)",
    "x": 525,
    "y": 368,
    "insight": "Cited alongside Mayo/FNUSA in iMINDBench related work—harmonized multi-institution clinical iEEG with expert HFO labels and SOZ/resection/outcome metadata for epilepsy ML benchmarks (not naturalistic decoding).",
    "scale": "302 patients · 178 h · 36,177 expert-labeled HFO candidates · ~150 GB BIDS",
    "task": "Pathological HFO classification, SOZ/region localization, ictal & sleep/awake exploratory tasks",
    "tags": ["perception", "benchmark"],
    "url": "https://omni-ieeg.github.io/omni-ieeg/",
    "paper": "Duan et al., 2026",
    "paperUrl": "https://openreview.net/forum?id=rv9lQpY5cG"
  },
{
    "id": "mayo-fnusa-grapho",
    "name": "Mayo/FNUSA iEEG graphoelement & artifact clips (2020)",
    "method": "sEEG",
    "species": "Human",
    "n": "~348k labeled 3-s clips (Mayo + FNUSA)",
    "lab": ["Worrell"],
    "sublab": "Mayo Clinic / FNUSA Brno",
    "authors": "Nejedly, Worrell",
    "papers": 18,
    "region": "Distributed depth contacts (multi-center clinical)",
    "depth": "Mid-Depth (sEEG)",
    "x": 515,
    "y": 342,
    "insight": "Classic multi-center iEEG clip corpus for physiological vs epileptic graphoelements and artifacts—cited by iMINDBench as the clinical counterpart to naturalistic decoding benchmarks.",
    "scale": "193,118 Mayo + 155,182 FNUSA three-second single-channel clips @ up to 5 kHz",
    "task": "Graphoelement / artifact / powerline-noise classification",
    "tags": ["perception"],
    "url": "https://doi.org/10.6084/m9.figshare.c.4681208.v1",
    "paper": "Nejedly et al., Sci Data 2020",
    "paperUrl": "https://doi.org/10.1038/s41597-020-0532-5"
  },
{
    "id": "open-ieeg-pediatric",
    "name": "Pediatric interictal sleep iEEG (Open iEEG) (2025)",
    "method": "sEEG",
    "species": "Human",
    "n": "185",
    "lab": ["Asano", "Nariai"],
    "sublab": "UCLA / Wayne State",
    "authors": "Zhang, Nariai",
    "papers": 6,
    "region": "Pediatric intracranial (UCLA + Detroit)",
    "depth": "Mid-Depth (sEEG / ECoG)",
    "x": 406,
    "y": 458,
    "insight": "Largest public pediatric interictal sleep iEEG corpus with resection/outcome labels—primary source feeding Omni-iEEG and pathological-HFO self-supervised work.",
    "scale": "185 subjects · ~91 h sleep interictal",
    "task": "Interictal sleep iEEG; HFO / epileptogenic-zone biomarker research",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds005398",
    "paper": "Zhang et al., 2025",
    "paperUrl": "https://doi.org/10.1111/epi.18545"
  },
{
    "id": "zurich-hfo",
    "name": "Zurich interictal sleep iEEG with HFO marks (2017)",
    "method": "sEEG",
    "species": "Human",
    "n": "20",
    "lab": ["Sarnthein"],
    "sublab": "University Hospital Zurich",
    "authors": "Fedele, Sarnthein",
    "papers": 12,
    "region": "Mesial temporal / clinical depth",
    "depth": "Mid-Depth (sEEG)",
    "x": 398,
    "y": 424,
    "insight": "Interictal slow-wave-sleep iEEG with validated ripple/fast-ripple markings—another Omni-iEEG source and a standard HFO-detection validation set.",
    "scale": "20 epilepsy patients (ieeg-1 lineage)",
    "task": "Interictal sleep HFO detection & resection-outcome prediction",
    "tags": ["perception"],
    "url": "https://openneuro.org/datasets/ds003498",
    "paper": "Fedele et al., Sci Rep 2017",
    "paperUrl": "https://doi.org/10.1038/s41598-017-13064-1"
  },
{
    "id": "kochi-visual-naming",
    "name": "Visual picture-naming iEEG (Kochi / Asano) (2025)",
    "method": "sEEG",
    "species": "Human",
    "n": "110",
    "lab": "Asano",
    "sublab": "Wayne State",
    "authors": "Kochi, Asano",
    "papers": 2,
    "region": "Whole-brain speech network (MNI-305)",
    "depth": "Mid-Depth (sEEG / ECoG)",
    "x": 342,
    "y": 380,
    "insight": "Large visual picture-naming iEEG corpus used for millisecond-scale speech effective-connectivity atlases—packaged in torch_brain/brainsets alongside Neuroprobe.",
    "scale": "110 subjects · 353 recordings · ~50 h @ 1 kHz",
    "task": "Visual picture naming (stimulus & response-onset events)",
    "tags": ["speech", "perception", "vision"],
    "url": "https://openneuro.org/datasets/ds006914",
    "paper": "Kochi et al., 2025",
    "paperUrl": "https://scholar.google.com/scholar?q=Kochi%20et%20al.%202025%20visual%20naming%20iEEG"
  },
{
    "id": "nentwich-movie-eye",
    "name": "Movie-watching iEEG with eye-tracking (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "46 (50 sessions)",
    "lab": ["Parra"],
    "sublab": "Feinstein / CCNY",
    "authors": "Nentwich, Parra",
    "papers": 4,
    "region": "Distributed depth + ECoG (~11.7k contacts)",
    "depth": "Mid-Depth (sEEG + ECoG)",
    "x": 389,
    "y": 436,
    "insight": "Large naturalistic movie/image iEEG with simultaneous eye tracking—same stimulus family as iMINDBench movie corpora, with word/phoneme and face annotations for multimodal decoding.",
    "scale": "50 sessions · ≤53.6 min movies · rest + static images",
    "task": "Naturalistic movie watching, image viewing, and rest with gaze/pupil",
    "tags": ["speech", "perception", "vision", "naturalistic"],
    "url": "https://dandiarchive.org/dandiset/001613",
    "paper": "Nentwich et al., 2023",
    "paperUrl": "https://doi.org/10.1038/s41467-023-38576-5"
  },
{
    "id": "andersen-hand-eye",
    "name": "Human PPC/M1 hand–eye coordinated reaching (2026)",
    "method": "Utah Array",
    "species": "Human",
    "n": "1 (11 sessions, 412 neurons)",
    "lab": "Andersen",
    "sublab": "Caltech",
    "authors": "Mynhier, Andersen",
    "papers": 1,
    "region": "Posterior parietal cortex (PPC)",
    "depth": "Intracortical",
    "x": 560,
    "y": 169,
    "insight": "Human PPC+M1 single-neuron center-out with coordinated hand and eye targets—shows compositional, additively separable hand/eye codes in PPC for modular decoding.",
    "scale": "412 neurons across 11 sessions (251 MC, 161 PPC) · processed FR + target labels",
    "task": "Hand-only, eye-only, and coordinated hand–eye center-out reaching",
    "tags": ["cursor", "reach-grasp", "perception"],
    "url": "https://data.caltech.edu/records/p50pc-49s61",
    "paper": "Mynhier et al., 2026",
    "paperUrl": "https://scholar.google.com/scholar?q=Mynhier%20et%20al.%2C%202026"
  },
{
    "id": "collinger-dabi-uh3",
    "name": "UPitt biomimetic dexterous arm + ICMS (UH3) (2018)",
    "method": "Utah Array",
    "species": "Human",
    "n": "clinical cohort (DABI UH3NS107714)",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL / UChicago",
    "authors": "Collinger",
    "papers": 25,
    "region": "M1 + S1 (hand)",
    "depth": "Intracortical",
    "x": 477,
    "y": 165,
    "insight": "Large NIH UH3 bidirectional BCI archive for dexterous arm/hand control with ICMS tactile feedback—companion to public H1 slices; access via DABI (not fully open download).",
    "scale": "~586 GB / 70k+ files",
    "task": "Dexterous prosthetic control with force decoding and somatosensory ICMS feedback",
    "tags": ["finger", "reach-grasp", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/projects/UH3NS107714",
    "paper": "Collinger et al., 2018",
    "paperUrl": "https://scholar.google.com/scholar?q=Collinger%20et%20al.%2C%202018"
  },
{
    "id": "chang-streaming-voice",
    "name": "Streaming silent-speech → voice ECoG (2025)",
    "method": "ECoG",
    "species": "Human",
    "n": "1 clinical-trial participant (anarthria)",
    "lab": "Chang",
    "sublab": "UCSF",
    "authors": "Littlejohn, Chang",
    "papers": 3,
    "region": "Speech sensorimotor cortex",
    "depth": "Surface (ECoG)",
    "x": 283,
    "y": 251,
    "insight": "High-density ECoG silent-speech → streaming naturalistic voice synthesis with personalized pre-injury voice—complements classic Chang HD-ECoG CV syllables with a modern neuroprosthesis corpus.",
    "scale": "~75 GB neural tarballs + code (clinical-trial terms)",
    "task": "Attempted / silent speech continuous decoding to streaming voice",
    "tags": ["speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://doi.org/10.7910/DVN/8TQKC8",
    "paper": "Littlejohn et al., 2025",
    "paperUrl": "https://doi.org/10.1038/s41593-025-01905-6"
  },
{
    "id": "churchland-prep-dryad",
    "name": "Preparatory neural events across reach initiation modes (2018)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2",
    "lab": "Churchland",
    "sublab": "Columbia",
    "authors": "Lara, Churchland",
    "papers": 35,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 438,
    "y": 133,
    "insight": "Shows putatively preparatory population events are conserved whether reaches are delayed, self-initiated, or reactive—core Churchland-lab dynamics dataset beyond the maze/NLB releases.",
    "scale": "~447 MB MATLAB · trajectories and population analyses",
    "task": "Delayed, self-timed, and reactive reaching with preparatory-state parsing",
    "tags": ["reach-grasp"],
    "url": "https://doi.org/10.5061/dryad.cf66jb7",
    "paper": "Lara et al., 2018",
    "paperUrl": "https://doi.org/10.7554/elife.31826"
  },
{
    "id": "gaunt-icms-safety",
    "name": "Long-term human S1 ICMS safety & stability (2026)",
    "method": "Utah Array",
    "species": "Human",
    "n": "5 (up to 10 years; NCT01894802)",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL / UChicago",
    "authors": "Greenspon, Gaunt",
    "papers": 2,
    "region": "Somatosensory cortex (S1 hand)",
    "depth": "Intracortical",
    "x": 488,
    "y": 152,
    "insight": "Decade-scale ICMS safety/efficacy across Pitt+Chicago: >168M pulses, stable hand percepts, slow threshold drift—foundation dataset for sensory neuroprostheses.",
    "scale": "5 SCI participants · combined ~27 implant-years",
    "task": "Single-electrode ICMS detection thresholds, projected fields, quality & electrode health over years",
    "tags": ["finger", "perception", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/dsi/LVUPBGAXILJ6",
    "paper": "Greenspon et al., 2026",
    "paperUrl": "https://doi.org/10.1126/scitranslmed.aec3728"
  },
{
    "id": "gaunt-icms-precise",
    "name": "Multi-electrode S1 ICMS for precise tactile percepts (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "3",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "CorticalBionics · UPitt / UChicago",
    "authors": "Greenspon, Gaunt",
    "papers": 2,
    "region": "Somatosensory cortex (S1)",
    "depth": "Intracortical",
    "x": 488,
    "y": 166,
    "insight": "Shows overlapping multi-electrode projected fields yield more localizable/intense touch than single electrodes—key for bionic-hand contact localization.",
    "scale": "3 SCI participants",
    "task": "ICMS projected-field mapping and rapid tactile localization with single vs multi-electrode stimulation",
    "tags": ["finger", "perception", "closed-loop"],
    "url": "https://dabi.loni.usc.edu/dsi/GU5A5IO8LRXE",
    "paper": "Greenspon et al., 2024",
    "paperUrl": "https://doi.org/10.1038/s41551-024-01299-z"
  },
{
    "id": "gaunt-icms-edges-motion",
    "name": "Patterned S1 ICMS for tactile edges & motion (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (c1, c2)",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL / UChicago",
    "authors": "Valle, Bensmaia",
    "papers": 2,
    "region": "Somatosensory cortex (S1 hand)",
    "depth": "Intracortical",
    "x": 480,
    "y": 153,
    "insight": "Spatiotemporally patterned ICMS evokes edge geometry and controllable tactile motion—richer artificial touch for brain-controlled hands (Valle/Bensmaia).",
    "scale": "Patterned multi-electrode S1 ICMS psychophysics",
    "task": "Patterned multi-electrode ICMS for edges, shapes, and apparent tactile motion",
    "tags": ["finger", "perception", "closed-loop"],
    "url": "https://dabi.loni.usc.edu/dsi/S8Q532OTAXMS",
    "paper": "Valle et al., 2025",
    "paperUrl": "https://doi.org/10.1126/science.adq5978"
  },
{
    "id": "gaunt-icms-m1-evoked",
    "name": "S1 ICMS evokes patterned M1 responses (2023)",
    "method": "Utah Array",
    "species": "Human",
    "n": "3",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "CorticalBionics · UPitt / UChicago",
    "authors": "Shelchkova, Collinger",
    "papers": 2,
    "region": "M1 + S1 (hand)",
    "depth": "Intracortical",
    "x": 468,
    "y": 164,
    "insight": "ICMS in S1 drives task-dependent, spatially patterned M1 activity (some near-monosynaptic)—explains why biomimetic contact-transient stimulation preserves BCI decoding better than sustained ICMS.",
    "scale": "3 participants (NCT01894802)",
    "task": "Record M1 while delivering S1 ICMS during rest and virtual-hand BCI control",
    "tags": ["finger", "reach-grasp", "perception", "closed-loop"],
    "url": "https://dabi.loni.usc.edu/dsi/6281M47AHII3",
    "paper": "Shelchkova et al., 2023",
    "paperUrl": "https://doi.org/10.1038/s41467-023-43140-2"
  },
{
    "id": "gaunt-icms-object-tactile",
    "name": "Self-tuned ICMS for object-like tactile qualities (2025)",
    "method": "Utah Array",
    "species": "Human",
    "n": "3",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL / UChicago",
    "authors": "Verbaarschot, Gaunt",
    "papers": 1,
    "region": "Somatosensory cortex (S1 hand)",
    "depth": "Intracortical",
    "x": 485,
    "y": 159,
    "insight": "Participants self-tune ICMS parameters for virtual objects and recreate object-appropriate tactile qualities—shows S1 microstimulation can carry richer object semantics than intensity alone.",
    "scale": "3 male tetraplegic participants",
    "task": "Blinded self-customized ICMS profiles matched to virtual object tactile characteristics",
    "tags": ["finger", "perception", "closed-loop"],
    "url": "https://doi.org/10.18120/5b2x-2w11",
    "paper": "Verbaarschot et al., 2025",
    "paperUrl": "https://doi.org/10.1038/s41467-025-58616-6"
  },
{
    "id": "giroud-syllabic-phonemic",
    "name": "sEEG tracking of syllabic & phonemic speech timescales (2024)",
    "method": "sEEG",
    "species": "Human",
    "n": "11",
    "lab": ["Morillon"],
    "sublab": "INS Aix-Marseille · D-CAP",
    "authors": "Giroud, Morillon",
    "papers": 2,
    "region": "Auditory cortex (sEEG)",
    "depth": "Mid-Depth (sEEG)",
    "x": 345,
    "y": 409,
    "insight": "Shows concurrent theta syllabic and alpha–beta phonemic tracking in auditory cortex via spectral flux—multi-timescale speech parsing from intracranial listening.",
    "scale": "11 epilepsy patients · coherence/TRF/HFA analyses (~1.7 GB)",
    "task": "Passive listening to French sentences with syllabic/phonemic timescale manipulations",
    "tags": ["speech", "perception", "naturalistic"],
    "url": "https://doi.org/10.5061/dryad.t4b8gtj9r",
    "paper": "Giroud et al., Science Advances 2024",
    "paperUrl": "https://doi.org/10.1126/sciadv.ado8915"
  },
{
    "id": "mandarin-tonal-ecog",
    "name": "Mandarin tonal speech perception — HD-ECoG (2026)",
    "method": "ECoG",
    "species": "Human",
    "n": "4",
    "lab": ["Lu", "Li"],
    "sublab": "Huashan Hospital · Fudan",
    "authors": "Zhang, Lu, Li",
    "papers": 1,
    "region": "Language / auditory cortex (HD ECoG)",
    "depth": "Surface (ECoG)",
    "x": 368,
    "y": 394,
    "insight": "Rare high-density ECoG resource for tonal-language perception—word/syllable alignments, lexical tone, prosody, and high-gamma derivatives for Mandarin listening models.",
    "scale": "4 awake-craniotomy patients · 128–256 ch grids · 4–6 sessions of ~5 min each · BIDS-iEEG/NWB",
    "task": "Naturalistic continuous Mandarin sentence listening (ASCCD discourse)",
    "tags": ["speech", "perception", "naturalistic"],
    "url": "https://doi.org/10.57760/sciencedb.27618",
    "paper": "Zhang et al., 2026",
    "paperUrl": "https://doi.org/10.1038/s41597-026-07619-z"
  },
{
    "id": "chang-intonation-zenodo",
    "name": "STG ECoG during intonational prosody (2017)",
    "method": "ECoG",
    "species": "Human",
    "n": "~10 (multi-block)",
    "lab": "Chang",
    "sublab": "UCSF",
    "authors": "Tang, Chang",
    "papers": 8,
    "region": "Superior temporal gyrus / auditory cortex",
    "depth": "Surface (ECoG)",
    "x": 358,
    "y": 404,
    "insight": "Classic Chang-lab high-gamma ECoG for speech intonation/prosody encoding—with speech and non-speech f0-control conditions and analysis code.",
    "scale": "HG (70–150 Hz) blocks + stimuli + analysis code",
    "task": "Listening to intoned sentences and matched non-speech pitch controls",
    "tags": ["speech", "perception"],
    "url": "https://zenodo.org/records/826950",
    "paper": "Tang, Hamilton, Chang, Science 2017",
    "paperUrl": "https://doi.org/10.1126/science.aal3999"
  },
{
    "id": "brang-lipreading-ieeg",
    "name": "Auditory cortex lipreading — iEEG & fMRI (2024)",
    "method": "ECoG",
    "species": "Human",
    "n": "14 iEEG + 64 fMRI",
    "lab": "Brang",
    "sublab": "University of Michigan",
    "authors": "Karthik, Brang",
    "papers": 2,
    "region": "Auditory cortex (lipreading)",
    "depth": "Surface (ECoG / iEEG)",
    "x": 366,
    "y": 381,
    "insight": "Shows auditory cortex spatially encodes silently lipread words—paired iEEG+fMRI AV speech identification with earlier lipread than heard classification dynamics.",
    "scale": "~24.5 GB · preprocessed ERPs + fMRI MVPA",
    "task": "Auditory, visual (lipreading), and AV word identification (initial consonant)",
    "tags": ["speech", "perception", "vision"],
    "url": "https://doi.org/10.7302/0xb6-8855",
    "paper": "Karthik et al., 2024",
    "paperUrl": "https://scholar.google.com/scholar?q=Karthik%20et%20al.%2C%202024"
  },
{
    "id": "livingstone-ventral-visual",
    "name": "Macaque ventral visual pathway during free viewing (2024)",
    "method": "MEA",
    "species": "NHP",
    "n": "13 (~679 sessions)",
    "lab": "Livingstone",
    "sublab": "Harvard",
    "authors": "Xiao, Livingstone",
    "papers": 12,
    "region": "Ventral visual pathway (V1–IT)",
    "depth": "Intracortical",
    "x": 610,
    "y": 332,
    "insight": "Massive free-viewing natural-image corpus spanning the macaque ventral stream—millions of fixations for hierarchical visual representation learning.",
    "scale": "13 monkeys · 883 h · 4.6M fixations · ~53 GB",
    "task": "Natural-image free viewing with eye tracking across ventral visual areas",
    "tags": ["perception", "vision", "naturalistic", "chronic", "longitudinal"],
    "url": "https://dandiarchive.org/dandiset/000628",
    "paper": "Xiao et al., 2024",
    "paperUrl": "https://doi.org/10.1038/s41593-024-01631-5"
  },
{
    "id": "crcns-pvc8",
    "name": "Macaque V1 responses to natural images (CRCNS pvc-8) (2016)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "anesthetized macaques (Kohn)",
    "lab": "Kohn",
    "sublab": "Einstein / CRCNS",
    "authors": "Kohn",
    "papers": 20,
    "region": "Primary visual cortex (V1)",
    "depth": "Intracortical",
    "x": 731,
    "y": 278,
    "insight": "Utah-array V1 responses to flashed natural images and gratings—classic population coding resource for natural-scene models in primary visual cortex.",
    "scale": "Multi-electrode anesthetized macaque V1",
    "task": "Static natural images and gratings flashed during V1 Utah-array recording",
    "tags": ["perception", "vision"],
    "url": "https://crcns.org/data-sets/vc/pvc-8",
    "paper": "Kohn et al., 2016",
    "paperUrl": "https://scholar.google.com/scholar?q=Kohn%20Smith%20CRCNS%20pvc-8%20macaque%20V1"
  },
{
    "id": "crcns-pvc11",
    "name": "Macaque V1 spontaneous & evoked activity (CRCNS pvc-11) (2016)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "3–4 (6 arrays)",
    "lab": ["Kohn", "Smith"],
    "sublab": "Einstein / NYU / CMU",
    "authors": "Kohn",
    "papers": 15,
    "region": "Primary visual cortex (V1)",
    "depth": "Intracortical",
    "x": 712,
    "y": 277,
    "insight": "Paired spontaneous and visually evoked Utah-array V1 population activity—including gratings, natural-scene movie, and noise—for network-state and correlation analyses.",
    "scale": "~180 MB compressed · ~70–100 units/array",
    "task": "Gray-screen spontaneous activity plus gratings, natural movie, and noise movies",
    "tags": ["perception", "vision"],
    "url": "https://crcns.org/data-sets/vc/pvc-11",
    "paper": "Kohn et al., 2016",
    "paperUrl": "https://doi.org/10.6080/K0NC5Z4X"
  },
{
    "id": "freiwald-tsao-faces",
    "name": "Freiwald–Tsao face-patch view-invariant responses (2010)",
    "method": "MEA",
    "species": "NHP",
    "n": "2 (face-patch recordings)",
    "lab": ["Freiwald", "Tsao"],
    "sublab": "Rockefeller / Caltech",
    "authors": "Freiwald, Tsao",
    "papers": 40,
    "region": "Anterior IT face patch (AM)",
    "depth": "Intracortical",
    "x": 440,
    "y": 402,
    "insight": "Canonical macaque face-patch single-unit set—25 identities × 8 head orientations for viewpoint-invariant face identity decoding.",
    "scale": "MATLAB/CSV · Freiwald–Tsao FaceViews AM",
    "task": "Passive viewing of faces across identity and head orientation",
    "tags": ["perception", "vision"],
    "url": "https://readout.info/downloads/datasets/freiwald-tsao-face-views-am-dataset/",
    "paper": "Freiwald et al., 2010",
    "paperUrl": "https://doi.org/10.1126/science.1194908"
  },
{
    "id": "nin-v1-v4-1024-resting",
    "name": "1024-ch macaque V1/V4 resting-state neurophysiology (2022)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 macaques (A, L)",
    "lab": "Roelfsema",
    "sublab": "NIN Amsterdam",
    "authors": "Chen, Roelfsema",
    "papers": 12,
    "region": "Visual cortex (V1 / V4)",
    "depth": "Intracortical",
    "x": 687,
    "y": 268,
    "insight": "Chronic 16×Utah (1024-ch) V1+V4 resting-state corpus with overlapping RFs—large-scale LFP/MUA for intrinsic visual cortical dynamics (EBRAINS / GIN).",
    "scale": "16 Utah arrays · 1024 channels · 3 resting sessions/monkey (~22–42 min each) + fixation/RF",
    "task": "Eyes-closed / screen-off resting state; companion fixation checkerboard and RF-mapping sessions",
    "tags": ["perception", "vision", "naturalistic", "chronic", "longitudinal"],
    "url": "https://search.kg.ebrains.eu/instances/Dataset/0d9193c5-3ad2-4a15-a967-7b729ef97386",
    "paper": "Chen et al., 2022",
    "paperUrl": "https://doi.org/10.1038/s41597-022-01180-1"
  },
{
    "id": "ebrains-human-v3-mw",
    "name": "Human V3 microwire spikes & LFP (movie watching) (2019)",
    "method": "MEA",
    "species": "Human",
    "n": "1 epilepsy patient (chronic microwires in V3)",
    "lab": ["Roelfsema", "Self"],
    "sublab": "NIN / Maastricht / VU",
    "authors": "Self, Roelfsema, Possel",
    "papers": 8,
    "region": "Visual cortex (V3)",
    "depth": "Intracortical (microwires)",
    "x": 702,
    "y": 296,
    "insight": "First quantitative human V3 spiking + LFP from chronic microwires—clear RFs and macaque-like tuning, plus context/attention tasks (controlled EBRAINS access).",
    "scale": "2 microwires · spikes + LFP · contextual-modulation and curve-tracing tasks",
    "task": "Receptive-field mapping; contextual modulation and curve-tracing (Self et al., 2016 protocols)",
    "tags": ["perception", "vision", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/c76ee58e-2187-4b33-ad45-cf1ea7ab0d65",
    "paper": "Self et al., 2016 / EBRAINS 2019",
    "paperUrl": "https://doi.org/10.25493/XYBY-XYG"
  },
{
    "id": "brochier-riehle-utah-rtg",
    "name": "Brochier–Riehle M1 Utah reach-to-grasp (2018)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 macaques",
    "lab": ["Riehle", "Brochier"],
    "sublab": "INT Marseille / Jülich",
    "authors": "Brochier, Riehle, Grün",
    "papers": 85,
    "region": "M1 + dorsal premotor (PMd)",
    "depth": "Intracortical",
    "x": 436,
    "y": 156,
    "insight": "Classic open 10×10 Utah motor-cortex corpus for delayed reach-to-grasp—raw 30 kHz, LFP, online/offline spikes, and rich task events (GIN + EBRAINS).",
    "scale": "2 monkeys · chronic 96-ch Utah · sessions 10–20 min · continuous raw + LFP + sorted spikes",
    "task": "Instructed delayed reach-to-grasp with object grip conditions",
    "tags": ["reach-grasp", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/b23a87a2-3079-46ff-9649-d6a521952e4a",
    "paper": "Brochier et al., 2018",
    "paperUrl": "https://doi.org/10.1038/sdata.2018.55"
  },
{
    "id": "ebrains-v1-occluded-scenes",
    "name": "Macaque V1 Utah arrays — occluded natural scenes (2024)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 macaques (B, L)",
    "lab": ["Roelfsema", "Self"],
    "sublab": "NIN · EBRAINS",
    "authors": "Self, Roelfsema",
    "papers": 6,
    "region": "Primary visual cortex (V1)",
    "depth": "Intracortical",
    "x": 722,
    "y": 275,
    "insight": "Multi-Utah V1 MUA during passive viewing of full vs quadrant-occluded natural scenes—tests contextual fill-in under degraded feedforward input.",
    "scale": "Monkey B: 6×5×5 Utah (144 sites); monkey L: 14×8×8 Utah (896 sites)",
    "task": "Passive viewing of 24 natural scenes ± bottom-right occlusion",
    "tags": ["perception", "vision", "naturalistic", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/1ffac129-39e8-400e-84e8-0fe816f6efa7",
    "paper": "Self et al. · EBRAINS 2024",
    "paperUrl": "https://doi.org/10.25493/KABE-GS0"
  },
{
    "id": "ebrains-v1-proto-objects",
    "name": "Macaque V1 proto-object scene segmentation (2019)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 macaques",
    "lab": ["Roelfsema", "Self"],
    "sublab": "NIN · EBRAINS",
    "authors": "Self, Roelfsema",
    "papers": 15,
    "region": "Primary visual cortex (V1)",
    "depth": "Intracortical",
    "x": 728,
    "y": 267,
    "insight": "Chronic V1 array MUA for figure-ground proto-objects—learning and attention suppress background; naïve → trained → fixation → attentional-control phases.",
    "scale": "Trial-wise + condition-averaged MUA + eye data",
    "task": "Shape discrimination (n/u textures); passive fixation; attentional control",
    "tags": ["perception", "vision", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/e7572223-740a-4bc7-9fd6-c17e4f09d9e0",
    "paper": "Self et al., 2019",
    "paperUrl": "https://doi.org/10.25493/8FZY-8PW"
  },
{
    "id": "ebrains-prf-v1-v4-fmri",
    "name": "NHP population receptive fields — fMRI + V1/V4 (2023)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "macaques (paired fMRI + arrays)",
    "lab": ["Roelfsema", "Klink"],
    "sublab": "NIN · KU Leuven",
    "authors": "Klink, Chen, Vanduffel, Roelfsema",
    "papers": 10,
    "region": "Visual cortex (V1 / V4)",
    "depth": "Intracortical + whole-brain fMRI",
    "x": 697,
    "y": 268,
    "insight": "Bridges BOLD pRFs to Utah-array MUA/LFP pRFs in the same NHP visual hierarchy—shows fMRI pRFs track MUA (and gamma LFP) most closely.",
    "scale": "Preprocessed whole-brain fMRI + V1/V4 electrophysiology + analysis scripts",
    "task": "Population receptive-field mapping visual stimuli (Klink et al., 2021)",
    "tags": ["perception", "vision", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/603fba4f-0224-40d1-ae64-713f72af5c2c",
    "paper": "Klink et al., 2021/2023",
    "paperUrl": "https://doi.org/10.12751/g-node.2j01af"
  },
{
    "id": "ebrains-microstim-texture",
    "name": "V1/V4 microstimulation during texture segregation (2023)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "macaques",
    "lab": "Roelfsema",
    "sublab": "NIN · EBRAINS",
    "authors": "Klink, Roelfsema",
    "papers": 14,
    "region": "Visual cortex (V4)",
    "depth": "Intracortical",
    "x": 668,
    "y": 286,
    "insight": "Causal feedforward/feedback dissection via multi-electrode microstimulation during figure-ground texture segregation—links V1↔V4 interactions to perception.",
    "scale": "Multi-electrode extracellular + microstimulation",
    "task": "Figure-ground segregation with intracortical microstimulation (Klink et al., 2017)",
    "tags": ["perception", "vision", "closed-loop", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/d82f2571-a365-4265-a7a0-7c3124350088",
    "paper": "Klink / Roelfsema · GIN 2023",
    "paperUrl": "https://doi.org/10.12751/g-node.pgr84e"
  },
{
    "id": "ebrains-vlpfc-ppc-localglobal",
    "name": "vlPFC+PPC Utah arrays — local-global oddball (no-report) (2024)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 adult male macaques",
    "lab": "Panagiotaropoulos",
    "sublab": "EBRAINS",
    "authors": "Bellet, Gay, Panagiotaropoulos",
    "papers": 4,
    "region": "vlPFC + posterior parietal",
    "depth": "Intracortical",
    "x": 284,
    "y": 260,
    "insight": "Dual Utah arrays in macaque vlPFC and PPC during a local-global image-sequence no-report task—MUA for prefrontal-parietal predictive processing.",
    "scale": "2 monkeys · Utah arrays in vlPFC (45a) and PPC (7a/7b)",
    "task": "Local-global visual sequence / no-report paradigm",
    "tags": ["perception", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/c1f8fad9-0ea8-4a15-aace-e1c11c418f10",
    "paper": "Bellet, Gay, Panagiotaropoulos et al., Cell Reports 2024",
    "paperUrl": "https://doi.org/10.1016/j.celrep.2024.113952"
  },
{
    "id": "ebrains-vlpfc-ppc-rsvp",
    "name": "vlPFC+PPC Utah arrays — RSVP no-report paradigm (2022)",
    "method": "Utah Array",
    "species": "NHP",
    "n": "2 adult male macaques",
    "lab": "Panagiotaropoulos",
    "sublab": "EBRAINS",
    "authors": "Bellet, Gay, Dwarakanath, Panagiotaropoulos",
    "papers": 4,
    "region": "Ventrolateral prefrontal (vlPFC)",
    "depth": "Intracortical",
    "x": 270,
    "y": 258,
    "insight": "Companion Utah vlPFC+PPC MUA during rapid serial visual presentation (RSVP) no-report—pairs with the local-global release for prefrontal-parietal visual dynamics.",
    "scale": "2 monkeys · Utah arrays vlPFC + PPC",
    "task": "Rapid serial visual presentation (RSVP) no-report paradigm",
    "tags": ["perception", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/e7253a3e-d51c-4044-a709-d9730587a1fc",
    "paper": "Bellet, Gay, Panagiotaropoulos et al., Neurosci Consciousness 2022",
    "paperUrl": "https://doi.org/10.1093/nc/niac005"
  },
{
    "id": "ebrains-hid-seeg",
    "name": "Human Intracranial Database (HID) — clinical sEEG (release-5) (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "epilepsy cohort (multi-task localizers)",
    "lab": "Lachaux",
    "sublab": "Lyon · EBRAINS",
    "authors": "Lachaux",
    "papers": 25,
    "region": "Distributed (language / cognitive networks)",
    "depth": "Stereotactic depth (sEEG)",
    "x": 402,
    "y": 278,
    "insight": "Large controlled-access sEEG functional-localizer library—language, memory, and cognitive short tasks designed to activate large-scale networks.",
    "scale": "Up to 8 behavioral localizer tasks per patient",
    "task": "Functional localizers (language LEC, memory, attention, motor, etc.)",
    "tags": ["speech", "perception"],
    "url": "https://search.kg.ebrains.eu/instances/bb13d2d1-4609-4790-a20b-678836ad486f",
    "paper": "Lachaux et al. · HID release-5 (EBRAINS 2023)",
    "paperUrl": "https://doi.org/10.25493/fcpj-nz"
  },
{
    "id": "ebrains-ftract-seeg",
    "name": "F-TRACT — whole-brain sEEG connectivity atlas (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "583 patients / 593 implantations",
    "lab": "David",
    "sublab": "Grenoble · EBRAINS",
    "authors": "David",
    "papers": 40,
    "region": "Whole-brain (parcellated)",
    "depth": "Stereotactic depth (sEEG CCEP)",
    "x": 468,
    "y": 318,
    "insight": "Probabilistic human anatomo-functional connectivity from cohort-scale sEEG single-pulse CCEPs—propagation delay and strength matrices across 25 parcellations.",
    "scale": "593 implantations · responses ≤50 ms · low-spike QC version P_00_v2210",
    "task": "Single-site cortical stimulation with whole-implantation CCEP recording",
    "tags": ["perception", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/f37c9d90-3e3e-4b57-81c0-59e4cc681b63",
    "paper": "F-TRACT · EBRAINS 2023",
    "paperUrl": "https://doi.org/10.25493/Q882-QXN"
  },
{
    "id": "ebrains-kucewicz-multilingual-seeg",
    "name": "Multilingual cognitive sEEG + eye-tracking (2024)",
    "method": "sEEG",
    "species": "Human",
    "n": "clinical epilepsy cohort",
    "lab": "Kucewicz",
    "sublab": "Gdańsk / Mayo · EBRAINS",
    "authors": "Kucewicz, Cimbalnik",
    "papers": 8,
    "region": "Distributed depth contacts (+ micro)",
    "depth": "sEEG macro + micro contacts",
    "x": 388,
    "y": 302,
    "insight": "Battery of multilingual memory/cognitive tasks with simultaneous sEEG LFP (macro+micro) and eye tracking—controlled EBRAINS cognitive iEEG release.",
    "scale": "Multi-task free-recall / paired-associate / eye-tracking battery",
    "task": "Free recall, paired-associate learning, and related cognitive + eye-tracking tasks",
    "tags": ["speech", "perception", "naturalistic"],
    "url": "https://search.kg.ebrains.eu/instances/9b47a287-dd44-42ae-8285-dfb04e117ec6",
    "paper": "Cimbalnik / Kucewicz · Sci Data 2025",
    "paperUrl": "https://doi.org/10.1038/s41597-025-05222-2"
  },
{
    "id": "ebrains-kucewicz-memory-ieeg",
    "name": "iEEG memory tasks with pupillometry (2020)",
    "method": ["ECoG", "sEEG"],
    "species": "Human",
    "n": "epilepsy patients (>100 channels each)",
    "lab": "Kucewicz",
    "sublab": "EBRAINS",
    "authors": "Kucewicz",
    "papers": 12,
    "region": "Distributed cortical / depth sites",
    "depth": "ECoG and/or sEEG",
    "x": 374,
    "y": 326,
    "insight": "Combined ECoG+sEEG memory corpus with pupillometry—free-recall and paired-associate paradigms for human memory electrophysiology.",
    "scale": "~1 h multilingual memory-task battery / patient · >100 channels/patient typical",
    "task": "Free recall and paired-associate learning with pupillometry",
    "tags": ["perception", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/f2f41456-82d6-40cc-88e2-12a8d5b375f8",
    "paper": "Kucewicz · EBRAINS 2020",
    "paperUrl": "https://doi.org/10.25493/GKNT-T3X"
  },
{
    "id": "ebrains-ccep-mip",
    "name": "CCEP connectivity database (EBRAINS MIP) (2020)",
    "method": "sEEG",
    "species": "Human",
    "n": "multi-center epilepsy cohort",
    "lab": "David",
    "sublab": "Grenoble / EBRAINS MIP",
    "authors": "David, Jegou, Boyer",
    "papers": 10,
    "region": "Distributed (CCEP connectivity)",
    "depth": "Intracranial (sEEG/ECoG stimulation)",
    "x": 486,
    "y": 338,
    "insight": "Pseudonymized BIDS CCEP library from clinical intracranial stimulation—effective connectivity companion to F-TRACT-style analyses.",
    "scale": "Multi-patient CCEP responses",
    "task": "Single-pulse direct cortical stimulation with CCEP recording",
    "tags": ["perception"],
    "url": "https://search.kg.ebrains.eu/instances/ebe50517-41d5-4029-9355-04f1e49e23c8",
    "paper": "Trebaul, David et al., NeuroImage 2018",
    "paperUrl": "https://doi.org/10.1016/j.neuroimage.2018.07.039"
  },
{
    "id": "ebrains-seeg-hdeeg-stim-params",
    "name": "Simultaneous sEEG + HD-EEG stimulation parameters (2022)",
    "method": "sEEG",
    "species": "Human",
    "n": "epilepsy patients",
    "lab": "Massimini",
    "sublab": "University of Milan · EBRAINS",
    "authors": "Massimini",
    "papers": 8,
    "region": "Multi-lobe (cingulate, insula, FPOT)",
    "depth": "sEEG + high-density scalp EEG",
    "x": 420,
    "y": 348,
    "insight": "Systematically varies geometrical/physical/topological stimulation parameters while recording simultaneous sEEG CCEPs and HD-EEG—bridges sparse invasive and scalp coverage.",
    "scale": "Paired sEEG + HD-EEG during intracerebral stimulation",
    "task": "Intracerebral single-pulse stimulation with parametric sweeps",
    "tags": ["perception"],
    "url": "https://search.kg.ebrains.eu/instances/b1c3e79e-ca4a-4a05-9235-b93cf1cb678d",
    "paper": "Parmigiani, Mikulan, Massimini et al., Brain Stimul 2022",
    "paperUrl": "https://doi.org/10.1016/j.brs.2022.04.007"
  },
{
    "id": "ebrains-seeg-sensory-stim",
    "name": "sEEG + HD-EEG during sensory & intracortical stim (2023)",
    "method": "sEEG",
    "species": "Human",
    "n": "epilepsy patients",
    "lab": "Massimini",
    "sublab": "University of Milan · EBRAINS",
    "authors": "Massimini",
    "papers": 6,
    "region": "Somatosensory cortex / distributed",
    "depth": "sEEG + HD-EEG",
    "x": 436,
    "y": 366,
    "insight": "Simultaneous hd-EEG and sEEG during median-nerve sensory stimulation and intracortical electrical stimulation with subjective reports.",
    "scale": "Sensory + intracranial stim blocks",
    "task": "Median-nerve stimulation and intracortical stim with report conditions",
    "tags": ["finger", "perception"],
    "url": "https://search.kg.ebrains.eu/instances/a12a4d28-ca1c-4e03-9891-3ab696a1ac28",
    "paper": "Mikulan, Pigorini, Massimini et al. · EBRAINS 2023",
    "paperUrl": "https://doi.org/10.25493/ef4k-hjh"
  },
{
    "id": "ebrains-hdeeg-seeg-sourceloc",
    "name": "HD-EEG + sEEG ground-truth source localization (2020)",
    "method": "sEEG",
    "species": "Human",
    "n": "epilepsy patients",
    "lab": "Massimini",
    "sublab": "University of Milan · EBRAINS",
    "authors": "Massimini",
    "papers": 15,
    "region": "Distributed (stim–record pairs)",
    "depth": "sEEG stimulation + HD-EEG",
    "x": 452,
    "y": 384,
    "insight": "Gold-standard coupled HD-EEG/sEEG for benchmarking EEG source-localization algorithms against known intracerebral stim sites.",
    "scale": "Simultaneous intracerebral stim + HD-EEG",
    "task": "Single-pulse intracerebral stimulation with scalp HD-EEG",
    "tags": ["perception"],
    "url": "https://search.kg.ebrains.eu/instances/f557d71e-fe11-43d7-8225-7c2d432f34b9",
    "paper": "Massimini · EBRAINS 2020",
    "paperUrl": "https://doi.org/10.25493/NXN2-05W"
  },
{
    "id": "ebrains-mesoscale-epilepsy",
    "name": "Mesoscale epileptic networks — multimodal iEEG",
    "method": "Utah Array",
    "species": "Human",
    "n": "clinical epilepsy cohort",
    "lab": "Theys",
    "sublab": "Leuven · EBRAINS",
    "authors": "Theys",
    "papers": 5,
    "region": "Multi-region intracortical",
    "depth": "Intracranial (iEEG + Utah LFP/MUA)",
    "x": 478,
    "y": 302,
    "insight": "Multimodal intracranial epilepsy release combining iEEG with Utah-array LFP/MUA for mesoscale network dynamics—rare human Utah+clinical pairing on EBRAINS.",
    "scale": "iEEG + LFP + MUA multimodal package",
    "task": "Clinical epilepsy monitoring / network characterization",
    "tags": ["perception", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/ffca40da-0e1e-42d8-bd17-ab04c7a5e4c9",
    "paper": "Theys et al. · Sci Data 2025",
    "paperUrl": "https://doi.org/10.1038/s41597-025-05026-4"
  },
{
    "id": "ebrains-frontoparietal-decisions",
    "name": "Frontoparietal epidural ECoG during decisions (2023)",
    "method": "ECoG",
    "species": "Human",
    "n": "clinical cohort",
    "lab": "Theys",
    "sublab": "Leuven · EBRAINS",
    "authors": "Cecchini, Theys",
    "papers": 4,
    "region": "Motor + parietal cortex",
    "depth": "Epidural ECoG",
    "x": 418,
    "y": 196,
    "insight": "Epidural ECoG during consequential decision-making in frontoparietal cortex—goal-oriented action sequencing with fMRI/structural companions.",
    "scale": "Epidural ECoG + neuroimaging",
    "task": "Consequential decision-making / action-sequence task (Cecchini et al., 2023)",
    "tags": ["reach-grasp", "perception"],
    "url": "https://search.kg.ebrains.eu/instances/72062c1b-e10a-4631-ba17-06be45995022",
    "paper": "Cecchini et al., 2023",
    "paperUrl": "https://doi.org/10.25493/KR8J-06U"
  },
{
    "id": "ebrains-neuroseeker-cmos",
    "name": "NeuroSeeker 1344-ch CMOS probe during foraging (2021)",
    "method": "MEA",
    "species": "Mouse",
    "n": "freely moving rodents (foraging)",
    "lab": "Dimitriadis",
    "sublab": "NeuroSeeker · EBRAINS",
    "authors": "Dimitriadis",
    "papers": 8,
    "region": "Deep / multi-region probe",
    "depth": "Intracortical CMOS probe",
    "x": 474,
    "y": 345,
    "insight": "Ultra-dense CMOS probe (~3× Neuropixels channels, 2× density) in freely moving foraging—tests whether higher channel counts improve naturalistic decoding without restricting mobility.",
    "scale": "1344 simultaneous electrodes · large-arena virtual foraging",
    "task": "Freely moving foraging / virtual foraging behavior",
    "tags": ["naturalistic", "chronic"],
    "url": "https://search.kg.ebrains.eu/instances/73bb52d7-d217-4da1-98f8-d81e10063499",
    "paper": "Dimitriadis et al., 2020/2021",
    "paperUrl": "https://doi.org/10.25493/1YN8-1J4"
  },
{
    "id": "ebrains-vep-cohort",
    "name": "Virtual Epileptic Patient Cohort (TVB / EBRAINS) (v2.0)",
    "method": "sEEG",
    "species": "Human",
    "n": "30 drug-resistant epilepsy patients (virtualized)",
    "lab": "Jirsa",
    "sublab": "Marseille · EBRAINS",
    "authors": "Jirsa, Dollomaja, Wang",
    "papers": 20,
    "region": "Whole-brain (patient-specific SEEG)",
    "depth": "Simulated SEEG from real implantations",
    "x": 492,
    "y": 402,
    "insight": "Patient-specific TVB models with ground-truth EZ hypotheses—simulated spontaneous/stimulation seizures and interictal spikes matched to empirical SEEG geometry.",
    "scale": "30 subjects · BIDS-iEEG compatible virtual cohort",
    "task": "Simulated seizures / stimulation / interictal activity for method evaluation",
    "tags": ["perception"],
    "url": "https://search.kg.ebrains.eu/instances/7203adc5-5e90-485d-930d-2f6f3f2b9bb2",
    "paper": "Jirsa / VEP · EBRAINS 2025",
    "paperUrl": "https://doi.org/10.25493/QJER-JGF"
  },
{
    "id": "corticom-crone",
    "name": "CortiCom chronic ECoG speech BCI (Crone) (2023)",
    "method": "ECoG",
    "species": "Human",
    "n": "clinical ALS / LIS cohort (NCT03567213)",
    "lab": "Crone",
    "sublab": "Johns Hopkins",
    "authors": "Crone, Luo, Fifer",
    "papers": 12,
    "region": "Ventral sensorimotor / speech cortex",
    "depth": "Subdural (HD-ECoG grids)",
    "x": 318,
    "y": 238,
    "insight": "Chronic dual 64-ch ECoG speech BCI archive (CortiCom)—self-paced command decoding stable for months without recalibration; DABI UH3 clinical deposit.",
    "scale": "~67 GB / 1.2k+ files · up to 128 subdural channels",
    "task": "Intended speech commands for communication-board / home-device BCI control",
    "tags": ["speech", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/projects/1UH3NS114439",
    "paper": "Luo et al., 2023",
    "paperUrl": "https://doi.org/10.1002/advs.202304853"
  },
{
    "id": "viventi-microecog-speech",
    "name": "Wireless micro-ECoG speech prosthesis (Viventi) (2023)",
    "method": "ECoG",
    "species": "Human",
    "n": "device-development / clinical speech cohort",
    "lab": "Viventi",
    "sublab": "Duke",
    "authors": "Viventi",
    "papers": 6,
    "region": "Speech cortex (high-density surface)",
    "depth": "Subdural micro-ECoG",
    "x": 296,
    "y": 262,
    "insight": "NIH wireless high-density micro-ECoG speech prosthesis program—toward fully implanted, high-channel speech decoding (DABI deposit).",
    "scale": "Intra-op ≤15 min recording / ≤1.5 min spoken duration · 4.06 GB / 30 files",
    "task": "Speech / imagined-speech neuroprosthesis development with wireless micro-ECoG arrays",
    "tags": ["speech", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/projects/7RKNEJSWZXFW",
    "paper": "Duraivel, Viventi, Cogan et al., Nat Commun 2023",
    "paperUrl": "https://doi.org/10.1038/s41467-023-42555-1"
  },
{
    "id": "collinger-action-imagery",
    "name": "UPitt ActionImagery — motor imagery vs wrist force (2024)",
    "method": "Utah Array",
    "species": "Human",
    "n": "2 (incomplete SCI; residual wrist function)",
    "lab": ["Collinger", "Dekleva"],
    "sublab": "UPitt RNEL",
    "authors": "Dekleva, Collinger",
    "papers": 8,
    "region": "Motor cortex hand-knob (M1)",
    "depth": "Intracortical",
    "x": 461,
    "y": 170,
    "insight": "Utah-array motor cortex during executed vs imagined isometric wrist extensions—shared dynamics reoriented into an imagery-specific subspace (Dekleva et al.). DABI ActionImagery deposit.",
    "scale": "4.78 GB · 1 file (DABI); 2 participants, multiple sessions",
    "task": "Isometric wrist-extension force targets: executed action vs motor imagery",
    "tags": ["motor-imagery", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/projects/1QS5A8VQBZ16",
    "paper": "Dekleva, Collinger et al., Nat Hum Behav 2024",
    "paperUrl": "https://doi.org/10.1038/s41562-023-01804-5"
  },
{
    "id": "collinger-flip-bucket",
    "name": "UPitt Flip-that-Bucket asynchronous reach BMI (2021)",
    "method": "Utah Array",
    "species": "Human",
    "n": "UH3 clinical participant(s)",
    "lab": ["Collinger", "Gaunt"],
    "sublab": "UPitt RNEL",
    "authors": "Collinger",
    "papers": 3,
    "region": "Motor cortex (M1 arm/hand)",
    "depth": "Intracortical",
    "x": 448,
    "y": 159,
    "insight": "Real-time asynchronous multi-unit classifier for a physical flip-bucket task—self-paced intracortical control beyond cued center-out blocks.",
    "scale": "~35 GB / 417 files",
    "task": "Asynchronous real-world object interaction (flip-that-bucket) with MUA decoding",
    "tags": ["reach-grasp", "naturalistic", "closed-loop", "chronic", "longitudinal"],
    "url": "https://dabi.loni.usc.edu/projects/VB7674Y4UPDW",
    "paper": "Related literature (search)",
    "paperUrl": "https://scholar.google.com/scholar?q=Collinger%20Gaunt%20Flip%20that%20Bucket%20reach%20grasp%20BCI"
  },
{
    "id": "chang-speech-motor-dabi",
    "name": "Chang lab speech-motor cortex ECoG (DABI) (2018)",
    "method": "ECoG",
    "species": "Human",
    "n": "epilepsy / speech-production cohort",
    "lab": "Chang",
    "sublab": "UCSF",
    "authors": "Chang",
    "papers": 35,
    "region": "Speech sensorimotor cortex",
    "depth": "Subdural (HD-ECoG)",
    "x": 274,
    "y": 248,
    "insight": "Large DABI deposit for Chang-lab speech-motor cortex encoding/decoding (HD-ECoG articulatory kinematics)—complements smaller open Chang slices already in the catalog.",
    "scale": "~65 GB / 255 files",
    "task": "Overt speech production / articulatory kinematic encoding in sensorimotor cortex",
    "tags": ["speech"],
    "url": "https://dabi.loni.usc.edu/projects/1U01NS098971",
    "paper": "Chartier, Anumanchipalli, Johnson, Chang, Neuron 2018",
    "paperUrl": "https://doi.org/10.1016/j.neuron.2018.04.031"
  },
{
    "id": "utrecht-motor-fmri-ds005366",
    "name": "Large-scale motor/sensory fMRI for BCI targeting (2025)",
    "method": "fMRI",
    "species": "Human",
    "n": "155 participants · 471 task runs",
    "lab": "Ramsey",
    "sublab": "UMC Utrecht · PANDA",
    "authors": "Bom, Ramsey",
    "papers": 2,
    "region": "Sensorimotor cortex",
    "depth": "Extracranial (fMRI)",
    "x": 398,
    "y": 142,
    "insight": "UMC Utrecht sensorimotor fMRI library for implant targeting and developmental motor maps—executed/imagined movement and brush stimulation across fingers, hand, arm, feet, and mouth (ages 6–89; healthy + epilepsy/tumor).",
    "scale": "155 subjects (92 healthy, 63 clinical) · 471 runs; event-related finger-mapping ~1 min/run; block designs longer",
    "task": "Block and event-related motor execution, motor imagery, and somatosensory brush stimulation for somatotopic localization",
    "tags": ["finger", "reach-grasp", "motor-imagery", "perception"],
    "url": "https://openneuro.org/datasets/ds005366/versions/2.0.0",
    "paper": "Bom et al., medRxiv 2024 / OpenNeuro ds005366 v2.0.0",
    "paperUrl": "https://doi.org/10.1101/2024.07.29.24311044"
  }
];

  const METHODS = ["Utah Array","Neuropixels","MEA","ECoG","sEEG","DBS","fMRI"];
  const SPECIES = ["Human","NHP","Mouse","Songbird"];
  // Task tags drive Color-by Task + the Tasks filter row
  const TASK_ORDER = [
    "cursor",
    "speech",
    "finger",
    "reach-grasp",
    "motor-imagery",
    "perception",
    "vision",
    "naturalistic",
  ];
  // Non-task property tags (still filterable; not used for Color-by Task)
  const META_TAG_ORDER = [
    "closed-loop",
    "open-loop",
    "chronic",
    "longitudinal",
    "benchmark",
  ];
  const TAG_ORDER = [...TASK_ORDER, ...META_TAG_ORDER];

  // Hover blurbs for task / meta tags (filters, card chips, and Task-colored legend)
  const TAG_HELP = {
    cursor:
      "Controlling a 2D/3D computer cursor or pointer from neural activity—classic communication/motor BMI readout.",
    speech:
      "Speech or speech-like communication: attempted / imagined / inner speech, handwriting-to-text, or oral/articulatory decoding.",
    finger:
      "Individual finger or multi-finger control / attempted finger presses (often dexterous manipulandum or keyboard-like tasks).",
    "reach-grasp":
      "Arm reaching, grasp, or object interaction—center-out, random-target, or reach-to-grasp behaviors.",
    "motor-imagery":
      "Imagined or attempted movement without overt execution (or instructed-delay preparation treated as imagery-like control).",
    perception:
      "Sensory encoding rather than motor output: passive listening, touch, or other stimulus-driven responses without a primary control effector.",
    vision:
      "Visual perception or visually driven tasks: image/movie viewing, visual cortex physiology, eye-tracking-aligned viewing.",
    naturalistic:
      "Less constrained behavior: free viewing, conversation, daily activity, or continuous real-world-like settings vs. highly stereotyped trials.",
    "closed-loop":
      "Real-time neural control where decoded output immediately drives the interface the subject is using (online BMI).",
    "open-loop":
      "Offline / open-loop recordings or stimulation without online decoded control of the effector.",
    chronic:
      "Long-timescale / multi-session implants or recordings—stability, drift, and recalibration matter.",
    longitudinal:
      "Repeated measures over extended calendar time (days to years)—yield, stability, drift, or adaptation tracked across sessions.",
    benchmark:
      "Formal shared evaluation set: competition track, NLB split, or named benchmark suite with fixed tasks/splits—not merely a popular public corpus.",
  };


  function asList(v) {
    if (Array.isArray(v)) return v.filter(Boolean);
    if (v == null || v === "") return [];
    return [v];
  }

  function labsOf(d) {
    return asList(d.lab);
  }

  // Lab tags sorted by dataset count descending, then alphabetically
  const LAB_COUNTS = {};
  DATA.forEach((d) => {
    labsOf(d).forEach((lab) => {
      LAB_COUNTS[lab] = (LAB_COUNTS[lab] || 0) + 1;
    });
  });
  const LABS = Object.keys(LAB_COUNTS).sort(
    (a, b) => LAB_COUNTS[b] - LAB_COUNTS[a] || a.localeCompare(b)
  );

  // Node radius scaled smoothly by published papers using the dataset (log scale)
  function nodeRadius(d) {
    const p = Math.max(1, Number(d.papers) || 5);
    // ~half the original radius: smaller than the old blobs, still readable.
    return +((4.4 + Math.log10(p + 1) * 3.7) / 2).toFixed(2);
  }

  function zoomScale() {
    return VIEW_W / (state.view.w || VIEW_W);
  }

  // Cached node groups — used to reset transforms (no counter-scaling on zoom)
  let nodeScaleCache = null;
  let nodesWorldSized = false;

  function invalidateNodeScaleCache() {
    nodeScaleCache = null;
    nodesWorldSized = false;
  }

  function ensureNodeScaleCache(root) {
    if (nodeScaleCache) return nodeScaleCache;
    nodeScaleCache = Array.from(root.querySelectorAll(".bci-node")).map((el) => {
      const d = DATA_BY_ID[el.getAttribute("data-node-id")];
      return d ? { el, x: d.x, y: d.y } : null;
    }).filter(Boolean);
    return nodeScaleCache;
  }

  // Keep nodes in world space so zooming in makes them larger / easier to tap
  function syncNodeSizes(root) {
    if (nodesWorldSized && nodeScaleCache) return;
    nodesWorldSized = true;
    const nodes = ensureNodeScaleCache(root);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.el.setAttribute("transform", `translate(${n.x}, ${n.y})`);
    }
  }

  // Deterministic PRNG for the greyed-out brain-shaped background graph
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Anatomical sagittal brain shape mask (union of cerebrum lobes + cerebellum + brainstem)
  function isInCerebrum(x, y) {
    const lobes = [
      // Frontal lobe (anterior-left)
      { cx: 285, cy: 245, rx: 122, ry: 108 },
      // Dorsal motor / parietal arch
      { cx: 452, cy: 205, rx: 185, ry: 112 },
      // Occipital pole (posterior-right)
      { cx: 632, cy: 286, rx: 118, ry: 102 },
      // Temporal lobe (ventral-middle-left)
      { cx: 382, cy: 364, rx: 152, ry: 74 },
      // Central core / deep subcortical fill
      { cx: 458, cy: 306, rx: 165, ry: 96 },
    ];
    for (const l of lobes) {
      const dx = (x - l.cx) / l.rx;
      const dy = (y - l.cy) / l.ry;
      if (dx * dx + dy * dy <= 1.0) return true;
    }
    return false;
  }

  function isInCerebellum(x, y) {
    const dx = (x - 614) / 86;
    const dy = (y - 446) / 48;
    return dx * dx + dy * dy <= 1.0 && y > 394;
  }

  function isInBrainstem(x, y) {
    if (y < 410 || y > 565) return false;
    const t = (y - 410) / 155;
    const centerX = 492 + t * 40;
    const halfW = 24 - t * 6;
    return Math.abs(x - centerX) <= halfW;
  }

  function isInsideBrain(x, y) {
    return isInCerebrum(x, y) || isInCerebellum(x, y) || isInBrainstem(x, y);
  }

  // Generate greyed-out random background nodes & edges that collectively shape a brain
  function buildBrainMesh() {
    const rand = mulberry32(202604);
    const pts = [];

    // 1) Interior + cortical rim nodes inside the brain volume
    // Keep the mesh light — hundreds of SVG lines/circles make zoom/pan expensive.
    const minDist = 25;
    let attempts = 0;
    while (pts.length < 160 && attempts < 20000) {
      attempts++;
      const x = 140 + rand() * 640;
      const y = 80 + rand() * 495;
      if (!isInsideBrain(x, y)) continue;

      // Slight bias toward outer boundary so the brain silhouette reads super crisply
      const nearEdge =
        !isInsideBrain(x + 18, y) ||
        !isInsideBrain(x - 18, y) ||
        !isInsideBrain(x, y + 18) ||
        !isInsideBrain(x, y - 18);
      if (!nearEdge && rand() < 0.34) continue;

      let ok = true;
      for (let i = 0; i < pts.length; i++) {
        const dx = pts[i].x - x;
        const dy = pts[i].y - y;
        if (dx * dx + dy * dy < minDist * minDist) {
          ok = false;
          break;
        }
      }
      if (ok) {
        pts.push({
          x: +x.toFixed(1),
          y: +y.toFixed(1),
          r: +(1.7 + rand() * 1.9).toFixed(2),
          op: +(nearEdge ? 0.22 + rand() * 0.14 : 0.11 + rand() * 0.11).toFixed(2),
        });
      }
    }

    // 2) Sparse outer scalp-ring ghost nodes around the top arc (for EEG/fMRI context)
    for (let i = 0; i < 18; i++) {
      const angle = Math.PI * (0.98 - (i / 17) * 0.94);
      const x = 445 + Math.cos(angle) * (344 + (rand() - 0.5) * 14);
      const y = 300 - Math.sin(angle) * (252 + (rand() - 0.5) * 14);
      pts.push({
        x: +x.toFixed(1),
        y: +y.toFixed(1),
        r: +(1.5 + rand() * 1.0).toFixed(2),
        op: 0.12,
        outer: true,
      });
    }

    // 3) Connect each mesh node to its nearest neighbors within range (keeping brain contour intact)
    const edges = [];
    const seen = new Set();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const maxD = p.outer ? 88 : 68;
      const cand = [];
      for (let j = 0; j < pts.length; j++) {
        if (i === j) continue;
        const q = pts[j];
        if (Boolean(p.outer) !== Boolean(q.outer)) continue;
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d <= maxD) cand.push({ j, d });
      }
      cand.sort((a, b) => a.d - b.d);
      const k = p.outer ? 2 : 5;
      for (let m = 0; m < Math.min(k, cand.length); m++) {
        const j = cand[m].j;
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        const q = pts[j];
        // Avoid bridging across empty gaps outside the brain
        if (!p.outer) {
          const mx = (p.x + q.x) / 2;
          const my = (p.y + q.y) / 2;
          if (!isInsideBrain(mx, my)) continue;
        }
        seen.add(key);
        edges.push({ x1: p.x, y1: p.y, x2: q.x, y2: q.y, outer: Boolean(p.outer) });
      }
    }

    // 4) Bridge any isolated islands so the inner mesh is one connected network (Prim's MST)
    const inner = [];
    for (let i = 0; i < pts.length; i++) if (!pts[i].outer) inner.push(i);
    const inTree = new Set([inner[0]]);
    const best = new Map();
    const relax = (i) => {
      for (const j of inner) {
        if (inTree.has(j)) continue;
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        const cur = best.get(j);
        if (!cur || d < cur.d) best.set(j, { d, from: i });
      }
    };
    relax(inner[0]);
    while (inTree.size < inner.length) {
      let pick = -1;
      let pickD = Infinity;
      for (const [j, v] of best) {
        if (v.d < pickD) {
          pickD = v.d;
          pick = j;
        }
      }
      if (pick < 0) break;
      const from = best.get(pick).from;
      best.delete(pick);
      inTree.add(pick);
      const key = from < pick ? `${from}-${pick}` : `${pick}-${from}`;
      if (!seen.has(key)) {
        seen.add(key);
        const p = pts[from];
        const q = pts[pick];
        edges.push({ x1: p.x, y1: p.y, x2: q.x, y2: q.y, outer: false });
      }
      relax(pick);
    }

    return { pts, edges };
  }

  // Same-lab edges: ring for small labs; denser kNN mesh when a lab has many datasets
  function buildLabEdges() {
    const byLab = {};
    DATA.forEach((d) => {
      labsOf(d).forEach((lab) => {
        if (!byLab[lab]) byLab[lab] = [];
        byLab[lab].push(d);
      });
    });
    const edges = [];
    const seen = new Set();
    function addEdge(lab, a, b) {
      if (!a || !b || a.id === b.id) return;
      const key = a.id < b.id ? `${a.id}|${b.id}` : `${b.id}|${a.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      edges.push({ lab, a, b });
    }

    Object.entries(byLab).forEach(([lab, nodes]) => {
      if (nodes.length < 2) return;

      // Angular ring keeps a continuous silhouette for small clusters
      const cx = nodes.reduce((s, n) => s + n.x, 0) / nodes.length;
      const cy = nodes.reduce((s, n) => s + n.y, 0) / nodes.length;
      const ordered = [...nodes].sort(
        (a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx)
      );
      for (let i = 0; i < ordered.length; i++) {
        const a = ordered[i];
        const b = ordered[(i + 1) % ordered.length];
        if (ordered.length === 2 && i === 1) break;
        addEdge(lab, a, b);
      }

      // Labs with many datasets: strengthen with local k-nearest links (+ a few mid-range chords)
      if (nodes.length > 4) {
        const kNear = nodes.length >= 12 ? 3 : 2;
        nodes.forEach((a) => {
          const others = nodes
            .filter((b) => b.id !== a.id)
            .map((b) => ({ b, d: Math.hypot(a.x - b.x, a.y - b.y) }))
            .sort((u, v) => u.d - v.d);
          for (let i = 0; i < Math.min(kNear, others.length); i++) {
            addEdge(lab, a, others[i].b);
          }
        });

        // Occasional longer chords so big clusters don't look like a hollow ring
        const chordStep = nodes.length >= 12 ? 3 : 2;
        for (let i = 0; i < ordered.length; i++) {
          const b = ordered[(i + chordStep) % ordered.length];
          addEdge(lab, ordered[i], b);
        }
      }
    });
    return edges;
  }

  const BRAIN_MESH = buildBrainMesh();
  const LAB_EDGES = buildLabEdges();

  const DATA_BY_ID = {};
  DATA.forEach((d) => {
    DATA_BY_ID[d.id] = d;
  });

  const VIEW_W = 880;
  const VIEW_H = 620;
  const ZOOM_MIN = 1;
  const ZOOM_MAX = 4;

  const state = {
    q: "",
    method: new Set(),
    species: new Set(),
    lab: new Set(),
    tags: new Set(),
    selectedId: null,
    hoveredId: null,
    colorBy: "method",    // "method" | "species" | "task"
    labelMode: "hover",   // "hover" | "name" | "species" | "tags"
    // Visible window into 880×620 brain space (applied as world transform)
    view: { x: 0, y: 0, w: VIEW_W, h: VIEW_H },
  };

  function methodsOf(d) {
    return asList(d.method);
  }

  function speciesOf(d) {
    return asList(d.species);
  }

  function sharesLab(a, b) {
    const labsB = new Set(labsOf(b));
    return labsOf(a).some((lab) => labsB.has(lab));
  }

  function joinList(v, sep) {
    return asList(v).join(sep || " · ");
  }

  function getNodeColor(d) {
    if (state.colorBy === "species") {
      return SPECIES_COLORS[speciesOf(d)[0]] || "#f0c9a8";
    }
    if (state.colorBy === "task") {
      // Color only by task tags (ignore closed-loop / chronic / benchmark / …)
      for (const t of TASK_ORDER) {
        if (state.tags.has(t) && d.tags.includes(t)) return TAG_COLORS[t] || "#f0c9a8";
      }
      const primary = TASK_ORDER.find((t) => d.tags.includes(t)) || d.tags[0];
      return TAG_COLORS[primary] || "#f0c9a8";
    }
    return METHOD_COLORS[methodsOf(d)[0]] || "#f0c9a8";
  }

  function getNodeLabel(d) {
    if (state.labelMode === "species") return joinList(d.species);
    if (state.labelMode === "tags") return (d.tags || []).slice(0, 2).join(" · ");
    return d.name;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function datasetLabel(url) {
    if (!url) return "Dataset";
    const u = String(url).toLowerCase();
    if (u.includes("openneuro.org") || u.includes("openneuro.")) return "OpenNeuro";
    if (u.includes("dryad")) return "Dryad";
    if (u.includes("dandiarchive.org") || u.includes("dandi.")) return "DANDI";
    if (u.includes("zenodo.org")) return "Zenodo";
    if (u.includes("crcns.org")) return "CRCNS";
    if (u.includes("dabi.loni") || u.includes("/dabi")) return "DABI";
    if (u.includes("nemar.org")) return "NEMAR";
    if (u.includes("github.com") || u.includes("github.io")) return "GitHub";
    if (u.includes("figshare")) return "Figshare";
    if (u.includes("osf.io")) return "OSF";
    if (u.includes("bnci-horizon") || u.includes("bbci.de")) return "BNCI";
    if (u.includes("ieeg.org")) return "iEEG.org";
    if (u.includes("brain-map.org")) return "Allen";
    if (u.includes("internationalbrainlab")) return "IBL";
    if (u.includes("ebrains.eu") || u.includes("kg.ebrains")) return "EBRAINS";
    if (u.includes("g-node.org") || u.includes("gin.g-node")) return "GIN";
    if (u.includes("data.caltech.edu")) return "Caltech DATA";
    if (u.includes("purl.stanford.edu")) return "Stanford";
    if (u.includes("doi.org/10.5061/dryad")) return "Dryad";
    if (u.includes("doi.org")) return "DOI";
    return "Dataset";
  }

  function matches(d) {
    if (state.method.size && !methodsOf(d).some((m) => state.method.has(m))) return false;
    if (state.species.size && !speciesOf(d).some((s) => state.species.has(s))) return false;
    if (state.lab.size && !labsOf(d).some((l) => state.lab.has(l))) return false;
    if (state.tags.size && ![...state.tags].every((t) => d.tags.includes(t))) return false;
    if (state.q) {
      const hay = [
        d.name, ...methodsOf(d), ...speciesOf(d), ...labsOf(d), d.sublab, d.authors, d.region, d.depth,
        d.insight, d.n, d.scale, d.task, d.paper, ...(d.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      const parts = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      if (!parts.every((p) => hay.includes(p))) return false;
    }
    return true;
  }

  function chip(label, group, value, active, help) {
    const helpAttr = help ? ` data-help="${esc(help)}"` : "";
    return `<button type="button" class="bci-chip${active ? " is-active" : ""}" data-group="${group}" data-value="${esc(value)}" aria-pressed="${active}"${helpAttr}>${esc(label)}</button>`;
  }

  function edgePath(a, b) {
    return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  }

  function buildBrainSVG() {
    // One path per edge class beats hundreds of <line> elements during transform updates
    const innerEdgeD = [];
    const outerEdgeD = [];
    for (let i = 0; i < BRAIN_MESH.edges.length; i++) {
      const e = BRAIN_MESH.edges[i];
      const seg = `M${e.x1} ${e.y1}L${e.x2} ${e.y2}`;
      if (e.outer) outerEdgeD.push(seg);
      else innerEdgeD.push(seg);
    }

    // Circles as path arcs — one paint for all mesh nodes
    const meshNodesD = BRAIN_MESH.pts
      .map((p) => {
        const r = p.r;
        return `M${(p.x - r).toFixed(1)} ${p.y.toFixed(1)}a${r} ${r} 0 1 0 ${(r * 2).toFixed(2)} 0a${r} ${r} 0 1 0 ${(-r * 2).toFixed(2)} 0`;
      })
      .join("");

    const edgesMarkup = LAB_EDGES.map(
      (e, idx) =>
        `<path class="bci-edge" data-edge-idx="${idx}" data-lab="${esc(e.lab)}" data-a="${esc(e.a.id)}" data-b="${esc(e.b.id)}" d="${edgePath(e.a, e.b)}" />`
    ).join("");

    const nodesMarkup = DATA.map((d) => {
      const color = METHOD_COLORS[methodsOf(d)[0]] || "#f0c9a8";
      const r = nodeRadius(d);
      const haloR = +(r + 2.4).toFixed(2);
      const shortName = d.name;
      const labelAnchor = d.x > 600 ? "end" : "start";
      const labelDx = d.x > 600 ? -(r + 4.5) : r + 4.5;
      const hitR = Math.max(haloR + 6, 14);
      return `
        <g class="bci-node" data-node-id="${esc(d.id)}" data-lab="${esc(labsOf(d).join("|"))}" transform="translate(${d.x}, ${d.y})">
          <circle class="bci-node-hit" r="${hitR}" />
          <circle class="bci-node-halo" r="${haloR}" stroke="${color}" />
          <circle class="bci-node-dot" r="${r}" fill="${color}" />
          <text class="bci-node-label" x="${labelDx}" y="3.5" text-anchor="${labelAnchor}">${esc(shortName)}</text>
        </g>
      `;
    }).join("");

    return `
      <svg class="bci-brain-svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}" role="img" aria-label="Connectivity graph of BCI datasets">
        <defs>
          <radialGradient id="subcorticalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(244, 114, 182, 0.16)" />
            <stop offset="100%" stop-color="rgba(244, 114, 182, 0)" />
          </radialGradient>
        </defs>

        <!-- World group: zoom/pan via one transform (fixed viewBox stays cheap) -->
        <g class="bci-world" data-bci-world>
          <!-- Greyed-out background neural graph forming the brain shape -->
          <g class="bci-mesh-layer" aria-hidden="true">
            <path class="bci-mesh-edge" d="${innerEdgeD.join("")}" />
            <path class="bci-mesh-edge is-outer" d="${outerEdgeD.join("")}" />
            <path class="bci-mesh-nodes" d="${meshNodesD}" fill-opacity="0.42" />
          </g>

          <!-- Subtle deep-subcortical glow for DBS orientation -->
          <ellipse cx="446" cy="318" rx="74" ry="42" fill="url(#subcorticalGlow)" pointer-events="none" />

          <!-- Sulcal landmarks: central sulcus (precentral gyrus sits just anterior) and Sylvian fissure -->
          <g class="bci-sulci" aria-hidden="true">
            <path class="brain-sulcus" d="M490 94 C478 126 488 146 470 160 S454 198 448 214 S424 262 414 292" />
            <path class="brain-sulcus" d="M286 308 C336 302 378 302 414 297 S500 282 562 254" />
          </g>

          <!-- Same-lab edges layer -->
          <g class="bci-edges-layer">${edgesMarkup}</g>

          <!-- Dataset nodes layer (sized by published paper count) -->
          <g class="bci-nodes-layer">${nodesMarkup}</g>

          <!-- Anatomical labels overlay -->
          <g class="bci-anatomy-layer" aria-hidden="true">
            <text class="brain-region-label" x="234" y="200">Frontal / DMFC</text>
            <text class="brain-region-label" x="404" y="102" text-anchor="end">Motor · hand knob</text>
            <text class="brain-region-label is-minor" x="404" y="203" text-anchor="end">55b</text>
            <text class="brain-region-label is-minor" x="396" y="236" text-anchor="end">6v · speech</text>
            <text class="brain-region-label" x="506" y="122">S1</text>
            <text class="brain-region-label" x="580" y="150">PPC</text>
            <text class="brain-region-label is-minor" x="534" y="262">SMG</text>
            <text class="brain-depth-label" x="456" y="208">Central sulcus</text>
            <text class="brain-region-label" x="658" y="246">Visual</text>
            <text class="brain-region-label" x="352" y="292" text-anchor="end">Broca / IFG</text>
            <text class="brain-depth-label" x="446" y="366" text-anchor="middle">Deep Subcortical (STN / Thalamus)</text>
            <text class="brain-region-label" x="366" y="432">Temporal / MTL</text>
            <text class="brain-region-label" x="580" y="476">Cerebellum</text>
          </g>
        </g>
      </svg>
    `;
  }

  function clampView(view) {
    const w = Math.min(VIEW_W, Math.max(VIEW_W / ZOOM_MAX, view.w));
    const h = w * (VIEW_H / VIEW_W);
    const x = Math.min(VIEW_W - w, Math.max(0, view.x));
    const y = Math.min(VIEW_H - h, Math.max(0, view.y));
    return { x, y, w, h };
  }

  const DEFAULT_VIEW = { x: 0, y: 0, w: VIEW_W, h: VIEW_H };
  let viewAnim = null;

  let zoomChromeEls = null;
  let svgEl = null;
  let worldEl = null;
  let mapInteracting = false;

  function invalidateViewEls() {
    svgEl = null;
    worldEl = null;
  }

  function ensureViewEls(root) {
    if (!svgEl) svgEl = root.querySelector(".bci-brain-svg");
    if (!worldEl) worldEl = root.querySelector("[data-bci-world]");
    return Boolean(svgEl && worldEl);
  }

  // Fixed viewBox + one world transform — avoids SVG re-layout of every child on zoom/pan
  function applyWorldTransform(root) {
    if (!ensureViewEls(root)) return;
    const v = state.view;
    const s = VIEW_W / v.w;
    worldEl.setAttribute(
      "transform",
      `translate(${(-v.x * s).toFixed(2)} ${(-v.y * s).toFixed(2)}) scale(${s.toFixed(4)})`
    );
  }

  function applyZoomChrome(root) {
    const scale = VIEW_W / state.view.w;
    if (!zoomChromeEls) {
      zoomChromeEls = {
        labels: Array.from(root.querySelectorAll("[data-zoom-label]")),
        resets: Array.from(root.querySelectorAll("[data-zoom-reset]")),
      };
    }
    const label = `${scale.toFixed(1)}×`;
    for (let i = 0; i < zoomChromeEls.labels.length; i++) {
      zoomChromeEls.labels[i].textContent = label;
    }
    const atMin = scale <= ZOOM_MIN + 0.01;
    for (let i = 0; i < zoomChromeEls.resets.length; i++) {
      zoomChromeEls.resets[i].disabled = atMin;
    }
  }

  function applyView(root, opts) {
    const syncSizes = !opts || opts.syncSizes !== false;
    const syncChrome = !opts || opts.syncChrome !== false;
    applyWorldTransform(root);
    if (syncChrome) applyZoomChrome(root);
    if (syncSizes && !mapInteracting) syncNodeSizes(root);
  }

  function cancelViewAnim() {
    if (viewAnim) {
      cancelAnimationFrame(viewAnim);
      viewAnim = null;
      // Animated zooms set this; clear so the next idle sync can counter-scale nodes
      mapInteracting = false;
    }
  }

  function animateViewTo(root, target, durationMs) {
    const to = clampView(target);
    const from = { ...state.view };
    const dur = durationMs == null ? 260 : durationMs;
    cancelViewAnim();
    if (dur <= 0) {
      state.view = to;
      mapInteracting = false;
      applyView(root);
      updateGraphStates(root, DATA.filter(matches));
      return;
    }
    mapInteracting = true;
    const stage = root.querySelector("[data-bci-graph-stage]");
    if (stage) stage.classList.add("is-interacting");
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3); // ease-out cubic
      state.view = {
        x: from.x + (to.x - from.x) * e,
        y: from.y + (to.y - from.y) * e,
        w: from.w + (to.w - from.w) * e,
        h: from.h + (to.h - from.h) * e,
      };
      applyView(root, { syncSizes: false, syncChrome: t >= 1 });
      if (t < 1) {
        viewAnim = requestAnimationFrame(tick);
      } else {
        state.view = to;
        viewAnim = null;
        mapInteracting = false;
        if (stage) stage.classList.remove("is-interacting");
        applyView(root);
        updateGraphStates(root, DATA.filter(matches));
      }
    };
    viewAnim = requestAnimationFrame(tick);
  }

  function resetView(root) {
    animateViewTo(root, DEFAULT_VIEW, 320);
  }

  function focusNodeView(root, node) {
    if (!node) return;
    // Zoom so the selected dataset sits near the middle of the map
    const w = VIEW_W / 2.4;
    const h = VIEW_H / 2.4;
    animateViewTo(
      root,
      {
        x: node.x - w / 2,
        y: node.y - h / 2,
        w,
        h,
      },
      320
    );
  }

  function zoomAt(root, factor, cx, cy, durationMs) {
    const v = state.view;
    const nextW = Math.min(VIEW_W, Math.max(VIEW_W / ZOOM_MAX, v.w / factor));
    const nextH = nextW * (VIEW_H / VIEW_W);
    const anchorX = cx == null ? v.x + v.w / 2 : cx;
    const anchorY = cy == null ? v.y + v.h / 2 : cy;
    const rx = (anchorX - v.x) / v.w;
    const ry = (anchorY - v.y) / v.h;
    const target = clampView({
      x: anchorX - rx * nextW,
      y: anchorY - ry * nextH,
      w: nextW,
      h: nextH,
    });
    // Wheel: apply immediately for fluid trackpad feel; buttons can animate
    if (durationMs === 0) {
      cancelViewAnim();
      state.view = target;
      // Chrome label updates are coalesced by the wheel handler
      applyView(root, { syncChrome: false });
      return;
    }
    animateViewTo(root, target, durationMs == null ? 200 : durationMs);
  }

  function clientToSvg(svg, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return { x: state.view.x + state.view.w / 2, y: state.view.y + state.view.h / 2 };
    }
    const v = state.view;
    const s = VIEW_W / v.w;
    const sx = ((clientX - rect.left) / rect.width) * VIEW_W;
    const sy = ((clientY - rect.top) / rect.height) * VIEW_H;
    return {
      x: sx / s + v.x,
      y: sy / s + v.y,
    };
  }

  function renderToolbar(root) {
    root.querySelector("[data-bci-methods]").innerHTML = METHODS.map((m) =>
      chip(m, "method", m, state.method.has(m))
    ).join("");
    root.querySelector("[data-bci-species]").innerHTML = SPECIES.map((s) =>
      chip(s, "species", s, state.species.has(s))
    ).join("");
    root.querySelector("[data-bci-labs]").innerHTML = LABS.map((l) => {
      const label = LAB_COUNTS[l] > 1 ? `${l} (${LAB_COUNTS[l]})` : l;
      return chip(label, "lab", l, state.lab.has(l));
    }).join("");
    root.querySelector("[data-bci-tasks]").innerHTML = TASK_ORDER.map((t) =>
      chip(t, "tags", t, state.tags.has(t), TAG_HELP[t])
    ).join("");
    const metaEl = root.querySelector("[data-bci-meta-tags]");
    if (metaEl) {
      metaEl.innerHTML = META_TAG_ORDER.map((t) =>
        chip(t, "tags", t, state.tags.has(t), TAG_HELP[t])
      ).join("");
    }
  }

  function renderLegend(root) {
    const legend = root.querySelector("[data-bci-legend]");
    if (!legend) return;
    let items = "";
    if (state.colorBy === "species") {
      items = SPECIES.map((s) => {
        const active = state.species.has(s);
        return `<button type="button" class="bci-legend-item${active ? " is-active" : ""}" data-group="species" data-value="${esc(s)}">
          <span class="bci-legend-dot" style="background:${SPECIES_COLORS[s]}"></span>
          <span>${esc(s)}</span>
        </button>`;
      }).join("");
    } else if (state.colorBy === "task") {
      items = TASK_ORDER.map((t) => {
        const active = state.tags.has(t);
        const helpAttr = TAG_HELP[t] ? ` data-help="${esc(TAG_HELP[t])}"` : "";
        return `<button type="button" class="bci-legend-item${active ? " is-active" : ""}" data-group="tags" data-value="${esc(t)}"${helpAttr}>
          <span class="bci-legend-dot" style="background:${TAG_COLORS[t]}"></span>
          <span>${esc(t)}</span>
        </button>`;
      }).join("");
    } else {
      items = METHODS.map((m) => {
        const active = state.method.has(m);
        return `<button type="button" class="bci-legend-item${active ? " is-active" : ""}" data-group="method" data-value="${esc(m)}">
          <span class="bci-legend-dot" style="background:${METHOD_COLORS[m]}"></span>
          <span>${esc(m)}</span>
        </button>`;
      }).join("");
    }
    legend.innerHTML = `${items}
      <span class="bci-legend-meta">
        <span class="bci-legend-size">
          <span class="bci-size-sm"></span><span class="bci-size-lg"></span>
          Size = ~papers
        </span>
        <span class="bci-legend-edge"><span class="bci-legend-line"></span>Same lab</span>
      </span>`;
  }

  function renderSidebarList(root, filtered) {
    root.querySelector("[data-bci-count]").textContent = `${filtered.length} / ${DATA.length}`;
    const list = root.querySelector("[data-bci-list]");
    if (!filtered.length) {
      list.innerHTML = `<p class="bci-empty">No datasets match these filters.</p>`;
      return;
    }

    const activeDataset = DATA.find((d) => d.id === state.selectedId);
    const activeLabs = activeDataset ? new Set(labsOf(activeDataset)) : null;

    // Pin the selected dataset to the top so a graph click makes it "pop up" in the list
    let ordered = filtered;
    if (state.selectedId) {
      const sel = filtered.find((d) => d.id === state.selectedId);
      if (sel) ordered = [sel, ...filtered.filter((d) => d.id !== state.selectedId)];
    }

    list.innerHTML = ordered
      .map((d) => {
        const isSelected = d.id === state.selectedId;
        const isLabMate = !isSelected && activeLabs && labsOf(d).some((l) => activeLabs.has(l));
        const methods = methodsOf(d);
        const species = speciesOf(d);
        const labs = labsOf(d);
        const modalityBadges = methods
          .map((m) => {
            const color = METHOD_COLORS[m] || "#f0c9a8";
            return `<span class="bci-modality" style="color:${color}">${esc(m)}</span>`;
          })
          .join("");
        const speciesBadges = species
          .map((s) => {
            const speciesColor = SPECIES_COLORS[s] || "#f0c9a8";
            return `<button type="button" class="bci-species-badge" style="color:${speciesColor}" data-group="species" data-value="${esc(s)}">${esc(s)}</button>`;
          })
          .join("");
        const labBadges = labs
          .map(
            (l) =>
              `<button type="button" class="bci-lab-badge" data-group="lab" data-value="${esc(l)}">${esc(l)}</button>`
          )
          .join("");
        const tagBadges = (d.tags || [])
          .map((t) => {
            const helpAttr = TAG_HELP[t] ? ` data-help="${esc(TAG_HELP[t])}"` : "";
            return `<button type="button" class="bci-tag" data-group="tags" data-value="${esc(t)}"${helpAttr}>${esc(t)}</button>`;
          })
          .join("");
        const site =
          d.sublab && !labs.includes(d.sublab) && d.sublab !== joinList(d.lab, " / ")
            ? d.sublab
            : "";
        const extraDataLinks = [d.fmriUrl, d.extraUrl, d.dataUrl]
          .filter((u) => u && u !== d.url)
          .map(
            (u) =>
              ` · <a class="bci-data-link" href="${esc(u)}" target="_blank" rel="noopener">${esc(datasetLabel(u))}</a>`
          )
          .join("");
        return `<article class="bci-card${isSelected ? " is-selected" : ""}${isLabMate ? " is-lab-mate" : ""}" data-card-id="${esc(d.id)}">
          <div class="bci-card-top">
            <a class="bci-card-title" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.name)}</a>
            <div class="bci-card-badges">${modalityBadges}</div>
          </div>
          <div class="bci-card-species-row">
            ${speciesBadges}
            <span class="bci-n">N = ${esc(d.n)}</span>
          </div>
          <div class="bci-card-lab-row">
            ${labBadges}
            ${site ? `<span class="bci-site-badge">${esc(site)}</span>` : ""}
          </div>
          <div class="bci-anatomy-row">
            <span class="bci-anatomy-pill">${esc(d.region)} · ${esc(d.depth)}</span>
            <span class="bci-papers-pill">~${esc(d.papers)} papers</span>
          </div>
          ${tagBadges ? `<div class="bci-card-tags">${tagBadges}</div>` : ""}
          <p class="bci-insight">${esc(d.insight)}</p>
          <p class="bci-scale"><strong>Scale:</strong> ${esc(d.scale)}</p>
          <p class="bci-task"><strong>Task:</strong> ${esc(d.task)}</p>
          <p class="bci-paper"><strong>Paper:</strong> <a href="${esc(d.paperUrl || d.url)}" target="_blank" rel="noopener">${esc(d.paper)}</a>${
            d.url
              ? ` · <a class="bci-data-link" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(datasetLabel(d.url))}</a>`
              : ""
          }${extraDataLinks}</p>
        </article>`;
      })
      .join("");
  }

  function updateGraphStates(root, filtered, opts) {
    const hoverOnly = Boolean(opts && opts.hoverOnly);
    const visibleIds = new Set(filtered.map((d) => d.id));
    const focusId = state.hoveredId || state.selectedId;
    const focusNode = focusId ? DATA.find((d) => d.id === focusId) : null;
    const focusLabs = focusNode ? new Set(labsOf(focusNode)) : null;

    root.querySelectorAll(".bci-node").forEach((el) => {
      const id = el.getAttribute("data-node-id");
      const d = DATA_BY_ID[id];
      const visible = visibleIds.has(id);
      const isSelected = id === state.selectedId;
      const isFocused = id === focusId;
      const isLabMate = Boolean(
        focusLabs && d && !isFocused && visible && labsOf(d).some((l) => focusLabs.has(l))
      );
      const isDim = Boolean(focusId && !isFocused && !isLabMate && visible);

      el.classList.toggle("is-filtered-out", !visible);
      el.classList.toggle("is-selected", isSelected || isFocused);
      el.classList.toggle("is-lab-mate", isLabMate);
      el.classList.toggle("is-dim", isDim);

      // Hover path only needs class toggles — rewriting attrs every mouse move causes flicker
      if (!hoverOnly && d) {
        const color = getNodeColor(d);
        const r = nodeRadius(d);
        const haloR = +(r + 2.4).toFixed(2);
        const dot = el.querySelector(".bci-node-dot");
        const halo = el.querySelector(".bci-node-halo");
        const label = el.querySelector(".bci-node-label");
        if (dot) {
          dot.setAttribute("r", r);
          dot.setAttribute("fill", color);
        }
        if (halo) {
          halo.setAttribute("r", haloR);
          halo.setAttribute("stroke", color);
        }
        if (label) {
          label.textContent = getNodeLabel(d);
          const labelDx = d.x > 600 ? -(r + 4.5) : r + 4.5;
          label.setAttribute("x", labelDx);
          label.setAttribute("text-anchor", d.x > 600 ? "end" : "start");
        }
      }
    });

    root.querySelectorAll(".bci-edge").forEach((el) => {
      const a = el.getAttribute("data-a");
      const b = el.getAttribute("data-b");
      const lab = el.getAttribute("data-lab");
      const bothVisible = visibleIds.has(a) && visibleIds.has(b);
      const isHighlighted = Boolean(bothVisible && focusLabs && focusLabs.has(lab));
      const isDim = !bothVisible || Boolean(focusLabs && !focusLabs.has(lab));

      el.classList.toggle("is-highlighted", isHighlighted);
      el.classList.toggle("is-dim", isDim);
    });

    const stage = root.querySelector(".bci-graph-stage");
    stage.classList.toggle("show-all-labels", state.labelMode !== "hover");
    stage.classList.toggle("has-node-focus", Boolean(focusId));

    root.querySelectorAll("[data-color-by]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-color-by") === state.colorBy);
    });
    root.querySelectorAll("[data-label-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-label-mode") === state.labelMode);
    });

    const tooltip = root.querySelector("[data-bci-tooltip]");
    if (focusNode && visibleIds.has(focusNode.id)) {
      const focusLabNames = labsOf(focusNode);
      const mateIds = new Set();
      DATA.forEach((d) => {
        if (d.id !== focusNode.id && sharesLab(d, focusNode)) mateIds.add(d.id);
      });
      const labJoined = joinList(focusLabNames);
      const labNote =
        mateIds.size > 0 ? `${labJoined} (${mateIds.size + 1} linked)` : labJoined;
      const labDisplay =
        focusNode.sublab && !focusLabNames.includes(focusNode.sublab)
          ? `${labNote} · ${focusNode.sublab}`
          : labNote;
      tooltip.innerHTML = `
        <div class="bci-tooltip-title">${esc(focusNode.name)}</div>
        <div class="bci-tooltip-meta">${esc(joinList(focusNode.method))} · ${esc(joinList(focusNode.species))} · ~${esc(focusNode.papers)} papers · ${esc(labDisplay)}</div>
        <div class="bci-tooltip-loc">${esc(focusNode.region)} — ${esc(focusNode.depth)}</div>
        <div class="bci-tooltip-detail"><strong>Scale:</strong> ${esc(focusNode.scale)}</div>
        <div class="bci-tooltip-detail"><strong>Task:</strong> ${esc(focusNode.task)}</div>
      `;
      tooltip.classList.add("is-visible");
      positionTooltip(root, focusNode, tooltip);
    } else {
      tooltip.classList.remove("is-visible");
      tooltip.style.left = "";
      tooltip.style.top = "";
      tooltip.style.right = "";
      tooltip.style.bottom = "";
      tooltip.classList.remove("is-left");
    }
  }

  function positionTooltip(root, node, tooltip) {
    const stage = root.querySelector(".bci-graph-stage");
    const svg = root.querySelector(".bci-brain-svg");
    if (!stage || !svg || !tooltip) return;

    const stageRect = stage.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;

    // World transform: screen = ((world - view) * s) mapped through fixed viewBox
    const v = state.view;
    const s = VIEW_W / v.w;
    const cssPerSvg = svgRect.width / VIEW_W;
    const nodeX = svgRect.left - stageRect.left + (node.x - v.x) * s * cssPerSvg;
    const nodeY = svgRect.top - stageRect.top + (node.y - v.y) * s * cssPerSvg;
    // Nodes scale with the world transform (grow when zoomed in)
    const r = Math.max(6, nodeRadius(node) * s * cssPerSvg);

    tooltip.style.left = "0px";
    tooltip.style.top = "0px";
    tooltip.style.right = "auto";
    tooltip.style.bottom = "auto";
    const tipRect = tooltip.getBoundingClientRect();
    const tipW = tipRect.width || 280;
    const tipH = tipRect.height || 120;
    const pad = 10;
    const gap = r + 14; // clear node + halo; never sit on top of the dot
    const maxLeft = Math.max(pad, stageRect.width - tipW - pad);
    const maxTop = Math.max(pad, stageRect.height - tipH - pad);

    const candidates = [
      { left: nodeX + gap, top: nodeY - tipH / 2, side: "right" },
      { left: nodeX - tipW - gap, top: nodeY - tipH / 2, side: "left" },
      { left: nodeX - tipW / 2, top: nodeY - tipH - gap, side: "top" },
      { left: nodeX - tipW / 2, top: nodeY + gap, side: "bottom" },
    ];

    function clampBox(left, top) {
      return {
        left: Math.min(maxLeft, Math.max(pad, left)),
        top: Math.min(maxTop, Math.max(pad, top)),
      };
    }

    function overlapsNode(left, top) {
      const nearestX = Math.min(Math.max(nodeX, left), left + tipW);
      const nearestY = Math.min(Math.max(nodeY, top), top + tipH);
      const dx = nearestX - nodeX;
      const dy = nearestY - nodeY;
      const clear = r + 6;
      return dx * dx + dy * dy < clear * clear;
    }

    function overflowAmt(left, top) {
      let o = 0;
      if (left < pad) o += pad - left;
      if (top < pad) o += pad - top;
      if (left + tipW > stageRect.width - pad) o += left + tipW - (stageRect.width - pad);
      if (top + tipH > stageRect.height - pad) o += top + tipH - (stageRect.height - pad);
      return o;
    }

    let best = null;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const rawScore = overflowAmt(c.left, c.top);
      const clamped = clampBox(c.left, c.top);
      const hit = overlapsNode(clamped.left, clamped.top);
      const score = rawScore + (hit ? 1000 : 0);
      if (!best || score < best.score) {
        best = { ...clamped, side: c.side, score, hit };
      }
      // Prefer the first side that fits fully without covering the node
      if (rawScore === 0 && !hit) {
        best = { ...clamped, side: c.side, score: 0, hit: false };
        break;
      }
    }

    let left = best.left;
    let top = best.top;

    // Last-resort nudge if clamping still covered the node
    if (overlapsNode(left, top)) {
      if (best.side === "right") left = Math.min(maxLeft, nodeX + gap);
      else if (best.side === "left") left = Math.max(pad, nodeX - tipW - gap);
      else if (best.side === "top") top = Math.max(pad, nodeY - tipH - gap);
      else top = Math.min(maxTop, nodeY + gap);

      // If horizontal sides still collide (narrow stage), park above/below
      if (overlapsNode(left, top)) {
        const above = nodeY - tipH - gap;
        const below = nodeY + gap;
        if (above >= pad) top = above;
        else if (below + tipH <= stageRect.height - pad) top = below;
        left = Math.min(maxLeft, Math.max(pad, nodeX - tipW / 2));
      }
      left = Math.min(maxLeft, Math.max(pad, left));
      top = Math.min(maxTop, Math.max(pad, top));
    }

    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
    tooltip.classList.toggle("is-left", best.side === "left");
  }

  function scrollToCard(root, id) {
    const list = root.querySelector("[data-bci-list]");
    const card = root.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
    if (!card || !list) return;

    // Selected card is pinned to top — jump the list to the top and flash it
    list.scrollTop = 0;
    card.classList.remove("is-scroll-flash");
    void card.offsetWidth;
    card.classList.add("is-scroll-flash");
    clearTimeout(scrollToCard._flashTimer);
    scrollToCard._flashTimer = setTimeout(() => {
      card.classList.remove("is-scroll-flash");
    }, 1200);
  }

  function revealCardInSidebar(root, id) {
    if (!window.matchMedia("(min-width: 721px)").matches) return;
    // Wait until the rebuilt list has laid out
    requestAnimationFrame(() => {
      requestAnimationFrame(() => scrollToCard(root, id));
    });
  }

  function toggle(group, value) {
    const set = state[group];
    if (!(set instanceof Set)) return;
    if (set.has(value)) set.delete(value);
    else set.add(value);
  }

  function clearAll(root) {
    state.q = "";
    state.method.clear();
    state.species.clear();
    state.lab.clear();
    state.tags.clear();
    state.selectedId = null;
    state.hoveredId = null;
    const input = root.querySelector("[data-bci-search]");
    if (input) input.value = "";
  }

  function sync(root) {
    const filtered = DATA.filter(matches);
    if (state.selectedId && !filtered.some((d) => d.id === state.selectedId)) {
      state.selectedId = null;
    }
    renderToolbar(root);
    renderLegend(root);
    renderSidebarList(root, filtered);
    updateGraphStates(root, filtered);
  }

  function init() {
    const root = document.getElementById("bci-catalog");
    if (!root) return;

    root.innerHTML = `
      <header class="bci-page-intro" aria-label="About this catalog">
        <div class="bci-page-intro-inner">
          <h1 class="post-title">iBCI Dataset Catalog</h1>
          <p class="bci-page-lede">Curated list of publicly accessible intracortical BCI neural datasets arranged on a connectivity graph. Filter by modality, species, tags, or lab. Lines link datasets that share a lab. Node size is a rough estimate of papers that used the dataset. Node positions are approximate and not anatomically precise.</p>
          <p class="bci-page-meta">
            Sources: DANDI, OpenNeuro, Dryad, EBRAINS, CRCNS, BNCI, IEEG.org, and lab portals.
            Scale / N / task text come from papers and archive READMEs—verify against the primary release.
          </p>
        </div>
      </header>
      <div class="bci-workspace">
        <aside class="bci-sidebar" aria-label="Dataset Sidebar">
          <div class="bci-controls">
            <div class="bci-search-row">
              <input type="search" data-bci-search placeholder="Search datasets, labs, tags…" aria-label="Search datasets" />
              <button type="button" class="bci-clear" data-bci-clear>Clear</button>
              <span class="bci-count" data-bci-count></span>
            </div>
            <div class="bci-filters-scroll">
              <div class="bci-filter-block">
                <div class="bci-filter-label">Modalities</div>
                <div class="bci-chips" data-bci-methods></div>
              </div>
              <div class="bci-filter-block">
                <div class="bci-filter-label">Species</div>
                <div class="bci-chips" data-bci-species></div>
              </div>
              <div class="bci-filter-block">
                <div class="bci-filter-label">Tasks</div>
                <div class="bci-chips" data-bci-tasks></div>
              </div>
              <div class="bci-filter-block">
                <div class="bci-filter-label">Tags</div>
                <div class="bci-chips" data-bci-meta-tags></div>
              </div>
              <div class="bci-filter-block">
                <div class="bci-filter-label">Lab</div>
                <div class="bci-chips" data-bci-labs></div>
              </div>
            </div>
          </div>
          <div class="bci-list" data-bci-list></div>
        </aside>

        <section class="bci-graph-panel" aria-label="Dataset connectivity graph">
          <div class="bci-graph-stage" data-bci-graph-stage>
            ${buildBrainSVG()}
            <div class="bci-tooltip" data-bci-tooltip></div>
          </div>
          <div class="bci-graph-legend-stack" data-bci-graph-overlay>
            <div class="bci-graph-actions" aria-label="Graph color controls">
              <div class="bci-seg-group">
                <span class="bci-seg-label">Color by</span>
                <div class="bci-seg" role="tablist" aria-label="Color graph nodes by">
                  <button type="button" class="bci-graph-btn" data-color-by="method">Modality</button>
                  <button type="button" class="bci-graph-btn" data-color-by="species">Species</button>
                  <button type="button" class="bci-graph-btn" data-color-by="task">Task</button>
                </div>
              </div>
            </div>
            <div class="bci-legend" data-bci-legend></div>
          </div>
        </section>
      </div>
      <footer class="bci-page-footer" aria-label="Catalog notes">
        <p class="bci-page-meta">
          <a class="bci-page-download" href="#" data-bci-download-json download="ibci-datasets.json">Download all as JSON</a>
        </p>
        <p class="bci-page-meta bci-page-updated">Last updated December 7, 2026.</p>
      </footer>
      <section class="bci-suggest-panel" data-bci-suggest-bar aria-label="Send feedback">
        <div class="bci-suggest-row" data-bci-suggest-intro>
          <div class="bci-suggest-copy">
            <strong>Spot a mistake or missing dataset?</strong>
            <span>This catalog is AI-assisted and may have errors or gaps. Send a correction or tip—or <a class="bci-page-email" href="mailto:ewinatkpun@gmail.com?subject=%5Bibci-catalog%5D%20">email me</a>.</span>
          </div>
          <div class="bci-suggest-actions">
            <button type="button" class="bci-suggest-toggle" data-bci-suggest-toggle aria-expanded="false" aria-label="Send feedback" title="Send feedback">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </div>
        </div>
        <form class="bci-suggest-form" data-bci-suggest-form hidden>
          <div class="bci-suggest-grid">
            <label>Subject
              <input type="text" name="name" required placeholder="e.g. wrong lab on AJILE12, or missing OpenNeuro ds00…" />
            </label>
            <label>URL / DOI (optional)
              <input type="url" name="url" placeholder="https://doi.org/… or DANDI / OpenNeuro link" />
            </label>
            <label>Your email (optional)
              <input type="email" name="email" placeholder="you@example.com" />
            </label>
            <label class="bci-suggest-notes">Notes
              <textarea name="notes" rows="2" placeholder="What’s wrong or missing? Include lab, method, task, paper, or fix details…"></textarea>
            </label>
          </div>
          <div class="bci-suggest-form-actions">
            <button type="submit" class="bci-suggest-submit">Submit</button>
            <span class="bci-suggest-status" data-bci-suggest-status></span>
          </div>
        </form>
        <div class="bci-suggest-thanks" data-bci-suggest-thanks hidden>
          <strong>Thank you for the feedback.</strong>
          <span>I’ll review it and update the catalog if needed.</span>
        </div>
      </section>
      <div class="bci-help-tip" data-bci-help-tip hidden></div>
    `;

    const helpTip = root.querySelector("[data-bci-help-tip]");
    let helpHideTimer = null;
    function hideHelpTip() {
      if (!helpTip) return;
      helpTip.hidden = true;
      helpTip.textContent = "";
    }
    function showHelpTip(el) {
      if (!helpTip || !el) return;
      const text = el.getAttribute("data-help");
      if (!text) return;
      if (helpHideTimer) {
        clearTimeout(helpHideTimer);
        helpHideTimer = null;
      }
      helpTip.textContent = text;
      helpTip.hidden = false;
      const rect = el.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const tipW = helpTip.offsetWidth;
      const tipH = helpTip.offsetHeight;
      let left = rect.left - rootRect.left + rect.width / 2 - tipW / 2;
      let top = rect.bottom - rootRect.top + 8;
      left = Math.max(8, Math.min(left, rootRect.width - tipW - 8));
      if (top + tipH > rootRect.height - 8) {
        top = rect.top - rootRect.top - tipH - 8;
      }
      helpTip.style.left = `${Math.round(left)}px`;
      helpTip.style.top = `${Math.round(top)}px`;
    }
    root.addEventListener("pointerover", (e) => {
      const el = e.target.closest("[data-help]");
      if (!el || !root.contains(el)) return;
      showHelpTip(el);
    });
    root.addEventListener("pointerout", (e) => {
      const el = e.target.closest("[data-help]");
      if (!el) return;
      const next = e.relatedTarget && e.relatedTarget.closest
        ? e.relatedTarget.closest("[data-help]")
        : null;
      if (next === el) return;
      helpHideTimer = setTimeout(hideHelpTip, 80);
    });
    root.addEventListener("focusin", (e) => {
      const el = e.target.closest("[data-help]");
      if (el) showHelpTip(el);
    });
    root.addEventListener("focusout", () => {
      helpHideTimer = setTimeout(hideHelpTip, 80);
    });

    const suggestForm = root.querySelector("[data-bci-suggest-form]");
    const downloadJson = root.querySelector("[data-bci-download-json]");
    if (downloadJson) {
      downloadJson.addEventListener("click", (e) => {
        e.preventDefault();
        const payload = {
          generatedAt: new Date().toISOString(),
          count: DATA.length,
          datasets: DATA,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ibci-datasets.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    const suggestToggle = root.querySelector("[data-bci-suggest-toggle]");
    const suggestStatus = root.querySelector("[data-bci-suggest-status]");
    const suggestThanks = root.querySelector("[data-bci-suggest-thanks]");
    const suggestIntro = root.querySelector("[data-bci-suggest-intro]");
    const SUGGEST_ENDPOINT = "https://formsubmit.co/ajax/ewinatkpun@gmail.com";

    if (suggestToggle && suggestForm) {
      suggestToggle.addEventListener("click", () => {
        const open = suggestForm.hasAttribute("hidden");
        if (open) suggestForm.removeAttribute("hidden");
        else suggestForm.setAttribute("hidden", "");
        suggestToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    function suggestPayload(form) {
      const fd = new FormData(form);
      return {
        name: String(fd.get("name") || "").trim(),
        url: String(fd.get("url") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
      };
    }

    function showSuggestThanks() {
      if (suggestForm) suggestForm.setAttribute("hidden", "");
      if (suggestIntro) suggestIntro.setAttribute("hidden", "");
      if (suggestThanks) suggestThanks.removeAttribute("hidden");
    }

    if (suggestForm) {
      suggestForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = suggestPayload(suggestForm);
        if (!payload.name) {
          if (suggestStatus) suggestStatus.textContent = "Add a short subject (and notes help).";
          return;
        }
        const submitBtn = suggestForm.querySelector(".bci-suggest-submit");
        if (submitBtn) submitBtn.disabled = true;
        if (suggestStatus) suggestStatus.textContent = "Sending…";
        try {
          const res = await fetch(SUGGEST_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              _subject: `[ibci-catalog] ${payload.name}`,
              name: payload.name,
              url: payload.url,
              email: payload.email || "not provided",
              notes: payload.notes || "none",
              _template: "table",
            }),
          });
          // FormSubmit answers 200 with success:"false" when the form isn't activated
          const body = await res.json().catch(() => ({}));
          if (!res.ok || String(body.success) !== "true") {
            throw new Error(body.message || `submit failed (${res.status})`);
          }
          showSuggestThanks();
        } catch (err) {
          if (suggestStatus) {
            suggestStatus.innerHTML =
              'Couldn’t send right now—please <a class="bci-page-email" href="mailto:ewinatkpun@gmail.com?subject=%5Bibci-catalog%5D%20">email me</a> instead.';
          }
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    root.addEventListener("input", (e) => {
      const t = e.target;
      if (t && t.matches("[data-bci-search]")) {
        state.q = t.value.trim();
        sync(root);
      }
    });

    const pan = { active: false, suppressClick: false, lastX: 0, lastY: 0, pointerId: null };
    const activePointers = new Map(); // pointerId -> { x, y }
    const pinch = { active: false, lastDist: 0, lastMidX: 0, lastMidY: 0 };

    function clearSelectionAndReset() {
      state.selectedId = null;
      state.hoveredId = null;
      const filtered = DATA.filter(matches);
      renderSidebarList(root, filtered);
      updateGraphStates(root, filtered);
      resetView(root);
    }

    // Hover highlight: debounce leave + skip gaps between overlapping nodes (BrainGate cluster)
    let hoverClearTimer = 0;
    let hoverRaf = 0;
    let hoverPendingId = undefined; // undefined = no pending; null = clear
    function flushHover() {
      hoverRaf = 0;
      if (hoverPendingId === undefined) return;
      const next = hoverPendingId;
      hoverPendingId = undefined;
      if (state.hoveredId === next) return;
      state.hoveredId = next;
      updateGraphStates(root, DATA.filter(matches), { hoverOnly: true });
    }
    function queueHover(id) {
      clearTimeout(hoverClearTimer);
      hoverPendingId = id;
      if (!hoverRaf) hoverRaf = requestAnimationFrame(flushHover);
    }

    root.addEventListener("mouseover", (e) => {
      const node = e.target.closest(".bci-node");
      if (!node) return;
      queueHover(node.getAttribute("data-node-id"));
    });

    root.addEventListener("mouseout", (e) => {
      const node = e.target.closest(".bci-node");
      if (!node || node.contains(e.relatedTarget)) return;
      const toNode =
        e.relatedTarget && e.relatedTarget.closest
          ? e.relatedTarget.closest(".bci-node")
          : null;
      if (toNode && root.contains(toNode)) {
        // Moving onto another node — let that mouseover win; don't flash clear
        return;
      }
      clearTimeout(hoverClearTimer);
      hoverClearTimer = setTimeout(() => queueHover(null), 90);
    });

    root.addEventListener("click", (e) => {
      if (pan.suppressClick) {
        pan.suppressClick = false;
        return;
      }

      if (e.target.closest("[data-zoom-in]")) {
        zoomAt(root, 1.25, null, null, 220);
        return;
      }
      if (e.target.closest("[data-zoom-out]")) {
        zoomAt(root, 1 / 1.25, null, null, 220);
        return;
      }
      if (e.target.closest("[data-zoom-reset]")) {
        resetView(root);
        return;
      }

      // Prefer the real target; if pointer-capture retargeted to the stage, hit-test
      let node = e.target.closest(".bci-node");
      if (!node && e.target.closest("[data-bci-graph-stage]")) {
        const hit = document.elementsFromPoint(e.clientX, e.clientY);
        for (let i = 0; i < hit.length; i++) {
          const n = hit[i].closest && hit[i].closest(".bci-node");
          if (n && root.contains(n)) {
            node = n;
            break;
          }
        }
      }
      if (node) {
        const id = node.getAttribute("data-node-id");
        const deselecting = state.selectedId === id;
        state.selectedId = deselecting ? null : id;
        state.hoveredId = null;
        const filtered = DATA.filter(matches);
        renderSidebarList(root, filtered);
        updateGraphStates(root, filtered);
        if (!deselecting) {
          // Desktop: pin card to top of sidebar. Keep current zoom (no auto reset/zoom).
          revealCardInSidebar(root, state.selectedId);
        }
        return;
      }

      const colorBtn = e.target.closest("[data-color-by]");
      if (colorBtn) {
        state.colorBy = colorBtn.getAttribute("data-color-by");
        renderLegend(root);
        updateGraphStates(root, DATA.filter(matches));
        return;
      }

      const labelBtn = e.target.closest("[data-label-mode]");
      if (labelBtn) {
        state.labelMode = labelBtn.getAttribute("data-label-mode");
        updateGraphStates(root, DATA.filter(matches));
        return;
      }

      if (e.target.closest("[data-bci-reset]")) {
        clearSelectionAndReset();
        return;
      }

      if (e.target.closest("[data-bci-clear]")) {
        clearAll(root);
        sync(root);
        resetView(root);
        return;
      }

      const filterBtn = e.target.closest("[data-group][data-value]");
      if (filterBtn) {
        toggle(filterBtn.getAttribute("data-group"), filterBtn.getAttribute("data-value"));
        sync(root);
        return;
      }

      const card = e.target.closest("[data-card-id]");
      if (card && !e.target.closest("a")) {
        const id = card.getAttribute("data-card-id");
        const deselecting = state.selectedId === id;
        state.selectedId = deselecting ? null : id;
        state.hoveredId = null;
        const filtered = DATA.filter(matches);
        renderSidebarList(root, filtered);
        updateGraphStates(root, filtered);
        // Sidebar card click can still frame the node; keep zoom if deselecting
        if (!deselecting) focusNodeView(root, DATA_BY_ID[id]);
        return;
      }

      // Click empty map background only → clear selection (keep zoom as-is)
      if (
        e.target.closest("[data-bci-graph-stage]") &&
        !e.target.closest("[data-bci-graph-overlay]") &&
        !e.target.closest(".bci-node")
      ) {
        state.selectedId = null;
        state.hoveredId = null;
        const filtered = DATA.filter(matches);
        renderSidebarList(root, filtered);
        updateGraphStates(root, filtered);
        // Do not reset zoom — user asked to keep the current view
      }
    });

    // Map zoom / pan — one world transform write per frame (+ pinch on touch)
    const stage = root.querySelector("[data-bci-graph-stage]");
    let wheelRaf = 0;
    let wheelPending = null;
    let panRaf = 0;
    let panDx = 0;
    let panDy = 0;
    let pinchRaf = 0;
    let pinchPending = null; // { factor, x, y, dx, dy }
    let chromeRaf = 0;
    let interactTimer = 0;

    function setMapInteracting(on) {
      if (!stage) return;
      if (on) {
        mapInteracting = true;
        stage.classList.add("is-interacting");
        clearTimeout(interactTimer);
        interactTimer = setTimeout(() => {
          mapInteracting = false;
          stage.classList.remove("is-interacting");
          applyZoomChrome(root);
          syncNodeSizes(root);
        }, 120);
      }
    }

    function scheduleChrome() {
      if (chromeRaf) return;
      chromeRaf = requestAnimationFrame(() => {
        chromeRaf = 0;
        applyZoomChrome(root);
      });
    }

    function flushWheelZoom() {
      wheelRaf = 0;
      const pending = wheelPending;
      wheelPending = null;
      if (!pending) return;
      zoomAt(root, pending.factor, pending.x, pending.y, 0);
      scheduleChrome();
    }

    function flushPan() {
      panRaf = 0;
      if (!ensureViewEls(root) || (!panDx && !panDy)) {
        panDx = 0;
        panDy = 0;
        return;
      }
      const svgRect = svgEl.getBoundingClientRect();
      if (!svgRect.width || !svgRect.height) {
        panDx = 0;
        panDy = 0;
        return;
      }
      state.view = clampView({
        x: state.view.x - (panDx * state.view.w) / svgRect.width,
        y: state.view.y - (panDy * state.view.h) / svgRect.height,
        w: state.view.w,
        h: state.view.h,
      });
      panDx = 0;
      panDy = 0;
      applyView(root, { syncSizes: false, syncChrome: false });
    }

    function flushPinch() {
      pinchRaf = 0;
      const pending = pinchPending;
      pinchPending = null;
      if (!pending || !ensureViewEls(root)) return;
      if (pending.factor && pending.factor !== 1) {
        zoomAt(root, pending.factor, pending.x, pending.y, 0);
      }
      if (pending.dx || pending.dy) {
        const svgRect = svgEl.getBoundingClientRect();
        if (svgRect.width && svgRect.height) {
          state.view = clampView({
            x: state.view.x - (pending.dx * state.view.w) / svgRect.width,
            y: state.view.y - (pending.dy * state.view.h) / svgRect.height,
            w: state.view.w,
            h: state.view.h,
          });
          applyView(root, { syncSizes: false, syncChrome: false });
        }
      }
      scheduleChrome();
    }

    function pinchGeometry() {
      if (activePointers.size < 2) return null;
      const pts = Array.from(activePointers.values());
      const a = pts[0];
      const b = pts[1];
      return {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2,
      };
    }

    function beginPinch() {
      const g = pinchGeometry();
      if (!g || g.dist < 8) return;
      cancelViewAnim();
      pan.active = false;
      pan.pointerId = null;
      panDx = 0;
      panDy = 0;
      stage.classList.remove("is-panning");
      pinch.active = true;
      pinch.lastDist = g.dist;
      pinch.lastMidX = g.midX;
      pinch.lastMidY = g.midY;
      pan.suppressClick = true;
      setMapInteracting(true);
    }

    function endPinch() {
      pinch.active = false;
      pinch.lastDist = 0;
      if (pinchRaf) {
        cancelAnimationFrame(pinchRaf);
        flushPinch();
      }
    }

    function stopOneFingerPan() {
      if (!pan.active) return;
      if (panRaf) {
        cancelAnimationFrame(panRaf);
        flushPan();
      }
      pan.active = false;
      pan.pointerId = null;
      stage.classList.remove("is-panning");
    }

    if (stage) {
      stage.addEventListener(
        "wheel",
        (e) => {
          if (e.target.closest("[data-bci-graph-overlay]")) return;
          e.preventDefault();
          if (!ensureViewEls(root)) return;
          const pt = clientToSvg(svgEl, e.clientX, e.clientY);
          // Trackpad-friendly continuous zoom
          const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 40 : 1;
          const dy = e.deltaY * unit;
          const factor = Math.exp(-dy * 0.0028);
          if (wheelPending) {
            wheelPending.factor *= factor;
            wheelPending.x = pt.x;
            wheelPending.y = pt.y;
          } else {
            wheelPending = { factor, x: pt.x, y: pt.y };
          }
          setMapInteracting(true);
          if (!wheelRaf) wheelRaf = requestAnimationFrame(flushWheelZoom);
        },
        { passive: false }
      );

      // Block Safari page-pinch on the map so our handler owns the gesture
      ["gesturestart", "gesturechange", "gestureend"].forEach((type) => {
        stage.addEventListener(type, (e) => e.preventDefault(), { passive: false });
      });

      stage.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target.closest("[data-bci-graph-overlay]")) return;

        const onNode =
          e.target.closest(".bci-node") || e.target.closest(".bci-tooltip");

        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size >= 2) {
          // Pinch needs capture; node taps must NOT capture or click retargets to stage
          try {
            stage.setPointerCapture(e.pointerId);
          } catch (_) {}
          beginPinch();
          return;
        }

        // One finger on a node → let the real click hit the node (sidebar select)
        if (onNode) {
          return;
        }

        try {
          stage.setPointerCapture(e.pointerId);
        } catch (_) {}

        cancelViewAnim();
        pan.active = true;
        pan.suppressClick = false;
        pan.lastX = e.clientX;
        pan.lastY = e.clientY;
        pan.pointerId = e.pointerId;
        panDx = 0;
        panDy = 0;
        stage.classList.add("is-panning");
        setMapInteracting(true);
      });

      stage.addEventListener("pointermove", (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size >= 2) {
          if (!pinch.active) beginPinch();
          const g = pinchGeometry();
          if (!g || !pinch.active || pinch.lastDist < 8) return;
          if (!ensureViewEls(root)) return;

          const factor = g.dist / pinch.lastDist;
          const pt = clientToSvg(svgEl, pinch.lastMidX, pinch.lastMidY);
          const dx = g.midX - pinch.lastMidX;
          const dy = g.midY - pinch.lastMidY;
          pinch.lastDist = g.dist;
          pinch.lastMidX = g.midX;
          pinch.lastMidY = g.midY;
          pan.suppressClick = true;

          if (pinchPending) {
            pinchPending.factor *= factor;
            pinchPending.x = pt.x;
            pinchPending.y = pt.y;
            pinchPending.dx += dx;
            pinchPending.dy += dy;
          } else {
            pinchPending = { factor, x: pt.x, y: pt.y, dx, dy };
          }
          setMapInteracting(true);
          if (!pinchRaf) pinchRaf = requestAnimationFrame(flushPinch);
          return;
        }

        if (!pan.active || e.pointerId !== pan.pointerId) return;
        const dx = e.clientX - pan.lastX;
        const dy = e.clientY - pan.lastY;
        if (!pan.suppressClick && Math.hypot(dx, dy) < 4) return;
        pan.suppressClick = true;
        pan.lastX = e.clientX;
        pan.lastY = e.clientY;
        panDx += dx;
        panDy += dy;
        setMapInteracting(true);
        if (!panRaf) panRaf = requestAnimationFrame(flushPan);
      });

      const endPointer = (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.delete(e.pointerId);
        try {
          stage.releasePointerCapture(e.pointerId);
        } catch (_) {}

        if (activePointers.size < 2 && pinch.active) {
          endPinch();
        }

        if (e.pointerId === pan.pointerId) {
          stopOneFingerPan();
        }

        // Resume one-finger pan with the remaining finger (after pinch)
        if (activePointers.size === 1 && !pinch.active) {
          const [remainId, remain] = activePointers.entries().next().value;
          pan.active = true;
          pan.pointerId = remainId;
          pan.lastX = remain.x;
          pan.lastY = remain.y;
          panDx = 0;
          panDy = 0;
          stage.classList.add("is-panning");
          setMapInteracting(true);
        }

        if (activePointers.size === 0) {
          stopOneFingerPan();
          endPinch();
          setMapInteracting(true);
        }
      };
      stage.addEventListener("pointerup", endPointer);
      stage.addEventListener("pointercancel", endPointer);
    }

    sync(root);
    invalidateNodeScaleCache();
    invalidateViewEls();
    zoomChromeEls = null;
    applyView(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
