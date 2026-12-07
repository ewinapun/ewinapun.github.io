---
layout: page
title: iBCI Dataset Catalog
description: Interactive anatomical map of public BCI datasets
redirect: /datasets/
published: true
---

A growing curated index of **public BCI (and BCI-adjacent) neural datasets** (90+ entries so far—not exhaustive). Filter by **modality** (Utah Array, Neuropixels, ECoG, sEEG, DBS, fMRI, MEA), **species**, **lab**, or task tags.

Primary archives: **DANDI**, **OpenNeuro**, **Dryad**, plus NEMAR, CaltechDATA, CRCNS, Zenodo, BNCI, MOABB, IEEG.org, and lab portals. Different labs optimize for different questions—even on similar hardware—so each card notes the lab and a short insight (e.g., BrainGate longevity/cursor vs Chang HD-ECoG speech vs Chestek finger BMI). Click a lab name to filter.

Numbers come from papers and archive READMEs — a map, not a substitute for primary sources. Use the **Suggest a dataset** bar on the live page (email or tracked GitHub issue) to tip missing releases.

<div id="bci-catalog" class="bci-catalog"></div>

<script src="{{ '/assets/js/bci-catalog.js' | relative_url }}"></script>

<details>
  <summary>How to read an entry</summary>

  * **Lab / insight** — Who collected it and what question or task design that lab’s release is built around.
  * **Scale** — Sessions and/or hours of usable task/neural time when reported; otherwise trial counts or day spans.
  * **Task** — Behavioral paradigm and open- vs closed-loop when known.
  * **Paper** — Primary paper when clear; otherwise the archival landing page.
</details>

<details>
  <summary>Roadmap</summary>

  Planned expansions: flexible thin-film / µECoG arrays, more NHP Neuropixels motor sets, and additional adaptive-DBS releases as they become fully public. Want something added? Ping me.
</details>

*Keywords: BCI, iBCI, Utah Array, Neuropixels, ECoG, sEEG, DBS, fMRI, MEA, open datasets, filters*
