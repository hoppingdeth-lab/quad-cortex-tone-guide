---
title: "Keep It Close"
artist: "Bones Owens"
album: "Bones Owens (2021)"
date: "2026-12-02"
description: "A loud, mid-forward Hiwatt-style rock tone for the riff-driven wall of guitar in Keep It Close, built from a boosted DR103-style amp and a Hiwatt 4x12."
tuning: "Standard (E-A-D-G-B-E)"
guitar: "Semi-hollow or solid-body guitar with a bridge humbucker. A Gibson ES-355-style guitar is the documented reference for Owens' wider rig."
playing_style: "Open-string riffing, ringing chords, firm pick attack and dynamic control from the guitar volume"
tone_type: "Overdrive"
draft: false

chain:
  - name: "SIMPLE GATE"
    type: "gate"
    description: "Quietens noise before the boost and amp without cutting the decay of ringing chords."

  - name: "MYTH DRIVE"
    type: "overdrive"
    description: "Klon-style boost that pushes the Hiwatt-style amp, adding midrange focus and level."

  - name: "Watt D103 Normal"
    type: "amp"
    description: "Hiwatt DR103-style amp: clear, tight and high in headroom, driven by the boost."

  - name: "412 Watt S4123"
    type: "cab"
    description: "Hiwatt-style 4x12 cabinet for a focused, powerful midrange and tight low end."

  - name: "TAPE DELAY"
    type: "delay"
    description: "Short, low-mix delay for the final Scene only, to add depth without blurring the riff."

  - name: "ROOM"
    type: "reverb"
    description: "Small room ambience to keep the guitar close and live-sounding rather than washed out."

sound: >-
  The guitar should sound loud, direct and mid-forward, with a clear, firm pick attack and a tight low end. A Hiwatt-style amp stays articulate when pushed, so chords should keep their definition even when the riff is heavily driven. The tone is thick rather than
  scooped or fuzzy.
  The riff should feel like a wall of guitar without losing the individual notes. The upper midrange carries the aggression, while a small amount of room keeps the sound live and physical rather than polished or atmospheric.
  Rolling the guitar volume back should clean the sound up while keeping the character. In the push Scene, extra boost and level should make the guitar feel bigger, not simply noisier.

beginner_route: |-
  Start with Watt D103 Normal and the 412 Watt S4123 cabinet. Add Myth Drive before the amp and use it to push the Hiwatt-style amp into a firm, driven rock crunch. Use the bridge pickup and set the guitar volume near maximum.

  Add a little Room reverb at the end of the chain. Keep Tape Delay bypassed until you want extra depth in the final Scene.

  If the riff sounds thin, raise the amp Middle or the Myth Drive level. If it sounds harsh, lower Treble or Presence. If it sounds muddy, lower Bass or the Myth Drive gain.

veteran_notes: |-
  Premier Guitar documents Bones Owens using a 1990s Audio Brothers Hiwatt Custom 100 DR103, mostly for a bass-heavy tone in his duo setup, alongside an Echopark Vibramatic. His board includes a Klon, a Spaceman Saturn V booster and Pete Cornish pedals. The DR103 in that rig is paired with an early-1970s Marshall 2034 cabinet with two 15-inch speakers.

  Cant's find a clear source to what amp, cabinet or pedals used on the Keep It Close recording. This recipe is therefore an informed, ear-led Hiwatt interpretation of his wider rig, not a reconstruction of the studio chain.

  Watt D103 Normal is used instead of Bright because the Hiwatt already cuts well and a semi-hollow humbucker guitar can sound harsh through the Bright voicing. Try Watt D103 Bright if the riff needs more bite.
 
  412 Watt S4123 is based on a Hiwatt 4x12 cabinet. It is a substitute for his documented Marshall-cab setup, not a model of it. For a Marshall-style alternative, try 412 Brit 60B GB ’71.

before_you_build: |-
  This is an original, ear-led Quad Cortex recipe. It is not a supplied preset, a Neural Capture or a claim to reproduce the exact studio signal chain. 
  Use standard EADGBE tuning unless the passage you are playing needs a different tuning. Published chord charts for the song disagree, so check them against the recording. 
  Use the bridge humbucker as the main pickup. Set the guitar volume near maximum for the full tone and roll it back slightly to clean up the attack.
  This preset uses one serial signal path. No parallel routing is required. Use Scenes to change drive, ambience and delay.

