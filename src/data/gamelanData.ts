import { ScaleType } from '../audio/gamelanAudio';

export const ASSETS = {
  heroPendopo: '/src/assets/images/hero_gamelan_pendopo_1797515070671.jpg',
  gongAgeng: '/src/assets/images/instrument_gong_ageng_1797515070348.jpg',
  saronBarung: '/src/assets/images/instrument_saron_barung_1797515071418.jpg',
  bonangBarung: '/src/assets/images/instrument_bonang_barung_1797515071645.jpg',
  kendhangDrums: '/src/assets/images/instrument_kendhang_drums_1797515073596.jpg',
  balinesePerformance: '/src/assets/images/gallery_balinese_performance_1797515073381.jpg',
};

export interface InstrumentItem {
  id: string;
  name: string;
  javaneseRole: string;
  category: 'Metallophones' | 'Gongs & Kettles' | 'Membranophones' | 'Strings & Winds';
  origin: string;
  material: string;
  tuning: string;
  summary: string;
  description: string;
  technique: string;
  image?: string;
  svgType: 'saron' | 'gong' | 'bonang' | 'kendhang' | 'gender' | 'kenong' | 'suling' | 'rebab';
  soundKey: 'saron' | 'gong' | 'bonang' | 'kendhang' | 'gender' | 'kenong' | 'kempul' | 'suling';
}

