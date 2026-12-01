---
title: "Bullet With Butterfly Wings"
artist: "The Smashing Pumpkins"
album: "Mellon Collie and the Infinite Sadness (1995)"
date: "2026-11-29"
description: "Billy Corgan’s droning verse, explosive fuzz chorus and harsher bridge colour, recreated as a practical serial Quad Cortex preset."
tuning: "E♭ standard (E♭-A♭-D♭-G♭-B♭-E♭)"
guitar: "A Strat-style guitar is a useful starting point; use the bridge pickup for bite. Corgan identified a 1974 Strat as one guitar used on the song, but the album used many instruments."
playing_style: "Steady, insistent verse picking; broad, forceful chorus chords; controlled palm muting; hard attack and sustained notes in the bridge"
tone_type: "Fuzz"
draft: false

chain:
  - name: "Poly Octaver"
    type: "octaver"
    description: "Optional, low-mix octave-up colour for the bridge; an ear-led approximation, not a Fender Blender model."
    optional: true

  - name: "Fuzz Pi"
    type: "fuzz"
    description: "Stock Big Muff-style fuzz for a thick, sustaining chorus sound; a practical tone choice."

  - name: "Brit 2203"
    type: "amp"
    description: "JCM800-style amp foundation with firm mids and substantial gain."

  - name: "412 Brit 60B GB '71"
    type: "cab"
    description: "Marshall-style 4x12 with Greenback-type speakers; a practical cabinet choice."

sound: >-
  The verse should feel insistent and comparatively open, with the repeated chord figure clear enough to hear each attack. The chorus should swell into a dense, sustained fuzz sound with strong mids and enough upper edge to cut through. In the bridge, a little blended octave-up character adds a more abrasive, harmonically busy colour.

  Keep the basic amp gain controlled enough that the verse remains distinct. Let the fuzz create most of the change in density. The record’s layered guitars and studio balance contribute to its scale; one Quad Cortex chain will not reproduce those overdubs by itself.

beginner_route: |-
  Start with the Brit 2203 and 412 Brit 60B GB '71. Set the amp for a firm, slightly gritty sound, then use Scene A for the verse and Scene B to switch on Fuzz Pi for the chorus. Build the basic contrast before trying the optional octave effect in Scene C. 
  
  Play the verse evenly and keep the chorus chords forceful but recognisable.

veteran_notes: |-
  In a 1995 Guitar World interview, Corgan described an '84 Marshall JCM800 and a Marshall rack preamp with an Alesis compressor into a Mesa/Boogie head among the album's principal guitar rigs. He identified the Fender Blender as the source of the conspicuously thick sound at the key change in "Bullet". The Quad Cortex has no Fender Blender model in its official device list. Fuzz Pi supplies a stock, sustaining fuzz; Poly Octaver before it can add a restrained octave-up component for that bridge passage. This is an ear-led approximation.

  Brit 2203 is a stock JCM800-style amp model. The chosen cabinet is a Marshall-style 4x12 with Greenback-type speakers; the interview confirms extensive use of a cabinet on the album but does not establish this exact model or speaker for this song. Corgan also described using many guitars across the album. Treat the suggested guitar and pickup as starting points.

  Keep the chain serial. The studio's layered guitar parts and mix create width and size that a single live guitar cannot reproduce exactly. For a recording, double-track the parts with consistent timing and compare takes before adding widening effects.

before_you_build: |-
  This is an original, ear-led Quad Cortex starting point, not a claim to reproduce the exact studio signal chain or settings.

  Tune to E♭ standard: E♭-A♭-D♭-G♭-B♭-E♭. Tune to the record itself if playing along; one analysis measures the recording slightly sharp of
  equal-tempered E♭. Start with a Strat-style guitar and its bridge pickup, then adjust for your instrument.

  The chain is serial. Poly Octaver is optional and should be used only for the bridge Scene. No verified delay, modulation or reverb setting is required to create the song's main guitar contrast.

build_intro: >-
  These are practical starting targets, not recovered session settings. Controls marked on a 0–10 scale are approximate; adjust by ear and match Scene loudness before comparing tones. Make the verse-to-chorus contrast with Fuzz Pi before increasing amp gain.