build_intro: |-
  These values are practical starting points, not verified recording-session settings. Control names and ranges can differ between Quad Cortex devices and firmware versions, so adjust by ear. The priority is a firm, defined Hiwatt-style riff tone with a small room ambience and clear dynamics
  between Scenes.

build_steps:
  - title: "Prepare the guitar"
    description: >-
      Use standard EADGBE tuning and the bridge humbucker. Set the guitar volume near maximum for the main sound. Check that the input level
      is healthy without clipping.

  - title: "Set the noise gate"
    description: >-
      Place Simple Gate first in the chain. Start with a low threshold and raise it only until pauses between riffs are quiet. Reduce it if ringing chords are cut short.

  - title: "Set up the Hiwatt-style amp"
    description: >-
      Choose Watt D103 Normal. Start with Volume or Gain around 5/10, Bass 4/10, Middle 6/10, Treble 5.5/10 and Presence 4.5/10 where these
      controls are available. The amp should stay tight and clear, with the driven crunch coming largely from the boost. Raise the Middle before adding gain if the riff sounds thin.

  - title: "Add the cabinet"
    description: >-
      Follow the amp with 412 Watt S4123. Start with a dynamic microphone slightly off-centre on the cone. If the cabinet block has filters, try a high-pass near 80 Hz and a low-pass near 7 kHz. Move the microphone further off-axis if the tone sounds too sharp.

  - title: "Add the Klon-style boost"
    description: >-
      Place Myth Drive between Simple Gate and the amp. Start with Gain around 4/10, Level around 6.5/10 and Tone around 5.5/10 where these controls are available. The boost should push the amp into sustained crunch and add midrange focus. If the riff becomes fuzzy, lower the Gain. If it is too quiet, raise the Level.

  - title: "Add the room ambience"
    description: >-
      Place Room after the cabinet and delay. Use a small space, a short decay and a low mix of around 10 to 15 percent where available. The guitar should sound live and close, not distant.

  - title: "Add the optional delay"
    description: >-
      Place Tape Delay after the cabinet and before Room. Start with a delay time around 280 ms, Feedback around 20 percent and Mix around
      12 percent. Keep it bypassed in the first two Scenes. This is an ear-led addition, not a documented part of the original sound.

  - title: "Programme and balance the Scenes"
    description: >-
      Scene A is the main riff with Myth Drive on and Tape Delay off. Scene B reduces the Myth Drive gain and level for a pulled-back section. Scene C increases the Myth Drive level slightly and turns Tape Delay on. Match perceived loudness across Scenes with output or level controls.

scenes:
  - id: "A"
    name: "Main Riff"
    description: >-
      The full Hiwatt-style riff sound. Myth Drive is on, Watt D103 Normal is driven into 412 Watt S4123, Tape Delay is off and Room is low. The guitar should be loud, tight and mid-forward.

  - id: "B"
    name: "Pulled Back"
    description: >-
      A leaner version for quieter passages. Reduce Myth Drive Gain and Level slightly, keeping the same cabinet and Room. The attack should soften while the character stays recognisable. Rolling back the guitar volume also works well.

  - id: "C"
    name: "Push and Space"
    description: >-
      For big choruses or lead moments. Raise Myth Drive Level a little and turn Tape Delay on at a low mix. Room can increase slightly. The guitar should feel bigger and more sustained without smearing the attack.

troubleshooting:
  - problem: "Too thin or small"
    solution: >-
      Raise the amp Middle and the Myth Drive Level. Check you are on the bridge pickup with the guitar volume high. Try Watt D103 Bright only if the tone is dull rather than thin.

  - problem: "Too harsh or fizzy"
    solution: >-
      Lower Treble and Presence, reduce the Myth Drive Tone, or move the cabinet microphone further from the centre of the cone. Lower the cabinet low-pass filter if needed.

  - problem: "Too muddy"
    solution: >-
      Lower the amp Bass or the Myth Drive Gain, and raise the cabinet high-pass towards 90 Hz. The Hiwatt-style amp should stay tight.

  - problem: "Not enough gain"
    solution: >-
      Raise the Myth Drive Gain or Level before turning up the amp. The amp is clean-leaning, so the boost does much of the work.

  - problem: "Delay blurs the riff"
    solution: >-
      Bypass Tape Delay in Scenes A and B, or lower its Mix to around 8 percent and shorten the delay time.

  - problem: "Scenes jump in volume"
    solution: >-
      Compare Scenes at the same monitoring level and adjust Scene output levels. Check that the delay and reverb mixes are not adding apparent volume.
---