export const INSTRUMENTS: InstrumentItem[] = [
  {
    id: 'gong-ageng',
    name: 'Gong Ageng',
    javaneseRole: 'Colotomic Anchor · Structural Cycle',
    category: 'Gongs & Kettles',
    origin: 'Central & East Java, Bali',
    material: 'Hand-forged Perunggu bronze (10:3 copper-tin)',
    tuning: 'Low fundamental (~55–70 Hz)',
    summary: 'The sacred largest hanging gong whose deep, undulating resonance closes and renews every musical cycle (gongan).',
    description:
      'Measuring up to 90–105 cm in diameter, the Gong Ageng is revered as the spiritual heart of the gamelan ensemble. Master gongsmiths (pandhe gong) spend weeks hammering heated bronze discs to achieve its signature slow breathing wave known as ombak.',
    technique:
      'Struck gently on the central boss (pencu) using a thickly padded round beater (tabuh bundar) so the fundamental tone blooms gradually rather than barking sharply.',
    image: ASSETS.gongAgeng,
    svgType: 'gong',
    soundKey: 'gong',
  },
  {
    id: 'saron-barung',
    name: 'Saron Barung',
    javaneseRole: 'Balungan · Nuclear Melody',
    category: 'Metallophones',
    origin: 'Java & Madura',
    material: 'Cast bronze bars over carved teakwood trough',
    tuning: 'Sléndro or Pélog (1-octave range)',
    summary: 'A seven-key bronze metallophone that carries the core skeletal melody (balungan) of a gamelan piece.',
    description:
      'Positioned low to the floor on an ornate wooden resonator box (rancakan), the Saron Barung features thick, slightly convex bronze slabs pinned over woven cushions. Paired with the lower Demung and higher Peking, it establishes the melodic backbone.',
    technique:
      'Struck with a horn or hardwood mallet in the right hand while the thumb and forefinger of the left hand damp (mithet) the previous vibrating bar right as the next note is struck.',
    image: ASSETS.saronBarung,
    svgType: 'saron',
    soundKey: 'saron',
  },
  {
    id: 'bonang-barung',
    name: 'Bonang Barung',
    javaneseRole: 'Elaborating · Melodic Anticipation',
    category: 'Gongs & Kettles',
    origin: 'Java, Sunda, Bali',
    material: 'Two rows of 10–14 bronze kettle gongs',
    tuning: 'Two-octave Sléndro or Pélog',
    summary: 'Double-row rack of bossed bronze kettles that leads rhythmic cues and weaves interlocking ornaments around the melody.',
    description:
      'Resting horizontally on taut woven cords inside a carved wooden frame, the Bonang Barung arranges lower-pitched pots (brung) on the back row and higher-pitched pots (penembung) in front. It often announces the opening phrase (buka) of court compositions.',
    technique:
      'Played two-handed using cord-wrapped wooden beaters (bindhi), alternating between single-note patterns (mipil) and octaves (gembyang) to outline upcoming nuclear tones.',
    image: ASSETS.bonangBarung,
    svgType: 'bonang',
    soundKey: 'bonang',
  },
  {
    id: 'kendhang',
    name: 'Kendhang',
    javaneseRole: 'Irama Conductor · Tempo & Transitions',
    category: 'Membranophones',
    origin: 'Java, Bali, Sunda',
    material: 'Jackfruit wood shell, buffalo hide, rattan lacing',
    tuning: 'Unpitched resonant bass & sharp treble heads',
    summary: 'Two-headed barrel drum that directs the entire orchestra—setting tempo, signaling density shifts, and cueing stops.',
    description:
      'Unlike Western orchestras led by a silent baton conductor, a gamelan ensemble follows the audible voice of the Kendhang player. Javanese sets include the large Kendhang Ageng, medium Ciblon (used for lively dance accompaniment), and small Ketipung.',
    technique:
      'Played bare-handed sitting cross-legged, combining resonant open palm strokes (dhung) on the larger head with crisp heel-and-finger slaps (tak, ket) on the smaller head.',
    image: ASSETS.kendhangDrums,
    svgType: 'kendhang',
    soundKey: 'kendhang',
  },
  {
    id: 'kenong',
    name: 'Kenong',
    javaneseRole: 'Colotomic Punctuation · Quarter-Cycle',
    category: 'Gongs & Kettles',
    origin: 'Central & East Java',
    material: 'Deep-walled bronze kettle gong on wooden box',
    tuning: 'Pitched to Sléndro / Pélog notes',
    summary: 'High-profile, resonant bronze pot gongs that divide each gongan cycle into clear phrases (kenongan).',
    description:
      'Taller and wider than Bonang kettles, each Kenong rests individually inside an open wooden box frame that acts as an acoustic chamber, giving its bright, ringing pitch a long, authoritative sustain.',
    technique:
      'Struck vertically on the central boss with a padded stick beater on beats 4, 8, 12, and 16 of standard colotomic forms.',
    svgType: 'kenong',
    soundKey: 'kenong',
  },
  {
    id: 'gender-barung',
    name: 'Gendèr Barung',
    javaneseRole: 'Soft Ensemble · Polyphonic Ornament',
    category: 'Metallophones',
    origin: 'Java & Bali',
    material: '10–14 thin bronze plates over bamboo/zinc tubes',
    tuning: 'Multi-octave Sléndro or Pélog',
    summary: 'Delicate thin-keyed metallophone suspended over tuned resonance tubes, capable of flowing two-hand counterpoint.',
    description:
      'Unlike the heavy Saron bars, Gendèr plates hang freely from silk or nylon cords above individual cylindrical resonators (bumbungan). In Wayang Kulit shadow puppetry, the Gendèr carries the emotional atmosphere throughout the night.',
    technique:
      'Played simultaneously with two disc-padded mallets (tabuh gendèr), requiring simultaneous palm/wrist damping of previous notes while striking new independent left- and right-hand lines.',
    svgType: 'gender',
    soundKey: 'gender',
  },
  {
    id: 'kempul',
    name: 'Kempul',
    javaneseRole: 'Colotomic Punctuation · Sub-Cycle Lift',
    category: 'Gongs & Kettles',
    origin: 'Java & Bali',
    material: 'Medium suspended bronze gongs (45–55 cm)',
    tuning: 'Pitched to individual scale degrees',
    summary: 'Hanging medium bronze gongs suspended beside the Gong Ageng that punctuate the midpoints between Kenong strokes.',
    description:
      'Hung in a row on the grand wooden gayor rack, Kempul gongs are roughly an octave higher than Gong Suwukan. Together with Kenong and Ketuk, they weave the metric architecture listeners feel instinctively.',
    technique:
      'Struck with a padded round mallet and often gently damped with the beater head to prevent harmonic muddiness when the pitch changes.',
    svgType: 'gong',
    soundKey: 'kempul',
  },
  {
    id: 'suling',
    name: 'Suling',
    javaneseRole: 'Garap · Lyrical Breath Ornament',
    category: 'Strings & Winds',
    origin: 'Sunda, Java, Bali',
    material: 'Thin-walled bamboo (tamiang) with rattan ring',
    tuning: '4–6 finger holes matched to Sléndro / Pélog',
    summary: 'End-blown bamboo ring flute whose airy, singing phrases float freely above the percussive bronze texture.',
    description:
      'In Sundanese Gamelan Degung and Central Javanese soft-style pieces, the Suling adds human breath and fluid pitch bends (luk) that bridge the metallic strikes of bronze bars and kettles.',
    technique:
      'Air is directed across a thin rattan band tied near the mouthpiece; players use circular breathing in Sundanese and Balinese traditions for unbroken, sweeping melodies.',
    svgType: 'suling',
    soundKey: 'suling',
  },
];