build_steps:
  - title: "Tune the guitar and choose a pickup"
    description: >-
      Tune all six strings down one semitone to E♭ standard. Begin with the bridge pickup on a Strat-style guitar. Keep the guitar volume fully open while setting the preset, then check that the verse figure stays clear at your normal playing level.

  - title: "Set the JCM800-style amp"
    description: >-
      Add Brit 2203. As starting targets, try Gain 4.5/10, Bass 4/10, Middle 6/10, Treble 5/10, Presence 4/10 and Master to a comfortable level, where equivalent controls are available. The amp should have a little grit without turning the verse into the chorus.

  - title: "Add the 4x12 cabinet"
    description: >-
      Add 412 Brit 60B GB '71. Start with a dynamic microphone slightly off the speaker centre if mic placement is available. Try a low cut
      near 80 Hz and a high cut around 8 kHz as practical starting points. Move the microphone farther from the centre or reduce the high cut frequency if the fuzz sounds sharp.

  - title: "Set the main fuzz"
    description: >-
      Place Fuzz Pi before the amp. Begin with Sustain around 5/10, Tone around 4.5/10 and Level set for unity loudness with the fuzz bypassed, where equivalent controls are available. Adjust Sustain until the chorus feels thick and sustained but the chord movement remains audible. The Big Muff model is a tonal approximation, not a verified pedal used for the main riff.

  - title: "Create the verse and chorus Scenes"
    description: >-
      Set Scene A with Fuzz Pi bypassed for the verse. Set Scene B with Fuzz Pi active for the chorus. Compare them at matched perceived
      loudness; the chorus should feel denser and more forceful without an unnecessary jump in volume.

  - title: "Add an optional bridge colour"
    description: >-
      For Scene C, keep Fuzz Pi active and enable Poly Octaver before it. Start with only the +1 octave voice blended quietly, roughly 10–15% relative to the dry signal if the block exposes separate voice levels. Raise it only until the bridge gains a more brittle, harmonically busy edge. This is an approximation of the reported Fender Blender passage, not an exact reproduction.

  - title: "Set the final chorus Scene"
    description: >-
      Use Scene D for the last chorus or outro. Keep the octave effect bypassed and Fuzz Pi active as in Scene B. If a small lift is useful,
      raise the Scene output by about 1 dB; keep the main fuzz characte unchanged.

scenes:
  - id: "A"
    name: "Verse"
    description: >-
      Poly Octaver and Fuzz Pi bypassed. Brit 2203 and the cabinet remain active. Keep the amp slightly gritty but clear, and use even picking for the droning chord figure.

  - id: "B"
    name: "Fuzz Chorus"
    description: >-
      Fuzz Pi active; Poly Octaver bypassed. Use broad, forceful chords and sustain while retaining enough midrange for the changes to read.

  - id: "C"
    name: "Bridge Fuzz"
    description: >-
      Fuzz Pi and Poly Octaver active. Blend the +1 octave voice quietly for a harsher, more harmonically complex bridge sound. This is an ear-led approximation of the Fender Blender colour Corgan described.

  - id: "D"
    name: "Final Chorus"
    description: >-
      Return to the Scene B fuzz sound with Poly Octaver bypassed. Add only a small output lift if needed for the final section; match levels by ear rather than increasing distortion.

troubleshooting:
  - problem: "The verse is too distorted?"
    solution: >-
      Confirm Fuzz Pi is bypassed in Scene A. If the amp still compresses too much, lower Brit 2203 Gain before reducing the fuzz settings.

  - problem: "The chorus sounds fizzy or indistinct?"
    solution: >-
      Reduce Fuzz Pi Sustain slightly, then lower Treble or Presence a little. Keep enough mids for the chord changes to remain clear.

  - problem: "The bridge octave sounds artificial?"
    solution: >-
      Lower the Poly Octaver's +1 voice level or bypass it. The bridge approximation should add a subtle upper harmonic edge, not sound like
      a clean octave layer.

  - problem: "The Scenes have uneven volume?"
    solution: >-
      Match Scene A and Scene B at performance volume. Adjust Fuzz Pi Level or Scene output rather than adding more Sustain. Keep Scene D's lift small.

  - problem: "The tone is muddy?"
    solution: >-
      Reduce Bass on Brit 2203, check the cabinet low cut and reduce Fuzz Pi Sustain slightly. Preserve the mids that carry the riff.

  - problem: "The tone is too bright?"
    solution: >-
      Move the cabinet microphone farther from the speaker centre or lower the high cut. Reduce Presence slightly if the harshness remains.
---