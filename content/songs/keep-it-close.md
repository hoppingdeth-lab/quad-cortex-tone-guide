---
title: "Keep It Close"
artist: "Bones Owens"
album: "Bones Owens (2021; first released as a single in 2018)"
date: "2026-11-22"
description: "A broad, gritty guitar tone for Keep It Close, with a firm rhythm attack, thick midrange and an optional small lift for the chorus."
tuning: "Standard (E-A-D-G-B-E)"
guitar: "A Gibson-style guitar with a bridge humbucker is a useful starting point. Owens' documented touring guitars include Gibson models, but the session guitar is unconfirmed."
playing_style: "Play the riff with steady downbeats, a firm pick attack and tight chord changes. Keep fills short and let the repeated hook and groove carry the song."
tone_type: "Crunch"
draft: false

chain:
  - name: "Myth Drive"
    type: "overdrive"
    description: "Stock Klon Centaur model used as a low-gain push into the amp. This is an ear-led proposal informed by Owens' documented touring rig, not a verified session effect."

  - name: "Brit TM45 Patch"
    type: "amp"
    description: "Stock Marshall JTM45 model with patched inputs. It provides a responsive, mid-forward British crunch as a practical tonal match for the song's guitar-heavy rock sound."

  - name: "412 Brit 60B GB '71"
    type: "cab"
    description: "Stock Marshall 4x12 Greenback-style cabinet. It supplies a broad, layered rock voice; it is not a confirmed cabinet from the recording."

  - name: "Room"
    type: "reverb"
    optional: true
    description: "Optional low-level room ambience for a little depth. No specific reverb device or setting has been verified for the recording."

sound: >-
  Aim for a guitar-heavy, stomping rock sound with broad chords, a firm downbeat and a gritty midrange. The amp should supply most of the crunch; Myth Drive adds density and sustain without turning the sound into a saturated fuzz tone. Keep the core riff sound consistent. The hook may take a small practical lift, while the sparse optional room ambience should not soften the rhythmic attack.

beginner_route: |-
  Start with Brit TM45 Patch and 412 Brit 60B GB '71. Dial in a clear crunch before switching on Myth Drive at low gain. Play the riff with a steady downbeat and check that the chords remain distinct. 
  
  Leave Room bypassed unless the sound feels too dry in your monitoring setup.

veteran_notes: |-
  Keep It Close was released as a single in 2018 and later appeared on Owens' self-titled 2021 album. Owens said the song helped set the direction for that album; coverage describes its guitar-heavy, stomping rock character and Oasis-like wall of sound. 
  
  No reliable song-specific recording guitar, amp, cabinet or effect settings have been found. Premier Guitar's 2021 touring rundown documents Gibson guitars, an Echopark amp with a JTM45-style voice, Hiwatt gear and a Klon Centaur, but that rig rundown does not establish the studio chain for this song. Myth Drive is therefore a useful stock Klon-style push based on Owens' broader gear context, not a claim that the pedal was used on the recording. 
  
  The amp and cabinet are tonal choices. Keep modulation and delay out unless direct comparison with your reference recording gives you a clear reason to add them.

before_you_build: >-
  Tuning for the recording has not been verified in the sources reviewed. Begin in Standard E, then check the riff against your reference. A bridge humbucker is a practical choice for the thick, assertive rhythm sound, but the studio guitar and pickup selection remain unconfirmed. Set the guitar volume fully up before balancing the amp and Myth Drive.

build_intro: >-
  These are practical Quad Cortex starting points, not recovered session settings. Use the dial ranges on your device as a guide and match the Scene levels by ear.

build_steps:
  - title: "Prepare the guitar"
    description: >-
      Begin in Standard E with a bridge humbucker or a similar full-output pickup. Set the guitar volume fully up and use a firm, even pick attack. If your reference sounds lower or higher than this baseline, retune to match it before adjusting the preset.

  - title: "Set the JTM45-style amp"
    description: >-
      Add Brit TM45 Patch. Start with the Bright volume around 4.5/10 and Normal volume around 5/10, Bass 4.5/10, Middle 6/10, Treble 5/10 and Presence 4.5/10 where equivalent controls are available. Raise the amp volume until the riff has a lively crunch, but keep the pick attack clear. These are suggested positions, not recording settings.

  - title: "Choose the cabinet"
    description: >-
      Place 412 Brit 60B GB '71 after the amp. If the cab controls allow it, start with a dynamic microphone near the speaker edge and slightly off axis. Try a low cut around 80 Hz and a high cut around 8 kHz as starting points. Move the microphone towards the centre if the sound lacks bite; move it towards the edge if the upper mids are too sharp.

  - title: "Add Myth Drive"
    description: >-
      Put Myth Drive before the amp. Begin with Gain around 2/10, Treble near 5/10 and Output around 6/10, then balance the output against the bypassed sound. The aim is a little more push, sustain and thickness, not a separate high-gain distortion sound. Adjust these values to the actual control ranges on your device.

  - title: "Set optional room ambience"
    description: >-
      Place Room after the cabinet. Keep the decay short, around 0.7–1.0 seconds, and the mix low, around 5–8% if those controls are available. Bypass it if it blurs the riff. This is a practical touch of space, not a documented effect on the recording.

  - title: "Balance the Scenes"
    description: >-
      Use Scene A for the main riff and verse sound. For Scene B, raise Myth Drive Output slightly and match the perceived level for the hook or ending. Keep the amp and cabinet settings the same; this small lift is a performance suggestion rather than a verified studio change.

scenes:
  - id: "A"
    name: "Main Riff"
    description: >-
      Use Brit TM45 Patch and 412 Brit 60B GB '71 with Myth Drive at low gain and level matched to bypass. Keep Room off or barely audible. The riff should sound full and assertive, with a strong downbeat and clear chord changes.

  - id: "B"
    name: "Hook Lift"
    description: >-
      Keep the same serial chain and raise Myth Drive Output slightly for a modest lift on the hook, fills or ending. Match the Scene volume so the sound becomes more present without a large jump in loudness or gain. This is a practical performance Scene, not a documented configuration from the recording.

troubleshooting:
  - problem: "The sound is too clean."
    solution: "Raise Brit TM45 Patch volume slightly first. If it still needs more density, increase Myth Drive Gain a small amount."

  - problem: "The sound is too distorted."
    solution: "Lower Myth Drive Gain and reduce the amp volume until the chords regain definition. Keep the bridge pickup and guitar input level in mind."

  - problem: "The chords sound muddy."
    solution: "Reduce Bass slightly, check the cabinet low cut, and lower Myth Drive Gain before cutting too much midrange."

  - problem: "The chorus Scene jumps in volume."
    solution: "Reduce Myth Drive Output in Scene B until it is only a small lift over Scene A."
---