export interface HistoryEpoch {
  period: string;
  title: string;
  location: string;
  summary: string;
  detail: string;
}

export const HISTORY_EPOCHS: HistoryEpoch[] = [
  {
    period: '8th – 9th Century',
    title: 'Borobudur & Prambanan Stone Reliefs',
    location: 'Central Java · Mataram Kingdom',
    summary: 'Earliest iconographic records of bronze metallophones, hand drums, flutes, and lutes carved into temple walls.',
    detail:
      'Stone bas-reliefs at Borobudur Temple depict early ensembles combining xylophones, cymbals, kendhang drums, and arched harps—demonstrating indigenous bronze metallurgy predating Indian musical treatises.',
  },
  {
    period: '13th – 15th Century',
    title: 'Majapahit Bronze Standardization',
    location: 'East Java · Trowulan & Bali',
    summary: 'Royal workshops perfected high-tin perunggu bronze casting, forging large hanging gongs and saron racks.',
    detail:
      'Mentioned in the Kakawin Nagarakretagama (1365), gamelan accompanied court ceremonies, martial processions, and sacred dances. As Majapahit influence waned, artisans migrated to Bali, seeding distinct Balinese styles.',
  },
  {
    period: '16th – 18th Century',
    title: 'Walisongo & Royal Keraton Courts',
    location: 'Demak, Surakarta & Yogyakarta',
    summary: 'Islamic scholars adapted gamelan for spiritual outreach, while Mataram palaces refined Sekaten and soft court ensembles.',
    detail:
      'Sunan Kalijaga and Sunan Bonang integrated gamelan into Wayang Kulit shadow puppetry and Sekaten festivals. Following the 1755 division of Mataram, Surakarta and Yogyakarta cultivated subtle differences in tuning and style.',
  },
  {
    period: 'Early 20th Century',
    title: 'The Balinese Gong Kebyar Revolution',
    location: 'North & South Bali',
    summary: 'Explosive tempo shifts, shimmering paired ombak tuning, and virtuosic interlocking kotekan patterns reshaped Balinese music.',
    detail:
      'Emerging in Buleleng around 1915, Gong Kebyar (“to flare open like a flower”) melted older bronze ensembles into fast, dramatic orchestras capable of lightning-quick dynamic contrasts.',
  },
  {
    period: 'December 2021',
    title: 'UNESCO Intangible Cultural Heritage',
    location: 'Global Cultural Recognition',
    summary: 'Officially inscribed by UNESCO, honoring gamelan’s communal philosophy of gotong royong (mutual harmony).',
    detail:
      'Today gamelan thrives across Indonesia’s royal courts, village banjars, conservatories (ISI Surakarta, ISI Denpasar), and hundreds of community and university ensembles worldwide.',
  },
];

export interface RegionalType {
  id: string;
  name: string;
  region: string;
  character: string;
  tuningFocus: string;
  signatureInstruments: string;
  description: string;
}

export const REGIONAL_TYPES: RegionalType[] = [
  {
    id: 'javanese',
    name: 'Gamelan Jawa (Keraton)',
    region: 'Central & East Java',
    character: 'Contemplative, layered, meditative flow with slow-to-fast irama shifts.',
    tuningFocus: 'Double ensemble: full Sléndro and Pélog sets back-to-back.',
    signatureInstruments: 'Saron, Bonang, Gendèr, Rebab, Pesindhèn vocalists, Gong Ageng.',
    description:
      'Developed in the palaces of Surakarta and Yogyakarta, Javanese gamelan prioritizes balanced blend (ngembyang) where no single soloist overpowers the collective weave.',
  },
  {
    id: 'balinese',
    name: 'Gamelan Gong Kebyar',
    region: 'Bali',
    character: 'Fiery, kinetic, dramatic dynamic swells and rapid interlocking rhythms.',
    tuningFocus: '5-tone Pélog Selisir with paired pengumbang/pengisep ombak shimmer.',
    signatureInstruments: 'Gangsa metallophones, Reyong 12-kettle row, Ceng-ceng cymbals, Kendhang.',
    description:
      'Every metallophone key is cast in slightly detuned pairs (~5–8 Hz apart), creating an acoustic shimmer that fills temple courtyards during ceremonies and dances.',
  },
  {
    id: 'sundanese',
    name: 'Gamelan Degung',
    region: 'West Java (Sunda)',
    character: 'Lyrical, intimate, pastoral warmth anchored by bamboo flute.',
    tuningFocus: 'Distinctive 5-tone Pélog Degung mode.',
    signatureInstruments: 'Saron Panerus, Bonang Degung, Jengglong, Suling Sunda, Kendang.',
    description:
      'Originating in the noble courts of West Java, Degung blends bronze percussion with expressive Suling bamboo ornamentation, widely cherished at weddings and cultural gatherings.',
  },
  {
    id: 'banyuwangi',
    name: 'Gamelan Gandrung / Angklung',
    region: 'East Java (Osing Banyuwangi)',
    character: 'Crisp, upbeat, syncopated rhythms accompanying folk dance.',
    tuningFocus: 'Bright Sléndro-derived local tuning.',
    signatureInstruments: 'Kluncing triangle, Saron, Slenthem, Angklung bamboo tubes, Kendhang.',
    description:
      'Bridging East Javanese and Balinese coastal sensibilities, Banyuwangi gamelan pulses with energetic drumming and agile saron motifs.',
  },
];

