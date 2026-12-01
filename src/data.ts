import type { Domain, Milestone, SourceId } from "./types";

export const birthDate = "2026-09-23";

export const sources: Record<SourceId, { short: string; label: string; url: string }> = {
  cdc_2m: { short: "CDC", label: "CDC — Milestones by 2 months", url: "https://www.cdc.gov/act-early/milestones/2-months.html" },
  cdc_4m: { short: "CDC", label: "CDC — Milestones by 4 months", url: "https://www.cdc.gov/act-early/milestones/4-months.html" },
  aap_reflexes: { short: "AAP", label: "AAP HealthyChildren — Newborn reflexes", url: "https://www.healthychildren.org/English/ages-stages/baby/Pages/Newborn-Reflexes.aspx" },
  aap_1m: { short: "AAP", label: "AAP HealthyChildren — Milestones at 1 month", url: "https://www.healthychildren.org/English/ages-stages/baby/Pages/Developmental-Milestones-1-Month.aspx" },
  aap_2_4m: { short: "AAP", label: "AAP HealthyChildren — Milestones at 2 and 4 months", url: "https://www.healthychildren.org/English/ages-stages/baby/Pages/Developmental-Milestones-3-Months.aspx" },
  nhs_lincs_0_3m: { short: "NHS", label: "NHS Lincolnshire Children’s Therapy — Birth to 3 months", url: "https://www.lincolnshirechildrenstherapyservices.nhs.uk/what-typical-development/0-2-years/0-3-months" },
  cdc_6m: { short: "CDC", label: "CDC — Milestones by 6 months", url: "https://www.cdc.gov/act-early/milestones/6-months.html" },
  aap_move_4_7m: { short: "AAP", label: "AAP HealthyChildren — Movement milestones, 4 to 7 months", url: "https://www.healthychildren.org/English/ages-stages/baby/Pages/Movement-4-to-7-Months.aspx" },
  aap_lang_4_7m: { short: "AAP", label: "AAP HealthyChildren — Language development, 4 to 7 months", url: "https://www.healthychildren.org/English/ages-stages/baby/pages/Language-Development-4-to-7-Months.aspx" },
  nhs_lincs_3_6m: { short: "NHS", label: "NHS Lincolnshire Children’s Therapy — 3 to 6 months", url: "https://www.lincolnshirechildrenstherapyservices.nhs.uk/what-typical-development/0-2-years/3-6-months" },
  nhs_camb_6m: { short: "NHS", label: "NHS Cambridgeshire and Peterborough — 6 month milestones", url: "https://cambspborochildrenshealth.nhs.uk/child-development-and-growing-up/milestones/6-months" },
  gosh_0_12m: { short: "NHS", label: "Great Ormond Street Hospital — Speech and language, birth to 12 months", url: "https://www.gosh.nhs.uk/conditions-and-treatments/procedures-and-treatments/speech-and-language-development-birth-12-months/" },
};

