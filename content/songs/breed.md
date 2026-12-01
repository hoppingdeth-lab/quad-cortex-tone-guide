---
title: "Breed"
artist: "Nirvana"
album: "Nevermind"
date: "2026-11-28"
description: "A raw, direct-to-console distortion tone for Breed, with a separate Tube Screamer-style solo Scene."
tuning: "Standard (E-A-D-G-B-E)"
guitar: "A bridge humbucker guitar is a practical starting point for the thick, aggressive sound. Cobain's exact guitar for this track has not been verified."
playing_style: "Use hard, economical downstrokes and tight chord changes. Keep the rhythm driving and the solo short, bent and deliberately rough."
tone_type: "Distortion"
draft: false

chain:
  - name: "Rodent Drive"
    type: "distortion"
    description: "Stock ProCo Rat model used as the main distortion and sent directly towards the output, without an amp or cabinet block"

  - name: "Green 808"
    type: "overdrive"
    optional: true
    description: "Stock Ibanez TS808 model for the solo Scene, based on a recording account that identifies a Tube Screamer on the solo."

  - name: "Low-High Cut"
    type: "eq"
    description: "Stock filtering after the drive devices to tame excessive direct-to-console low and high frequencies."

sound: >-
  The rhythm tone should be abrasive, immediate and rhythmically tight, with the rough edge of a distortion pedal feeding a desk directly rather than a guitar speaker. Keep enough midrange for the riff to stay forceful. The solo Scene switches to a Tube Screamer-style sound for a more cutting lead. The original solo's stereo movement came from the mix; the preset's serial chain does not recreate that panning automation.

beginner_route: |-
  Add Rodent Drive and Low-High Cut, leaving the amp and cabinet out of the chain. Set the Rat-style distortion until the riff sounds raw but remains controlled. 
  
  Use Scene A for the main riff and Scene B for the solo, with Green 808 active there. Keep the filtering subtle and judge the preset through the same kind of full-range system you will use to play it.

veteran_notes: |-
  Butch Vig's account describes the opening guitar as plugged straight into the mixing desk and says the Rat was used direct rather than through an amp on Breed. A separate account of Vig's recording notes says the solo used a Tube Screamer. These sources support a direct, distorted rhythm sound and a distinct solo colour, but do not establish exact pedal settings. 
  
  The final commercial album mix was mixed by Andy Wallace; Vig's working mix is also documented separately. 
  
  The original solo's panning is a mix decision and is not represented as Quad Cortex routing here.

before_you_build: |-
  The recipe is for the 1991 Nevermind version. No reliable Breed-specific tuning or guitar-model source was confirmed, so begin in Standard E and compare against the recording. A bridge humbucker is a practical choice, not a claim about the session guitar. 
  Because the documented rhythm sound was sent directly to the desk, use full-range monitoring or a proper direct-output setup; do not add a guitar amp and cabinet model to this chain unless you specifically want a different live adaptation.

build_intro: >-
  These are practical Quad Cortex starting points, not recovered session settings. The direct-to-console sound can be harsh through some playback systems, so use the Low-High Cut gently and compare at matched volume.

build_steps:
  - title: "Prepare the guitar"
    description: >-
      Begin in Standard E and check the riff against your reference copy. Select a bridge humbucker if available and set the guitar volume fully up. The recording's exact tuning and guitar model are not confirmed by the sources reviewed.

  - title: "Set the Rat-style direct distortion"
    description: >-
      Add Rodent Drive. Start with Distortion around 6/10, Filter around 5/10 and Volume at unity, where those controls and scales are available. Raise Distortion only until the riff has the abrasive, compressed edge you want. These are ear-led settings; no Breed-specific Rat knob positions have been verified.

  - title: "Add the solo overdrive"
    description: >-
      Place Green 808 after Rodent Drive. Begin with Drive low, Tone near the middle and Level at unity. Use it in Scene B for a more focused solo colour. This reflects a report that a Tube Screamer was used on the solo, but the exact pedal settings and whether the Rat remained active are not established.

  - title: "Filter the direct signal"
    description: >-
      Place Low-High Cut after the drive devices. Try a low cut around 80–100 Hz and a high cut around 7–8 kHz as starting points. Adjust
      by ear so the distortion remains raw without excessive sub-bass or painful top-end. These are playback suggestions, not documented
      Neve console settings. 
      
  - title: "Set up the Scenes"
    description: >-
      Use Scene A for the main riff with Rodent Drive active and Green 808 bypassed. For Scene B, enable Green 808 for the solo and balance its level against Scene A. The original solo was panned in the mix; this recipe does not add a panner or parallel route.

scenes:
  - id: "A"
    name: "Direct Rat Riff"
    description: >-
      Rodent Drive active, Green 808 bypassed, and Low-High Cut set to the base direct-tone filtering. Use this for the scratchy opening and main distorted riff. Keep the guitar attack firm and the output level controlled.

  - id: "B"
    name: "Tube Screamer Solo"
    description: >-
      Keep Rodent Drive active and enable Green 808 at low Drive with a modest Level adjustment for a distinct solo voice. Match Scene loudness to the riff. This is a practical interpretation of the reported Tube Screamer solo; its exact gain arrangement is not known.

troubleshooting:
  - problem: "The direct distortion is painfully bright."
    solution: "Lower the Low-High Cut high-frequency limit slightly or turn the Rodent Drive Filter control towards a darker setting. Avoid adding an amp or cabinet unless you intend to depart from the reported direct setup."

  - problem: "The riff sounds too thin."
    solution: "Reduce the low cut a little or add a small amount of low-mid body through your playback EQ. Keep the direct distortion's attack intact."

  - problem: "The solo sounds too smooth."
    solution: "Reduce Green 808 Drive or bypass it briefly to compare with the raw Rodent Drive sound. Keep the solo's rough articulation and phrasing."
---