export interface TraditionalPattern {
  id: string;
  name: string;
  form: string;
  scale: ScaleType;
  style: 'javanese' | 'balinese';
  defaultBpm: number;
  description: string;
  /** 16-beat array: note cipher ('1','2','3','5','6','1̇','7','4', or '.') */
  balungan: string[];
  bonang: string[];
  kenongBeats: number[];
  kempulBeats: number[];
  gongBeats: number[];
  kendhangPattern: ('dhung' | 'tak' | 'ketipung' | '.')[];
}

export const TRADITIONAL_PATTERNS: TraditionalPattern[] = [
  {
    id: 'ricik-ricik',
    name: 'Lancaran Ricik-Ricik',
    form: 'Lancaran · 16-Beat Cycle',
    scale: 'slendro',
    style: 'javanese',
    defaultBpm: 92,
    description:
      'A classic introductory Sléndro piece evoking gentle flowing water. Ideal for hearing how Kenong, Kempul, and Gong Ageng frame the Balungan melody.',
    balungan: ['3', '5', '6', '5', '3', '5', '6', '5', '6', '5', '3', '2', '3', '5', '6', '1̇'],
    bonang: ['.', '5', '.', '5', '.', '5', '.', '5', '.', '5', '.', '2', '.', '5', '.', '1̇'],
    kenongBeats: [3, 7, 11, 15],
    kempulBeats: [1, 5, 9, 13],
    gongBeats: [15],
    kendhangPattern: ['dhung', '.', 'tak', '.', 'dhung', '.', 'tak', 'ketipung', 'dhung', '.', 'tak', '.', 'dhung', 'tak', 'dhung', '.'],
  },
  {
    id: 'kebyar-cycle',
    name: 'Tari Kebyar Pulse',
    form: 'Balinese Ostinato · 16-Beat Cycle',
    scale: 'pelog',
    style: 'balinese',
    defaultBpm: 122,
    description:
      'Showcases the shimmering paired-tuning ombak of Balinese Pélog with energetic syncopated Reyong/Bonang accents and driving Kendhang.',
    balungan: ['1', '3', '4', '5', '7', '5', '4', '3', '1', '2', '4', '5', '7', '6', '4', '1'],
    bonang: ['1', '.', '4', '5', '7', '.', '4', '.', '1', '.', '4', '5', '7', '.', '4', '1'],
    kenongBeats: [3, 7, 11, 15],
    kempulBeats: [2, 6, 10, 14],
    gongBeats: [15],
    kendhangPattern: ['dhung', 'tak', 'ketipung', 'tak', 'dhung', 'tak', 'dhung', 'tak', 'dhung', 'tak', 'ketipung', 'tak', 'dhung', 'tak', 'dhung', 'dhung'],
  },
  {
    id: 'wilujeng',
    name: 'Ladrang Wilujeng',
    form: 'Ladrang · Court Greeting (Condensed)',
    scale: 'pelog',
    style: 'javanese',
    defaultBpm: 76,
    description:
      'Meaning “well-being” or “safety”, this noble Pélog court composition creates calm poise with spacious Kenong punctuation and flowing Bonang lines.',
    balungan: ['2', '1', '2', '3', '2', '1', '2', '6', '3', '5', '6', '5', '3', '2', '1', '6'],
    bonang: ['.', '1', '.', '3', '.', '1', '.', '6', '.', '5', '.', '5', '.', '2', '.', '6'],
    kenongBeats: [3, 7, 11, 15],
    kempulBeats: [5, 9, 13],
    gongBeats: [15],
    kendhangPattern: ['dhung', '.', '.', 'tak', '.', 'dhung', '.', 'tak', 'dhung', '.', 'ketipung', 'tak', '.', 'dhung', 'tak', '.'],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  region: 'Java' | 'Bali' | 'Sunda' | 'Contemporary';
  year: string;
  location: string;
  caption: string;
  context: string;
  image?: string;
  soundDemo: 'gong' | 'slendro' | 'pelog' | 'kendhang';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'pendopo-keraton',
    title: 'Twilight Rehearsal in a Teakwood Pendopo',
    region: 'Java',
    year: 'Traditional Court Practice',
    location: 'Surakarta & Yogyakarta, Central Java',
    caption: 'Fig. 1 — Full bronze gamelan orchestra seated beneath carved joglo rafters.',
    context:
      'The open-walled pendopo serves as a natural acoustic shell. Its timber roof absorbs harsh high frequencies while letting the deep bronze fundamentals of the Gong Ageng and Slenthem resonate outward across the courtyard.',
    image: ASSETS.heroPendopo,
    soundDemo: 'slendro',
  },
  {
    id: 'gong-kebyar-temple',
    title: 'Gong Kebyar Temple Courtyard Performance',
    region: 'Bali',
    year: 'Odalan Ceremony',
    location: 'Ubud & Gianyar, Bali',
    caption: 'Fig. 2 — Balinese musicians performing synchronized interlocking phrases under temple lanterns.',
    context:
      'During sacred temple anniversaries (Odalan), community banjar musicians perform for hours, coordinating complex visual cues with the lead kendhang drummer and dancer movements.',
    image: ASSETS.balinesePerformance,
    soundDemo: 'pelog',
  },
  {
    id: 'pandhe-gong-forge',
    title: 'The Sacred Forge of the Gong Ageng',
    region: 'Java',
    year: 'Craftsmanship Archive',
    location: 'Bekonang & Bogor Heritage Forges',
    caption: 'Fig. 3 — Hand-hammered perunggu bronze suspended from a carved naga dragon rack (gayor).',
    context:
      'Forging a single Gong Ageng requires a coordinated team of master smiths heating and hammering molten copper-tin alloy dozens of times before fine-tuning the boss to vibrate with an unmistakable ombak wave.',
    image: ASSETS.gongAgeng,
    soundDemo: 'gong',
  },
  {
    id: 'wayang-accompaniment',
    title: 'Wayang Kulit Shadow Puppetry Orchestra',
    region: 'Java',
    year: 'All-Night Epic Performance',
    location: 'Java & Madura',
    caption: 'Fig. 4 — Saron, Gendèr, and Kendhang responding instantaneously to the Dhalang puppeteer.',
    context:
      'From dusk until dawn, the gamelan shifts seamlessly between dramatic battle music (Sampak/Srepegan) and meditative mood chants (Sulukan) cued solely by wooden mallet taps from the Dhalang.',
    image: ASSETS.saronBarung,
    soundDemo: 'kendhang',
  },
  {
    id: 'degung-bamboo-court',
    title: 'Sundanese Degung & Bamboo Suling Ensemble',
    region: 'Sunda',
    year: 'West Javanese Heritage',
    location: 'Bandung & Cianjur, West Java',
    caption: 'Fig. 5 — Compact bronze bonang kettles paired with lyrical end-blown bamboo flutes.',
    context:
      'Sundanese Gamelan Degung streamlines the orchestra into five-tone Pélog melodies, spotlighting the tender breath phrases of the Suling flute and rhythmic Jengglong bass gongs.',
    image: ASSETS.bonangBarung,
    soundDemo: 'pelog',
  },
  {
    id: 'global-conservatory',
    title: 'Contemporary & Global Gamelan Dialogues',
    region: 'Contemporary',
    year: '20th – 21st Century',
    location: 'Indonesia, Europe & North America',
    caption: 'Fig. 6 — Modern composers writing cross-cultural works for traditional Indonesian bronze ensembles.',
    context:
      'From Claude Debussy’s 1889 Paris Exposition inspiration to contemporary Indonesian composers like Rahayu Supanggah and I Wayan Sadra, gamelan continues to inspire experimental, film, and electronic music.',
    image: ASSETS.kendhangDrums,
    soundDemo: 'slendro',
  },
];