// Windows run from when a behaviour usually starts to show to the age by which most babies do it.
// CDC checkpoints mark what 75% of babies do by that age (2 months ≈ 9 weeks, 4 months ≈ 17 weeks);
// 6 months = 26 weeks (182 days); AAP items run to about 7 months (210 days).
// start ages come from AAP and NHS guidance and are approximate.
export const milestones: Milestone[] = [
  // Birth: reflexes and first behaviours
  { id: "nb_reflex_rooting", domain: "movement_physical", text: "Turns toward your touch on their cheek, looking for a feed", fromDays: 0, toDays: 7, source: "aap_reflexes", image: "milestones/nb_reflex_rooting.webp" },
  { id: "nb_reflex_sucking", domain: "movement_physical", text: "Sucks when something touches the roof of the mouth", fromDays: 0, toDays: 7, source: "aap_reflexes", image: "milestones/nb_reflex_sucking.webp" },
  { id: "nb_reflex_grasp", domain: "movement_physical", text: "Grips your finger tightly", fromDays: 0, toDays: 7, source: "aap_reflexes", image: "milestones/nb_reflex_grasp.webp" },
  { id: "nb_reflex_startle", domain: "movement_physical", text: "Startles and flings arms out at a sudden noise or movement", fromDays: 0, toDays: 7, source: "aap_reflexes", image: "milestones/nb_reflex_startle.webp" },
  { id: "nb_reflex_stepping", domain: "movement_physical", text: "Makes stepping movements when held upright with feet on a surface", fromDays: 0, toDays: 7, source: "aap_reflexes", image: "milestones/nb_reflex_stepping.webp" },
  { id: "nb_reflex_fencing", domain: "movement_physical", text: "Lies in a “fencing” pose: head turned, that arm straight, the other bent", fromDays: 0, toDays: 14, source: "aap_reflexes", image: "milestones/nb_reflex_fencing.webp" },
  { id: "cdc_02m_movement_02", domain: "movement_physical", text: "Moves both arms and both legs", fromDays: 0, toDays: 7, source: "cdc_2m", image: "milestones/cdc_02m_movement_02.webp" },
  { id: "nb_language_cry", domain: "language_communication", text: "Cries to show hunger or discomfort", fromDays: 0, toDays: 7, source: "gosh_0_12m", image: "milestones/nb_language_cry.webp" },
  { id: "cdc_02m_language_02", domain: "language_communication", text: "Reacts to loud sounds", fromDays: 0, toDays: 14, source: "cdc_2m", image: "milestones/cdc_02m_language_02.webp" },
  { id: "nb_social_face", domain: "social_emotional", text: "Looks at a face held close (20–30 cm away)", fromDays: 0, toDays: 14, source: "aap_1m", activity: "Hold your baby close and let them study your face while you talk softly.", image: "milestones/nb_social_face.webp" },
  { id: "nb_movement_tummy_turn", domain: "movement_physical", text: "Turns head from side to side when lying on their tummy", fromDays: 0, toDays: 28, source: "aap_1m", activity: "Short, supervised tummy time on your chest counts too.", image: "milestones/nb_movement_tummy_turn.webp" },
  { id: "nb_cognitive_contrast", domain: "cognitive_learning", text: "Stares at black-and-white or high-contrast patterns", fromDays: 0, toDays: 35, source: "aap_1m", activity: "Hold a bold black-and-white card 20–30 cm from their face and move it slowly.", image: "milestones/nb_cognitive_contrast.webp" },
  { id: "nb_social_voice", domain: "social_emotional", text: "Quiets or turns toward a familiar voice", fromDays: 0, toDays: 28, source: "aap_1m", image: "milestones/nb_social_voice.webp" },
  { id: "nb_movement_hands_mouth", domain: "movement_physical", text: "Brings hands up near the eyes and mouth", fromDays: 0, toDays: 28, source: "aap_1m", image: "milestones/nb_movement_hands_mouth.webp" },
  { id: "cdc_02m_social_01", domain: "social_emotional", text: "Calms when spoken to or picked up", fromDays: 0, toDays: 28, source: "cdc_2m", activity: "Skin-to-skin contact while you talk or hum.", image: "milestones/cdc_02m_social_01.webp" },
  { id: "cdc_02m_social_02", domain: "social_emotional", text: "Looks at your face", fromDays: 0, toDays: 28, source: "cdc_2m", image: "milestones/cdc_02m_social_02.webp" },
  { id: "nb_movement_head_lift", domain: "movement_physical", text: "Lifts head briefly during tummy time", fromDays: 0, toDays: 35, source: "nhs_lincs_0_3m", image: "milestones/nb_movement_head_lift.webp" },

  // Weeks 2–9: towards the 2-month checkpoint
  { id: "nb_cognitive_follow", domain: "cognitive_learning", text: "Follows a face or moving object with their eyes", fromDays: 14, toDays: 63, source: "aap_2_4m", activity: "Move your face slowly from side to side while talking.", image: "milestones/nb_cognitive_follow.webp" },
  { id: "cdc_02m_movement_03", domain: "movement_physical", text: "Opens hands briefly", fromDays: 14, toDays: 63, source: "cdc_2m", image: "milestones/cdc_02m_movement_03.webp" },
  { id: "cdc_02m_cognitive_01", domain: "cognitive_learning", text: "Watches you as you move", fromDays: 21, toDays: 63, source: "cdc_2m", image: "milestones/cdc_02m_cognitive_01.webp" },
  { id: "cdc_02m_social_04", domain: "social_emotional", text: "Smiles when you talk or smile", fromDays: 28, toDays: 63, source: "cdc_2m", activity: "Talk, read, or sing together for a few minutes.", image: "milestones/cdc_02m_social_04.webp" },
  { id: "cdc_02m_social_03", domain: "social_emotional", text: "Seems happy when you come close", fromDays: 28, toDays: 63, source: "cdc_2m", image: "milestones/cdc_02m_social_03.webp" },
  { id: "cdc_02m_movement_01", domain: "movement_physical", text: "Holds head up during tummy time", fromDays: 28, toDays: 63, source: "cdc_2m", activity: "Supervised tummy time while your baby is awake, with something interesting at eye level. If sleepy, place baby on their back in a safe sleep space.", image: "milestones/cdc_02m_movement_01.webp" },
  { id: "cdc_02m_language_01", domain: "language_communication", text: "Makes sounds other than crying", fromDays: 35, toDays: 63, source: "cdc_2m", activity: "When your baby makes a sound, smile and answer back. Then pause for their response.", image: "milestones/cdc_02m_language_01.webp" },
  { id: "cdc_02m_cognitive_02", domain: "cognitive_learning", text: "Looks at a toy for several seconds", fromDays: 35, toDays: 63, source: "cdc_2m", activity: "Look at a bright picture or familiar face together and describe what you see.", image: "milestones/cdc_02m_cognitive_02.webp" },
  { id: "lincs_03m_feet_weight", domain: "movement_physical", text: "Takes a little weight on their feet when held upright", fromDays: 28, toDays: 91, source: "nhs_lincs_0_3m", image: "milestones/lincs_03m_feet_weight.webp" },

  // Weeks 6–17: emerging through month 3, towards the 4-month checkpoint
  { id: "cdc_04m_language_coo", domain: "language_communication", text: "Coos: “oooo”, “aahh”", fromDays: 42, toDays: 119, source: "cdc_4m", activity: "Copy their coos back, then wait. Taking turns is the start of conversation.", image: "milestones/cdc_04m_language_coo.webp" },
  { id: "cdc_04m_language_reply", domain: "language_communication", text: "Makes sounds back when you talk", fromDays: 56, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_language_reply.webp" },
  { id: "cdc_04m_language_voice", domain: "language_communication", text: "Turns head toward the sound of your voice", fromDays: 56, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_language_voice.webp" },
  { id: "cdc_04m_social_smile", domain: "social_emotional", text: "Smiles on their own to get your attention", fromDays: 56, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_social_smile.webp" },
  { id: "cdc_04m_cognitive_hands", domain: "cognitive_learning", text: "Looks at their hands with interest", fromDays: 56, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_cognitive_hands.webp" },
  { id: "cdc_04m_cognitive_feed", domain: "cognitive_learning", text: "Opens mouth when they see breast or bottle, if hungry", fromDays: 56, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_cognitive_feed.webp" },
  { id: "cdc_04m_movement_hold", domain: "movement_physical", text: "Holds a toy when you put it in their hand", fromDays: 56, toDays: 119, source: "cdc_4m", activity: "Place a light rattle in their palm and let them feel it.", image: "milestones/cdc_04m_movement_hold.webp" },
  { id: "lincs_03m_hands_together", domain: "movement_physical", text: "Brings hands together", fromDays: 56, toDays: 91, source: "nhs_lincs_0_3m", image: "milestones/lincs_03m_hands_together.webp" },
  { id: "cdc_04m_movement_head_steady", domain: "movement_physical", text: "Holds head steady without support when you hold them", fromDays: 63, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_movement_head_steady.webp" },
  { id: "cdc_04m_movement_swing", domain: "movement_physical", text: "Swings an arm at toys", fromDays: 63, toDays: 119, source: "cdc_4m", activity: "Dangle a soft toy within reach during floor play.", image: "milestones/cdc_04m_movement_swing.webp" },
  { id: "cdc_04m_social_chuckle", domain: "social_emotional", text: "Chuckles when you try to make them laugh", fromDays: 70, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_social_chuckle.webp" },
  { id: "cdc_04m_social_attention", domain: "social_emotional", text: "Looks, moves, or makes sounds to keep your attention", fromDays: 70, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_social_attention.webp" },
  { id: "cdc_04m_movement_forearms", domain: "movement_physical", text: "Pushes up onto elbows or forearms during tummy time", fromDays: 70, toDays: 119, source: "cdc_4m", image: "milestones/cdc_04m_movement_forearms.webp" },

  // Months 3–6: towards the 6-month checkpoint (no illustrations yet; see docs/06-milestone-illustrations.md)
  { id: "cdc_06m_social_familiar", domain: "social_emotional", text: "Knows familiar people", fromDays: 91, toDays: 182, source: "cdc_6m", activity: "Play back-and-forth: when they smile, you smile; when they make sounds, copy them." },
  { id: "cdc_06m_social_laugh", domain: "social_emotional", text: "Laughs", fromDays: 91, toDays: 182, source: "cdc_6m", activity: "Try funny faces, peekaboo, or gentle silly sounds, and watch which ones they like." },
  { id: "cdc_06m_social_mirror", domain: "social_emotional", text: "Likes to look at themselves in a mirror", fromDays: 105, toDays: 182, source: "cdc_6m", activity: "Hold them near a baby-safe mirror and name what you both see." },
  { id: "cdc_06m_language_turns", domain: "language_communication", text: "Takes turns making sounds with you", fromDays: 105, toDays: 182, source: "cdc_6m", activity: "Copy their sounds, then pause and wait for their reply." },
  { id: "aap_07m_language_babble", domain: "language_communication", text: "Babbles, making repeated sounds", fromDays: 119, toDays: 210, source: "aap_lang_4_7m", activity: "Name things you see on a walk and respond when they babble back." },
  { id: "cdc_06m_language_raspberry", domain: "language_communication", text: "Blows “raspberries” (sticks tongue out and blows)", fromDays: 119, toDays: 182, source: "cdc_6m", activity: "Blow a gentle raspberry at them and see if they copy it." },
  { id: "cdc_06m_language_squeal", domain: "language_communication", text: "Makes squealing noises", fromDays: 119, toDays: 182, source: "cdc_6m" },
  { id: "cdc_06m_cognitive_mouth", domain: "cognitive_learning", text: "Puts things in their mouth to explore them", fromDays: 91, toDays: 182, source: "cdc_6m", activity: "Offer clean, baby-safe toys that are too big to swallow, and stay close." },
  { id: "cdc_06m_cognitive_reach", domain: "cognitive_learning", text: "Reaches to grab a toy they want", fromDays: 105, toDays: 182, source: "cdc_6m", activity: "Place a favourite toy just within reach during floor play." },
  { id: "cdc_06m_cognitive_food", domain: "cognitive_learning", text: "Closes lips to show they don’t want more food", fromDays: 126, toDays: 182, source: "cdc_6m", activity: "Learn their hunger and full cues. Talk with your doctor about when to start solid foods." },
  { id: "aap_06m_movement_feet", domain: "movement_physical", text: "Grabs their feet and toes", fromDays: 126, toDays: 210, source: "aap_move_4_7m" },
  { id: "cdc_06m_movement_straight_arms", domain: "movement_physical", text: "Pushes up with straight arms when on tummy", fromDays: 105, toDays: 182, source: "cdc_6m", activity: "Supervised tummy time on a firm floor with a toy at eye level." },
  { id: "cdc_06m_movement_roll", domain: "movement_physical", text: "Rolls from tummy to back", fromDays: 105, toDays: 182, source: "cdc_6m", activity: "Put toys just out of reach, to one side, during supervised floor play." },
  { id: "cdc_06m_movement_sit_hands", domain: "movement_physical", text: "Leans on hands to support themselves when sitting", fromDays: 126, toDays: 182, source: "cdc_6m", activity: "Hold them up in a sitting position and give them toys to look at while they balance." },
  { id: "aap_07m_movement_roll_both", domain: "movement_physical", text: "Rolls both ways, tummy to back and back to tummy", fromDays: 147, toDays: 210, source: "aap_move_4_7m" },
  { id: "nhs_36m_reach_bat", domain: "cognitive_learning", text: "Reaches and bats at toys", fromDays: 91, toDays: 140, source: "nhs_lincs_3_6m", activity: "Dangle a soft toy just within reach during floor play." },
  { id: "nhs_36m_reach_together", domain: "cognitive_learning", text: "Uses head, hands and eyes together to reach for what interests them", fromDays: 119, toDays: 182, source: "nhs_lincs_3_6m" },
  { id: "nhs_36m_movement_look_feet", domain: "movement_physical", text: "Lifts head to look at their feet when lying on their back", fromDays: 105, toDays: 182, source: "nhs_lincs_3_6m" },
  { id: "nhs_36m_movement_bounce", domain: "movement_physical", text: "Takes weight through their legs and bounces when held standing", fromDays: 105, toDays: 182, source: "nhs_lincs_3_6m", activity: "Hold them securely under the arms and let them stand and bounce while you name what you see." },
  { id: "nhs_06m_social_lift", domain: "social_emotional", text: "Holds hands up to be lifted", fromDays: 140, toDays: 210, source: "nhs_camb_6m" },
  { id: "nhs_06m_movement_sit_moment", domain: "movement_physical", text: "Sits by themselves for a moment", fromDays: 147, toDays: 224, source: "nhs_lincs_3_6m", activity: "Practise supported sitting on the floor with soft cushions around and an adult within arm’s reach." },
  { id: "aap_06m_movement_transfer", domain: "movement_physical", text: "Passes a toy from one hand to the other", fromDays: 168, toDays: 238, source: "aap_move_4_7m" },
];

export const domainMeta: Record<Domain, { label: string; symbol: string; colour: string }> = {
  social_emotional: { label: "Social & emotional", symbol: "♥", colour: "coral" },
  language_communication: { label: "Language & communication", symbol: "◌", colour: "sun" },
  cognitive_learning: { label: "Learning & noticing", symbol: "✦", colour: "blue" },
  movement_physical: { label: "Movement & physical", symbol: "↗", colour: "leaf" },
};
