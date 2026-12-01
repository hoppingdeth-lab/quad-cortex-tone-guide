---
title: "All Along the Watchtower"
artist: "Jimi Hendrix"
album: "Electric Ladyland (1968)"
date: "2026-12-01"
description: "A bright, expressive Hendrix-inspired electric tone with manual wah, optional light fuzz and restrained plate ambience."
tuning: "E♭ standard (E♭-A♭-D♭-G♭-B♭-E♭); tune by ear to the recording when playing along"
guitar: "Strat-style guitar with single-coil pickups; try the neck or middle pickup for rounder lead notes and the bridge pickup for sharper rhythm attack"
playing_style: "Loose chordal strumming, dynamic picking, expressive bends, manual wah phrasing and slide guitar"
tone_type: "Vintage Overdrive"
draft: false

chain:
  - name: "Crying Wah"
    type: "wah"
    description: "Manual, expressive filter movement for the lead phrases; bypass for rhythm"

  - name: "Facial Fuzz"
    type: "overdrive"
    description: "Optional low-to-moderate fuzz for lead sustain; an ear-led approximation, not a verified pedal setting"
    optional: true

  - name: "Brit Plexi 100 Bright"
    type: "amp"
    description: "Bright British amp platform set for edge-of-breakup to moderate overdrive; practical tonal approximation"

  - name: "412 Brit 60B GB ’71"
    type: "cab"
    description: "Greenback-style 4x12 cabinet approximation"

  - name: "Plate"
    type: "reverb"
    description: "Short, restrained plate ambience with pre-delay to suggest the recorded space"

sound: >-
  Bright and lively, with a clear pick attack, slightly gritty chords and singing lead notes. The tone should respond to changes in picking strength. Use the wah as a phrase-shaping instrument rather than leaving it parked in one position. The slide break should glide above the backing with a little plate space, while the rhythm stays relatively dry and direct.

beginner_route: |-
  Build the amp and cabinet first and set the amp just past clean. Add the wah for lead phrases and use the expression pedal to move it while playing. 
  
  Add Facial Fuzz only if the lead needs more sustain. Keep the plate subtle.

veteran_notes: |-
  The recording account describes an Electro-Voice M160 on the guitar amp, a more distant room microphone and an EMT plate with tape pre-delay. It also calls out wah and the distinctive slide break. Those are the historical anchors here. 
  
  The exact guitar, amp settings and fuzz chain for each overdub are not established. Brit Plexi 100 Bright and 412 Brit 60B GB ’71 are therefore practical Quad Cortex choices. 
  
  Facial Fuzz is optional and should be bypassed if it makes the chord attack too compressed. The Plate block approximates the documented ambience; it is not an EMT emulation. This serial preset captures a playable electric tone, not the record’s overdubs, panning or acoustic instruments.

before_you_build: |-
  Tune all six strings down one semitone to E♭ standard. The released recording may sit slightly sharp of exact E♭, so use the record as the final tuning reference when playing along. 
  A Strat-style single-coil guitar is a useful starting point, but pickup output and guitar volume will affect the gain. Use a slide for the instrumental slide phrases. This recipe is an original, ear-led starting point for the Quad Cortex, not a claim to reproduce the exact studio signal chain.

build_intro: >-
  These settings are practical starting points, not verified session values. Guitar output, monitoring level and playing touch will change the result. Set the amp and cabinet first, match scene loudness, and add effects only where they improve the part you are playing.

build_steps:
  - title: "Prepare the guitar"
    description: >-
      Tune to E♭ standard. Start with a Strat-style single-coil guitar. Use the bridge pickup for a crisp rhythm attack and try the neck or
      middle pickup for rounder lead phrases. Use a slide for the instrumental slide part; intonation and controlled vibrato matter more than adding extra gain.

  - title: "Set the amplifier"
    description: >-
      Choose Brit Plexi 100 Bright. As a starting proposal on a 0–10 scale, set Gain around 3.5, Bass 4, Middle 6, Treble 5.5, Presence 4.5 and Master around 6. Adjust the amp output to match bypassed loudness. These are practical settings, not recorded values.

  - title: "Configure the cabinet"
    description: >-
      Follow the amp with 412 Brit 60B GB ’71. Begin with a close dynamic microphone, slightly off the speaker centre if the cab controls allow it. If available, try a low cut near 80 Hz and a high cut near 7.5 kHz. Reduce the high cut or move the mic towards the centre only if the tone loses too much presence; move it farther off-centre if it is harsh.

  - title: "Set the wah"
    description: >-
      Place Crying Wah before Facial Fuzz and the amp. Assign it to an expression pedal and use it manually. Sweep through the vowel-like
      range as you phrase lead notes; avoid a static, fully open setting. Bypass it for the main rhythm part.

  - title: "Add optional fuzz"
    description: >-
      Facial Fuzz is an optional lead aid, not a confirmed track-specific setting. Start with Fuzz around 3/10 and raise its output only enough to restore or slightly lift the level. Keep enough pick attack for chordal playing.

  - title: "Add restrained plate ambience"
    description: >-
      Place Plate after the cabinet. Start with a decay around 1.5–2 seconds, pre-delay around 40–60 ms and mix around 10–15%, where those controls are available. The short pre-delay and plate suggest the documented recorded space without adding obvious rhythmic repeats.

  - title: "Set and balance the Scenes"
    description: >-
      Configure Scene A for rhythm with wah and fuzz bypassed. Configure Scene B for wah lead with Facial Fuzz enabled at its conservative
      setting. Configure Scene C for the slide break with fuzz reduced or bypassed and the plate slightly more prominent. Use the expression
      pedal for wah movement in Scenes B and C.

scenes:
  - id: "A"
    name: "Rhythm"
    description: >-
      Crying Wah and Facial Fuzz bypassed. Keep the amp at edge-of-breakup and the Plate subtle. Use clear, dynamic strumming and let the pick attack remain audible.

  - id: "B"
    name: "Wah Lead"
    description: >-
      Enable Crying Wah and Facial Fuzz at the starting setting. Sweep the wah with the phrase, use expressive bends and let harder picking add intensity. Keep the Plate restrained.

  - id: "C"
    name: "Slide Break"
    description: >-
      Use the slide with controlled sustain. Reduce Facial Fuzz or bypass it if it obscures the slide articulation. Keep Crying Wah available for manual movement and raise Plate mix slightly, only enough to give the line space.

troubleshooting:
  - problem: "The rhythm tone is too harsh?"
    solution: >-
      Lower Presence slightly or move the cabinet microphone farther off the speaker centre. Check the bridge pickup tone control before making a large amp EQ change.

  - problem: "Lead notes lose definition?"
    solution: >-
      Reduce Facial Fuzz first, then lower amp Gain if needed. Keep the wah moving through the phrase rather than leaving it at the brightest point.

  - problem: "The slide sounds thin or dies too quickly?"
    solution: >-
      Try the neck or middle pickup, increase amp Gain a little, or enable Facial Fuzz at a low setting. Use the slide with a light touch and controlled vibrato before increasing reverb.

  - problem: "The plate washes out the part?"
    solution: >-
      Reduce Plate mix or decay. Keep the note attack in front; the recorded ambience should support the guitar rather than sound like a long, separate effect.
---