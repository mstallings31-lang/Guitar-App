# Guitar Practice Lab

## 0.7.0 — Music stand redesign

- Home, Practice, Learn Songs, Tuner and Progress navigation. Guitar settings keep room level, sensitivity, timing offset and the two trained takes per chord separate for each instrument. Existing samples remain under My guitar.
- Saved song favorites, recent drill shortcuts, a four-session weekly goal and practice suggestions derived from the latest timing score. History and favorites are shared across profiles on this browser. Older same-day entries without timestamps may have an approximate order.
- Bigger practice targets, compact controls during scored drills, separate tuner, four synchronized chord diagrams with suggested finger numbers and a full-screen song view. Set the loop before entering full screen. Where native full screen is unavailable the view fills the tab.
- Progress shows the latest ten drills per mode, oldest first. Select a bar for detail. Accuracy is mint and timing is gold. Song playback and scored exercises remain separate.
- Tested with Node using tests/interface.cjs, tests/behavior.cjs, tests/guide.cjs, tests/song-practice.cjs and STRICT=1 node tests/audio-cases.cjs. All 64 functional checks and 222 synthetic audio cases passed. Silence rejected. Local WebKit renders included 360, 390 and 412 px portrait widths, 844 and 892 px landscape widths and desktop widths of 1200–1280 px. The player frame was a layout fixture. Live playback, physical microphone accuracy, native full screen and real-phone readability remain device checks.

## 0.6.0 — YouTube chord follow-along

- Listen through the microphone while the song plays through speakers. Replay with headphones. The player supplies video time, including seeks and speed changes. Raw audio is not saved.
- Preview the current and next three different chords. A ball bounces across four beats and a countdown shows when to switch.
- Estimate major and minor triads and a steady tempo. Unclear beats show a question mark. Correct chords, tap tempo or adjust the first beat. Charts persist by video ID in this browser. A new successful listening pass replaces that video's chart.
- Scored drills remain separate. Dense mixes, speech, atypical meters, changes of tempo, speaker filtering and input latency can affect results. Four-beat guide and one chord per beat. No real device or live YouTube verification.
- Run node tests/guide.cjs for spectral and simulated playback checks alongside existing tests.

## 0.5.1 — December 21, 2026

- Added a collapsible Song Practice panel for YouTube songs, tutorials and backing tracks. Keyless search opens YouTube results; copy a Share link into the app to embed an eligible video.
- Optional in-app search uses the official YouTube Data API with a user-provided, web-origin-restricted key (not persisted). Handles quota/key failures with a normal YouTube search fallback.
- Official embedded player controls: play, pause, available playback speeds, manual start/end marks, repeat section, and stop repeat. If an uploader blocks embedding, open the original video.
- Save up to 100 song entries locally with title, reference video, practice tempo, chord changes and section start/end.
- Load user-entered 1–16-bar open chord changes into the existing chord trainer. Existing microphone recognition, calibration, history and practice-plan settings preserved. Custom chord changes persist.
- Headphones recommended; video playback is not automatically synchronized to microphone scoring and the app does not extract, transcribe or download YouTube audio. Video capabilities depend on the video's restrictions and the player's available speeds.
- Added `node tests/song-practice.cjs` (23 mocked player, search, parsing, loop, persistence and integration checks). Existing 15 behavior checks and 222 synthetic pitch/chord/rejection cases pass. Actual YouTube network playback and Android audio routing remain unverified in the executor.

## 0.5.0 — December 21, 2026

- Preserve existing single-note, chord, exercise, practice-history and calibration functionality and local storage keys.
- Added week view with four 25-minute practice plans oriented around rhythm, chord transitions, pentatonics, and syncopation. Timer completion counts separately from microphone scores.
- Added settings persistence for tempos, exercises, subdivision, click, timing correction, sensitivity, and the personal-model preference.
- Chord recognition now combines generic and learned estimates conservatively; conflicting models report unclear rather than guessing. Partial samples can support the generic model, and saved training can be disabled without deletion.
- Improved quiet-signal handling, onset timestamp estimate, chord voting between successive strums, and cancellation of scheduled metronome clicks.
- Added per-take recording cancellation; replacement keeps the other take and other chords.
- Chord score now includes missed and unclear strums in its denominator; legacy history displays recognized chord-match counts.
- Timing correction is accessible in both modes. Fifth-position target locations highlight only frets 5–8. Mobile controls, focus cues and score indicators improved.
- Tab visibility changes stop scored exercises to avoid counting missed beats while backgrounded.
- Added dependency-free Node regression tests.

## Test results

Run `STRICT=1 node tests/audio-cases.cjs` and `node tests/behavior.cjs`.

- Simulated 44.1 and 48 kHz harmonic input, multiple decay/level/noise characteristics: 100/100 single-note cases, 110/110 supported open-chord voicings, 12/12 single notes rejected as chords, silence rejected as pitch.
- 15 behavioral assertions (mock DOM, no microphone): partial training, disagreement handling, fallback, no overconfident guessing, redo controls and preservation/cancel, mode switching, onset assignment, rest counting, scoring, plan, preferences, fretboard.
- Baseline 0.4.4 passed all original clean-case tests (60 note and 66 chord cases). The larger synthetic suite is not a physical performance benchmark.
- Real microphone, acoustic/electric guitar, Bluetooth, Android Chrome, metronome leakage and layout remain unverified. Browser launch was unavailable in the local executor. Timing remains an estimate. Strum direction and exact string identity are not measured; open-chord recognition is limited to supported shapes. Saved calibration applies to one guitar/mic setup; disable personal model when switching.

## Prioritized next iterations

1. Collect consented, local physical-guitar test results: all seven chords, quiet strums, rapid changes, metronome interference, acoustic and amp input.
2. Build a broader, labeled real-guitar test set; evaluate false positives, ambiguity, latency, and chord changes before tuning confidence thresholds.
3. Move sample-level attack detection into an AudioWorklet and test measured input latency against a calibrated reference; support timing tolerance options and scheduled click isolation.
4. Add separate guitar/mic calibration profiles and optional backup/export to prevent loss of browser-only history.
5. Run interactive browser tests on phone and desktop, tune screen layout, and add exercise-specific progression and recommendations based on actual scores.
