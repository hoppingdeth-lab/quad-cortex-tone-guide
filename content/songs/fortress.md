---
title: "Fortress"
artist: "Alter Bridge"
album: "Fortress (2013)"
date: "2026-12-01"
description: "Mark Tremonti’s open-D5 guitar part, from clear picked figures and heavy rhythms to expressive, high-gain soloing."
tuning: "Open D5 down one semitone: C#-G#-C#-G#-C#-C#"
guitar: "PRS Tremonti-style guitar with humbuckers; begin on the bridge pickup. The exact recording guitar for this track is not confirmed."
playing_style: "Firm, precise picking; ringing open-string figures; tight, palm-muted heavy rhythms; melodic bends and articulate alternate-picked lead lines"
tone_type: "High Gain"
draft: false

chain:
  - name: "Bogna Uber Clean"
    type: "amp"
    description: "A clear, lower-gain amp option for the more open picked passage; a practical Scene alternative."

  - name: "Bogna Uber Lead"
    type: "amp"
    description: "Uberschall-based high-gain option for the heavy rhythm and lead Scenes."

  - name: "412 Bogna Uber V30 00s"
    type: "cab"
    description: "Bogner-style 4x12 with Vintage 30 speakers; a practical guess."

  - name: "Digital Delay"
    type: "delay"
    description: "Optional, restrained lead delay for note separation and sustain."

  - name: "Room"
    type: "reverb"
    description: "Optional short ambience for the clearer Scene and a subtle sense of depth."

sound: >-
  The open passage should have clear note attacks and enough space for the unusual tuning to ring. The heavy sections need a tight, controlled low end, full mids and saturated sustain without blurring the riff. The lead sound should remain articulate through bends and fast phrases. 

  Use the Scenes to move from the clearer texture to the heavy rhythm and then the lead sound. The original recording features two guitarists trading solos and layered parts; this preset focuses on Tremonti’s role and cannot reproduce those separate performances by itself.

beginner_route: |-
  Tune to open D5 down one semitone, then use Scene A for the clearer part, Scene B for the heavy rhythm and Scene C for Mark’s lead parts. 
  
  Only one of the two amp blocks should be active in a Scene. Start with the cabinet and amp balance, then add the small delay and room effects if they help your playing setup.

veteran_notes: |-
  In a 2013 track-by-track interview, Tremonti said his solos in "Fortress" use open D5 tuning. He described his solos as the first and third, with Myles Kennedy taking the second and fourth; the parts alternate between D and A sections. This preset is for Tremonti’s part. Kennedy’s guitar uses a different tuning, so do not assume this one covers both players.

  Tremonti described the Cornford RK100 as providing most of his rhythm and lead tone on the album, with Boogie and Bogner Uberschall amps also used. The Quad Cortex does not list an RK100 model. Bogna Uber Clean and Bogna Uber Lead are based on Uberschall Rev. Blue models and are used here as practical stock alternatives. The sources do not confirm which amplifier was used for each part of the title track.

  Tremonti’s PRS signature guitars and custom humbuckers are documented, but the exact guitar used on this song is not. A bridge humbucker is a sensible starting point for the focused attack and heavy rhythm sound. 
  
  The delay and Room settings below are practical performance proposals; they are not verified recording settings. Tremonti said he avoided wah on solos for the Fortress album, so this recipe does not add one. No distinct modulation effect is required for the song’s defining guitar character.

before_you_build: |-
  This is an original, ear-led Quad Cortex starting point, not a claim to reproduce the exact studio signal chain, guitar allocation or settings. 
  Tune to open D5 down one semitone: C#-G#-C#-G#-C#-C#. This is the Tremonti tuning for his parts. The song also contains Kennedy parts in a
  different tuning.
  Use a PRS-style guitar with humbuckers if available. Begin with the bridge pickup, then adjust the guitar volume and pickup choice to keep the clearer passage defined.
  The two amp blocks are alternatives in one serial chain. Use Scene switching so only one amp is active at a time; no parallel routing is
  required.

build_intro: >-
  All numerical values are practical starting targets, not recovered session settings. Values on a 0–10 scale are approximate. Set the
  amplifier and cabinet first, match Scene levels, then add ambience only where it helps the part.