export interface QuizQuestion {
  id: string;
  category: 'History' | 'Instruments' | 'Scales & Rhythm' | 'Ear Training';
  question: string;
  audioCue?: {
    label: string;
    action: 'gong' | 'saron-slendro' | 'saron-pelog' | 'kendhang' | 'bonang';
  };
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Instruments',
    question: 'Which massive hanging instrument marks the end and renewal of every complete rhythmic cycle (gongan)?',
    options: ['Saron Peking', 'Gong Ageng', 'Suling Bambu', 'Bonang Panerus'],
    correctIndex: 1,
    explanation:
      'The Gong Ageng is the largest and lowest-pitched gong in the ensemble. Its deep, slow-pulsing tone signals the completion of a full cycle (gongan).',
  },
  {
    id: 'q2',
    category: 'Ear Training',
    question: 'Listen to this solo instrument clip. Which gamelan instrument is producing this sound?',
    audioCue: {
      label: 'Play Instrument Clip',
      action: 'gong',
    },
    options: ['Kendhang Ciblon', 'Saron Barung', 'Gong Ageng', 'Suling'],
    correctIndex: 2,
    explanation:
      'That deep ~64 Hz fundamental with a slow, breathing amplitude pulse (ombak) is the unmistakable signature of the Gong Ageng.',
  },
  {
    id: 'q3',
    category: 'Scales & Rhythm',
    question: 'How many tones per octave does the traditional Javanese Sléndro scale contain?',
    options: ['5 nearly equidistant tones', '7 asymmetric tones', '12 equal semitones', '4 pentatonic tones'],
    correctIndex: 0,
    explanation:
      'Sléndro has 5 tones per octave (notated 1, 2, 3, 5, 6 in Kepatihan cipher) spaced at roughly 240 cents apart—distinct from Western equal temperament.',
  },
  {
    id: 'q4',
    category: 'Instruments',
    question: 'Who acts as the audible "conductor" of a gamelan orchestra, signaling tempo shifts (irama) and stops?',
    options: ['The Gong Ageng player', 'The Kendhang drummer', 'The Suling flutist', 'The Kenong player'],
    correctIndex: 1,
    explanation:
      'The Kendhang player directs tempo accelerations, decelerations, and sudden ensemble stops using bare-hand drum strokes heard clearly by every musician.',
  },
  {
    id: 'q5',
    category: 'Ear Training',
    question: 'Listen carefully to this five-note ascending scale. Which Indonesian tuning system is playing?',
    audioCue: {
      label: 'Play Scale Sample',
      action: 'saron-slendro',
    },
    options: ['Pélog (7-tone asymmetric)', 'Sléndro (5-tone equidistant)', 'Western Major Scale', 'Chromatic 12-TET'],
    correctIndex: 1,
    explanation:
      'You heard the balanced, open five-note spacing of Sléndro (1–2–3–5–6), known for its serene and joyful character.',
  },
  {
    id: 'q6',
    category: 'History',
    question: 'Where do the earliest visual stone carvings of Indonesian bronze percussion and drums appear?',
    options: [
      '8th-century Borobudur Temple reliefs',
      '19th-century Colonial Batavia halls',
      '16th-century Spice Island forts',
      '20th-century Denpasar conservatories',
    ],
    correctIndex: 0,
    explanation:
      'The 8th–9th century reliefs of Borobudur and Prambanan in Central Java preserve the earliest carved depictions of Indonesian gamelan-like ensembles.',
  },
  {
    id: 'q7',
    category: 'Instruments',
    question: 'What special left-hand technique must a Saron player perform immediately as the next bronze key is struck?',
    options: [
      'Plucking the wooden frame',
      'Damping (mithet) the previous vibrating bar',
      'Tuning the bamboo resonator',
      'Spinning the mallet in mid-air',
    ],
    correctIndex: 1,
    explanation:
      'Without damping (mithet) with thumb and forefinger, overlapping bronze bars would blur together into discordant noise instead of a crisp nuclear melody (balungan).',
  },
  {
    id: 'q8',
    category: 'Scales & Rhythm',
    question: 'What acoustic effect creates the shimmering, vibrant pulse in Balinese Gong Kebyar metallophones?',
    options: [
      'Electric guitar amplifiers',
      'Paired instruments tuned slightly apart (ombak)',
      'Hollow plastic keys',
      'Playing underwater',
    ],
    correctIndex: 1,
    explanation:
      'Balinese instruments are built in pairs—pengumbang (lower) and pengisep (higher)—tuned ~5–8 Hz apart so acoustic interference produces a glowing acoustic wave called ombak.',
  },
];
