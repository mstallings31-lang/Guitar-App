# Guitar Practice Lab 0.8.0 preview

[Open the preview](https://mstallings31-lang.github.io/Guitar-App/preview-080/?v=080) · [Stable](https://mstallings31-lang.github.io/Guitar-App/)

## Release notes and recovery

Base f8fb54b1f4c21d712caa48f81df00f5e86b5f0b0. The four root app files on lab-080 deploy under preview-080/ on main. Keep that scope for the worker. Stable index.html is byte-identical to the baseline. To roll back, open the stable URL. Retire the preview by unregistering its scoped worker and reverting only the four additive preview commits. Never clear site data to roll back.

Preview reads through to existing guitarLab keys on this browser until each record is edited. Writes use preview080. keys. There is no sync or merge. Export from Settings before changing browsers. Restore replaces matching preview records after confirmation. Keep JSON private. Fingerprints are derived spectral features. No raw mic audio upload is required.

## Changes

- Strict triad coverage for personal matches, majority vote, target checks for sample replacement, and exclusion of unclear strums from timing credit.
- Follow Me and Play Along under Learn Songs. Attack time is recorded separately from delayed recognition. A 25 ms energy comparison helps reject string beating. A 145–270 ms voting window reduces transient misreads. Gain, speaker bleed and physical latency remain device dependent.
- Four diagrams, count-in, loop range, subdivision cues, dropout click, per-guitar history, weak pair practice, offset and spread over correct downbeats. Follow Me ignores tempo. Play Along scores one attack within ±220 ms per bar. The ±85 ms coaching threshold applies to classified changes. Patterns show intended directions only.
- Five guitar presets, local backup, 25-minute phase cues, offline shell, interactive scale map, pitch highlighting, CAGED positions and note quiz. Alternate tuning changes the map only.

## Checks and release gates

Run node tests/interface.cjs. All 13 checks passed, including legacy preferences and 24 diagram pitch-class checks. The custom-profile test now looks up the added instrument by name.

For browser QA use an isolated Linux test container with Python, numpy, Playwright, Chromium and ffmpeg. Set CHROME to the browser executable. Run from repo root. The fixture scripts use scratch paths in /tmp. Run tests/audio/verify.py for deterministic 44.1 and 48 kHz spectra. Target at least 67/70 at each rate with zero false identifications. Observed 70/70 each, zero false labels across 136 negative frames. This exercises generic classification only.

Download the MusyngKite acoustic_guitar_steel-mp3.js soundfont from https://gleitz.github.io/midi-js-soundfonts/MusyngKite/acoustic_guitar_steel-mp3.js as /tmp/guitar. Run tests/audio/samples.py to construct local simulated strums, then browser.py and reject.py. For smoke.py copy the four app files to preview-080/ first. Three consecutive final simulated microphone runs followed seven successive open chords. C then sustained G against G G advanced once. Mock denial, disconnect, three viewport sizes, restore and local offline reload passed. One simulated D downbeat at 96 BPM measured +9 ms. This is not a hardware latency estimate.

## Next milestones

1. Collect labeled, consented acoustic and electric trials, including repeats, near misses, clipping, noise and playback bleed. Before promotion target ≥90% correct on at least 10 fresh takes per supported chord per instrument and ≤2% false accepts on at least 100 negative attempts. Compare against existing personalized fingerprints on held-out sessions. No device accuracy claim yet.
2. Measure onset error against recorded reference pulses, aiming for median absolute error under 30 ms after calibration. Validate phone battery, interruption recovery, wake lock, install and offline upgrades. Evaluate speaker cancellation before enabling speaker-based scoring.
3. Expand the seven-chord vocabulary, add reliable per-subdivision evaluation, section bookmarks, adaptive weekly plans, scale mastery and transition speed. Verify YouTube playback with permitted videos and keep its timeline distinct from scored exercises. Verify migration on a backup before promoting. Keep unsupported techniques unscored.