build_steps:
  - title: "Tune the guitar and choose a pickup"
    description: >-
      Tune the strings C#-G#-C#-G#-C#-C# for open D5 down one semitone. Begin with a bridge humbucker. Play the open-string figure and check that each note rings clearly without excessive low-frequency resonance.

  - title: "Set up the clear amp option"
    description: >-
      Add Bogna Uber Clean. Start around Gain 2.5/10, Bass 4.5/10, Middle 5.5/10, Treble 5/10 and Presence 4/10, where equivalent controls are available. Set the output so Scene A is not significantly louder than the heavy Scene. Keep this amp active only in Scene A.

  - title: "Set up the heavy amp option"
    description: >-
      Add Bogna Uber Lead. Start around Gain 5.5/10, Bass 4/10, Middle 5.5/10, Treble 5/10 and Presence 4/10, where equivalent controls are
      available. Use enough gain for sustain, but keep the low strings defined during palm-muted rhythms. Set this amp active for Scenes B and C, with Bogna Uber Clean bypassed.

  - title: "Choose the cabinet and microphone"
    description: >-
      Add 412 Bogna Uber V30 00s after the amp blocks. Try a dynamic microphone slightly off the speaker centre as a practical starting position. If cabinet filtering is available, begin near a 75–85 Hz low cut and an 8–9 kHz high cut. Adjust by ear for your guitar and monitoring system.

  - title: "Add optional room ambience"
    description: >-
      Place Room after the cabinet. Start with a short decay around 1.0–1.3 seconds and a low mix around 6–9%. Use it in Scene A if the clear part feels too dry. Keep it bypassed or barely audible for heavy rhythm.

  - title: "Add optional lead delay"
    description: >-
      Place Digital Delay after the cabinet. Try 360–400 ms, feedback around 15–20% and mix around 9–12% as practical starting values. Use it in Scene C only. Adjust the timing by ear; this is not a verified delay setting from the recording.

  - title: "Set the clear Scene"
    description: >-
      In Scene A, activate Bogna Uber Clean and bypass Bogna Uber Lead. Keep Digital Delay bypassed. Use Room sparingly if needed. The
      picked notes should stay clear and the low strings should not overwhelm the upper notes.

  - title: "Set the heavy rhythm Scene"
    description: >-
      In Scene B, bypass Bogna Uber Clean and activate Bogna Uber Lead. Bypass Digital Delay and keep Room off or very low. Use a firm,
      controlled attack and check that the open tuning remains clear through the heavier rhythm.

  - title: "Set the lead Scene"
    description: >-
      In Scene C, keep Bogna Uber Lead active and add Digital Delay at a low mix. Raise the Scene output by roughly 1 dB if a small lead lift is useful. Keep the delay repeats behind the notes and do not add wah; the lead should retain its picking clarity.

scenes:
  - id: "A"
    name: "Open Figure"
    description: >-
      Bogna Uber Clean active; Bogna Uber Lead and Digital Delay bypassed. Room may be active at a low mix for subtle depth. Use an even picking touch and let the open-tuned notes ring.

  - id: "B"
    name: "Heavy Rhythm"
    description: >-
      Bogna Uber Lead active; Bogna Uber Clean and Digital Delay bypassed. Keep the low end tight and the mids present. This covers the heavier rhythm passages and time-change bridge without implying a separate signal path.

  - id: "C"
    name: "Mark Lead"
    description: >-
      Bogna Uber Lead active with Digital Delay at a restrained mix. Add only a small Scene level lift if needed. Use this for Tremonti’s first and third solo sections; Kennedy’s alternating solos are a separate guitar part.

troubleshooting:
  - problem: "The low strings are boomy?"
    solution: >-
      Reduce Bass on Bogna Uber Lead, check the cabinet low cut and shorten palm-muted notes. Avoid adding more gain to compensate.

  - problem: "The heavy rhythm sounds too compressed?"
    solution: >-
      Lower Bogna Uber Lead Gain slightly and compare at matched loudness. Keep enough gain for sustain, but preserve the attack and note separation.

  - problem: "The clear passage is still too dirty?"
    solution: >-
      Confirm Scene A has Bogna Uber Lead bypassed and Bogna Uber Clean active. Lower the clean amp Gain or guitar volume if needed.

  - problem: "The lead delay is distracting?"
    solution: >-
      Reduce Digital Delay Mix or Feedback until the repeats sit behind the notes. Keep the delay in Scene C only.

  - problem: "The tone is harsh?"
    solution: >-
      Reduce Presence slightly or move the cabinet microphone farther from the speaker centre. Preserve enough upper midrange for the lead to cut.

  - problem: "Scene levels jump unexpectedly?"
    solution: >-
      Match the output levels of Bogna Uber Clean and Bogna Uber Lead by ear at performance volume. Keep any Scene C lift small and compare
      against Scene B before increasing it.
---