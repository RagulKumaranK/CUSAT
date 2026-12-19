import type { TopicStudyNote } from '../../types';

export const STUDY_NOTES_M05_M08: Record<string, TopicStudyNote> = {
  M05T01: {
    topicId: 'M05T01',
    definitions: [
      { term: 'Motile Aeromonas Septicaemia (MAS)', meaning: 'Ulcerative/haemorrhagic bacterial disease in freshwater fish caused by Aeromonas hydrophila.' },
      { term: 'Vibriosis', meaning: 'Major marine/brackishwater bacterial disease (Vibrio harveyi, V. anguillarum) causing luminescent vibriosis in shrimp hatcheries.' },
      { term: 'WSSV (White Spot Syndrome Virus)', meaning: 'Highly contagious dsDNA Nimaviridae virus causing white spots on carapace and up to 100% mortality in shrimp within 3–10 days.' },
    ],
    coreConcepts: [
      'Columnaris disease (Flavobacterium columnare) causes "saddleback" lesions and gill necrosis in warmwater fish.',
      'Edwardsiellosis (Edwardsiella tarda) causes emphysematous putrefactive disease in catfishes/carps and is zoonotic.',
      'Viral diseases in fish: KHV (Koi Herpesvirus), TiLV (Tilapia Lake Virus), VNN/VER (Viral Nervous Necrosis, Betanodavirus).',
      'Viral diseases in shrimp: WSSV, IHHNV (runt deformity), MBV (Monodon Baculovirus — tetrahedral occlusion bodies), YHV, TSV.',
    ],
    thanglishNote:
      'Freshwater meen-la Aeromonas hydrophila vantha body-la red ulcers (MAS) varum. Eral (shrimp)-la romba dangerous virus WSSV (White Spot) — carapace-la vellai pulli vanthu 3–7 naal-la full pond kaali aagidum. Hatchery-la Vibrio harveyi irutula minnum (luminescent).',
    scientificNames: [
      { name: 'Aeromonas hydrophila', common: 'Causes MAS / Dropsy / Red-fin disease in carps' },
      { name: 'Flavobacterium columnare', common: 'Causes Columnaris (saddleback) disease' },
      { name: 'Vibrio harveyi', common: 'Causes luminescent vibriosis in shrimp larvae' },
      { name: 'Renibacterium salmoninarum', common: 'Causes Bacterial Kidney Disease (BKD) in salmonids' },
    ],
    comparisonTable: {
      headers: ['Disease', 'Pathogen Type', 'Key Sign'],
      rows: [
        ['MAS / Dropsy', 'Bacteria (Aeromonas hydrophila)', 'Swollen belly, haemorrhagic ulcers'],
        ['Columnaris', 'Bacteria (Flavobacterium columnare)', 'Saddle-shaped pale lesion on back'],
        ['White Spot (WSSV)', 'dsDNA Virus', 'White calcified spots on shrimp carapace'],
        ['Luminescent Vibriosis', 'Bacteria (Vibrio harveyi)', 'Glowing larvae in dark hatchery tanks'],
      ],
    },
    keyFacts: [
      'Antibiotics cannot cure viral diseases; biosecurity, SPF stocks, and PCR screening are essential.',
      'Streptococcus agalactiae / S. iniae cause exophthalmia ("pop-eye") and erratic swimming in tilapia.',
      'EHP (Enterocytozoon hepatopenaei) is a microsporidian parasite causing severe growth retardation in L. vannamei.',
    ],
    pyqConcepts: [
      'Causative agent of Columnaris, MAS, and Luminescent Vibriosis.',
      'WSSV genome (dsDNA) and MBV tetrahedral occlusion bodies.',
      'Difference between bacterial (treatable with antibiotics) and viral diseases.',
    ],
    quickRevision: [
      'Aeromonas hydrophila = MAS/Dropsy; Flavobacterium = Columnaris.',
      'WSSV = dsDNA virus, white spots on carapace.',
      'Vibrio harveyi = luminescent shrimp larvae.',
    ],
  },
  M05T02: {
    topicId: 'M05T02',
    definitions: [
      { term: 'Ich (White Spot Disease of Finfish)', meaning: 'Ciliate protozoan infection by Ichthyophthirius multifiliis causing salt-like white cysts on skin/gills.' },
      { term: 'Argulosis (Fish Louse)', meaning: 'Crustacean ectoparasite (Argulus spp.) that pierces skin and sucks blood, causing secondary infections.' },
      { term: 'EUS (Epizootic Ulcerative Syndrome)', meaning: 'Seasonal ulcerative disease primarily caused by the oomycete fungus Aphanomyces invadans.' },
    ],
    coreConcepts: [
      'Protozoan parasites: Ichthyophthirius multifiliis (freshwater Ich), Cryptocaryon irritans (marine Ich), Trichodina (saucer-shaped ciliate), Myxobolus (whirling disease).',
      'Monogenean trematodes (Dactylogyrus — gill fluke, oviparous; Gyrodactylus — skin fluke, viviparous) have direct life cycles.',
      'Crustacean parasites: Argulus (fish louse), Lernaea (anchor worm), Ergasilus (gill maggot).',
      'Fungal/Oomycete infections: Saprolegnia parasitica (cotton-wool growth on eggs/wounds) and Aphanomyces invadans (EUS).',
    ],
    thanglishNote:
      'Meen mela uppu maari chinna white spots iruntha athu "Ich" (Ichthyophthirius) protozoan. Panju maari white growth iruntha Saprolegnia fungus. Meen-la ottikkittu ratham kudikkira poochi Argulus (fish louse).',
    scientificNames: [
      { name: 'Ichthyophthirius multifiliis', common: 'Freshwater Ich / White spot ciliate' },
      { name: 'Aphanomyces invadans', common: 'Primary oomycete pathogen of EUS' },
      { name: 'Saprolegnia parasitica', common: 'Cotton-wool water mould on fish & eggs' },
      { name: 'Argulus siamensis', common: 'Common Indian fish louse (crustacean)' },
      { name: 'Lernaea cyprinacea', common: 'Anchor worm (copepod parasite)' },
    ],
    comparisonTable: {
      headers: ['Parasite', 'Group', 'Target / Key Feature'],
      rows: [
        ['Dactylogyrus', 'Monogenean', 'Gills; lays eggs (oviparous), 4 eye spots'],
        ['Gyrodactylus', 'Monogenean', 'Skin/fins; gives birth to live young (viviparous)'],
        ['Argulus', 'Branchiuran crustacean', 'Skin; flattened disc with suckers ("fish louse")'],
        ['Lernaea', 'Copepod crustacean', 'Muscle/skin; Y-shaped anchor head'],
      ],
    },
    keyFacts: [
      'Malachite green is banned in food-fish aquaculture; formalin, salt (NaCl), or KMnO₄ are used instead for ectoparasites.',
      'Dactylogyrus = gill fluke (egg-laying); Gyrodactylus = skin fluke (live-bearing).',
      'EUS outbreaks typically occur during winter / post-monsoon when water temperature drops.',
    ],
    pyqConcepts: [
      'Causative agent of EUS (Aphanomyces invadans) and Ich (Ichthyophthirius).',
      'Dactylogyrus vs Gyrodactylus (oviparous vs viviparous).',
      'Common names: Argulus (fish louse), Lernaea (anchor worm).',
    ],
    quickRevision: [
      'EUS = Aphanomyces invadans; Cotton-wool = Saprolegnia.',
      'Ich = Ichthyophthirius; Fish louse = Argulus; Anchor worm = Lernaea.',
      'Dactylogyrus = gill fluke (eggs); Gyrodactylus = skin fluke (live).',
    ],
  },
  M05T03: {
    topicId: 'M05T03',
    definitions: [
      { term: 'IgM (Immunoglobulin M)', meaning: 'Primary systemic antibody in teleost fishes (tetrameric in teleosts, pentameric in mammals).' },
      { term: 'Immunostimulants', meaning: 'Substances (e.g., β-glucan, levamisole, vitamin C) that enhance non-specific (innate) immunity.' },
      { term: 'PCR & ELISA', meaning: 'Molecular (DNA/RNA amplification) and serological (antibody-antigen) diagnostic tools for rapid pathogen detection.' },
    ],
    coreConcepts: [
      'Fish rely heavily on innate (non-specific) immunity: skin mucus, lysozyme, complement system, macrophages, and phagocytes.',
      'Adaptive immunity in fish is slower and temperature-dependent; teleosts lack bone marrow and lymph nodes — the head kidney (anterior kidney/pronephros) and spleen are the main lymphoid organs.',
      'Shrimp/crustaceans lack adaptive immunity (no antibodies/T-cells); they rely entirely on innate immunity (prophenoloxidase / proPO system, haemocytes, antimicrobial peptides).',
      'Vaccines (killed, attenuated, DNA) can be delivered by injection, immersion (bath), or oral routes.',
    ],
    thanglishNote:
      'Meenukku bone marrow & lymph nodes kidaiyathu — athukku pathila Head Kidney (anterior kidney) & Spleen than main immune organs. Teleost fish-la IgM tetramer-aa irukkum. Eral-ku antibodies-e kidaiyathu; innate proPO system mattum than.',
    keyFacts: [
      'Main lymphoid organs in teleosts: Thymus, Head Kidney (pronephros), and Spleen.',
      'Teleost IgM is a tetramer (4 monomers); IgD and IgT/IgZ (mucosal immunity) also exist.',
      'Haemolymph clotting and melanization (proPO cascade) are key crustacean defences.',
    ],
    pyqConcepts: [
      'Major lymphoid organ in teleost fish (head kidney / pronephros).',
      'Structure of teleost IgM (tetrameric) and absence of adaptive antibodies in shrimp.',
      'Use of β-glucan as immunostimulant and PCR for WSSV diagnosis.',
    ],
    quickRevision: [
      'Teleost lymphoid organ = Head kidney + Spleen + Thymus.',
      'Teleost IgM = Tetramer; IgT = mucosal.',
      'Shrimp = NO antibodies; uses proPO innate system.',
    ],
  },
  M05T04: {
    topicId: 'M05T04',
    definitions: [
      { term: 'LC₅₀ (Median Lethal Concentration)', meaning: 'Concentration of a toxicant in water that kills 50% of test organisms within a fixed time (e.g., 96-h LC₅₀).' },
      { term: 'Bioaccumulation vs Biomagnification', meaning: 'Uptake/retention of toxicant in one organism vs increasing concentration up trophic levels of a food chain.' },
      { term: 'Probiotics', meaning: 'Live beneficial microbes (e.g., Bacillus, Lactobacillus) added to water or feed to outcompete pathogens and improve water/gut health.' },
    ],
    coreConcepts: [
      'Heavy metals (Hg, Cd, Pb, As) and pesticides (organochlorines like DDT, organophosphates) cause gill damage, neurotoxicity, and biomagnification.',
      'Minamata disease was caused by methylmercury poisoning through contaminated fish/shellfish in Japan; Itai-itai by Cadmium.',
      'Common pond therapeutics: Potassium permanganate (KMnO₄, 2–4 ppm), Formalin (15–25 ppm), Salt (NaCl 1–3% dip), CuSO₄ (algaecide, toxic in soft water).',
      'Withdrawal period must be observed before harvesting treated fish so drug residues fall below MRL (Maximum Residue Limit).',
    ],
    thanglishNote:
      '96-hour LC₅₀-na oru chemical 96 mani nerathula 50% meen-a konnudum concentration. Kadal-la mercury (Hg) sethu meen vazhiya manushangalku vantha disease Minamata. Farm-la bacteria control panna antibiotics-ku pathila probiotics (Bacillus) use panrathu safe.',
    comparisonTable: {
      headers: ['Chemical / Drug', 'Primary Use', 'Precaution'],
      rows: [
        ['KMnO₄', 'External parasites, organic load reducer', 'Avoid overdose in clear/low-organic water'],
        ['Formalin', 'Ectoparasites (Ich, flukes)', 'Depletes Dissolved Oxygen; aerate well'],
        ['CuSO₄', 'Algaecide / external protozoans', 'Highly toxic in low-alkalinity (<50 ppm) water'],
        ['Oxytetracycline', 'Systemic bacterial infections', 'Follow withdrawal period; risk of AMR'],
      ],
    },
    keyFacts: [
      'Chloramphenicol and Nitrofurans are strictly banned in aquaculture (zero tolerance in seafood exports).',
      'Minamata = Methylmercury (Hg); Itai-itai = Cadmium (Cd).',
      'Probit analysis is used to calculate 96-h LC₅₀ from toxicity bioassay data.',
    ],
    pyqConcepts: [
      'Definition of 96-h LC₅₀ and bioaccumulation vs biomagnification.',
      'Minamata disease (methylmercury) and banned aquaculture antibiotics.',
      'Role of probiotics in aquaculture and formalin effect on DO.',
    ],
    quickRevision: [
      'LC₅₀ = 50% mortality concentration (usually 96 h).',
      'Minamata = Methylmercury; Itai-itai = Cadmium.',
      'Chloramphenicol & Nitrofurans = Banned in aquaculture.',
    ],
  },
  M06T01: {
    topicId: 'M06T01',
    definitions: [
      { term: 'Chondrichthyes vs Osteichthyes', meaning: 'Cartilaginous fishes (sharks, rays, skates; placoid scales) vs Bony fishes (teleosts; cycloid/ctenoid scales, operculum).' },
      { term: 'Agnatha', meaning: 'Jawless fishes (lampreys and hagfishes; lack paired fins and jaws).' },
      { term: 'Binomial Nomenclature', meaning: 'Two-part scientific naming system (Genus species) introduced by Carl Linnaeus.' },
    ],
    coreConcepts: [
      'Elasmobranchs (sharks, rays) have cartilaginous skeleton, 5–7 naked gill slits (no operculum), placoid scales, spiral valve in intestine, and urea retention for osmoregulation.',
      'Teleosts (bony fishes) have bony skeleton, 4 pairs of gills covered by an operculum, swim bladder (usually), and homocercal tail.',
      'Dipnoi (lungfishes: Protopterus, Lepidosiren, Neoceratodus) have both gills and lungs.',
      'Latimeria chalumnae (Coelacanth) is a famous "living fossil" lobe-finned fish (Sarcopterygii).',
    ],
    thanglishNote:
      'Meen-la rendu periya group: Chondrichthyes (shark/ray — cartilage elumbu, operculum illa, placoid scales) & Osteichthyes (normal bony fish — operculum irukkum, cycloid/ctenoid scales). Jaw illatha fish Agnatha (Lamprey). Living fossil-na Coelacanth (Latimeria).',
    scientificNames: [
      { name: 'Rastrelliger kanagurta', common: 'Indian mackerel' },
      { name: 'Sardinella longiceps', common: 'Indian oil sardine' },
      { name: 'Harpadon nehereus', common: 'Bombay duck' },
      { name: 'Katsuwonus pelamis / Thunnus albacares', common: 'Skipjack tuna / Yellowfin tuna' },
      { name: 'Scoliodon laticaudus', common: 'Spadenose shark' },
      { name: 'Latimeria chalumnae', common: 'Coelacanth (living fossil)' },
    ],
    comparisonTable: {
      headers: ['Feature', 'Chondrichthyes (Sharks/Rays)', 'Osteichthyes (Bony Fish)'],
      rows: [
        ['Skeleton', 'Cartilaginous', 'Bony'],
        ['Gill cover', 'Absent (5–7 naked gill slits)', 'Present (Operculum)'],
        ['Scales', 'Placoid (tooth-like)', 'Cycloid / Ctenoid / Ganoid'],
        ['Tail fin', 'Heterocercal', 'Homocercal (mostly)'],
        ['Swim bladder', 'Absent (buoyancy via squalene liver)', 'Usually present'],
      ],
    },
    keyFacts: [
      'State fish of Kerala: Karimeen (Pearlspot — Etroplus suratensis).',
      'National fish of India (unofficial/popularly cited in exams): Indian mackerel (Rastrelliger kanagurta); Gangetic dolphin is National Aquatic Animal.',
      'Scoliodon is viviparous; Echeneis (suckerfish) has dorsal fin modified into a cephalic sucker.',
    ],
    pyqConcepts: [
      'Differences between Chondrichthyes and Osteichthyes.',
      'Scientific names of major Indian marine & freshwater fishes (Sardine, Mackerel, Bombay duck, IMCs, Karimeen).',
      'Living fossil (Latimeria) and lungfishes (Dipnoi).',
    ],
    quickRevision: [
      'Sharks = Chondrichthyes (placoid, no operculum, heterocercal).',
      'Bony fish = Osteichthyes (operculum, swim bladder, homocercal).',
      'Kerala State Fish = Etroplus suratensis (Karimeen).',
    ],
  },
  M06T02: {
    topicId: 'M06T02',
    definitions: [
      { term: 'Decapoda', meaning: 'Crustacean order with 10 walking legs (5 pairs of pereiopods): shrimps, prawns, crabs, lobsters.' },
      { term: 'Radula', meaning: 'Chitinous toothed ribbon in molluscs (gastropods, cephalopods) used for rasping/feeding (absent in bivalves).' },
      { term: 'Byssus Threads', meaning: 'Tough proteinaceous fibres secreted by mussels (Perna viridis) to attach to rocks.' },
    ],
    coreConcepts: [
      'Penaeid shrimp vs Caridean prawn: Penaeids have 2nd abdominal pleura NOT overlapping the 1st, and release eggs freely into water; Carideans (Macrobrachium) have 2nd pleura overlapping 1st & 3rd, and carry eggs on pleopods.',
      'Mollusca classes: Bivalvia (2 shells, filter feeders, no radula — mussels, oysters, clams), Gastropoda (single coiled shell, torsion — Trochus, Turbinella/chank), Cephalopoda (internal/absent shell, tentacles, ink sac — squid, cuttlefish, octopus).',
      'Echinoderms (sea cucumber Holothuria, sea urchin, starfish) have water vascular system with tube feet.',
    ],
    thanglishNote:
      'Shellfish-la rendu main groups: Crustaceans (eral, nandu, lobster — 10 kaal Decapoda) & Molluscs (chippi, kanava, octopus). Penaeid eral-la 2nd body segment 1st-a overlap pannathu; Macrobrachium-la overlap pannum. Bivalves-la radula kidaiyathu.',
    scientificNames: [
      { name: 'Panulirus homarus', common: 'Scalloped spiny lobster' },
      { name: 'Portunus pelagicus / P. sanguinolentus', common: 'Blue swimmer / Three-spot swimming crab' },
      { name: 'Sepia pharaonis', common: 'Pharaoh cuttlefish (has internal cuttlebone)' },
      { name: 'Uroteuthis (Loligo) duvauceli', common: 'Indian squid (has chitinous gladius/pen)' },
      { name: 'Villorita cyprinoides', common: 'Black clam (Kerala backwaters)' },
    ],
    comparisonTable: {
      headers: ['Cephalopod', 'Arms + Tentacles', 'Internal Shell'],
      rows: [
        ['Squid (Loligo)', '8 arms + 2 tentacles (10)', 'Chitinous pen (gladius)'],
        ['Cuttlefish (Sepia)', '8 arms + 2 tentacles (10)', 'Calcareous cuttlebone'],
        ['Octopus', '8 arms only', 'Absent'],
      ],
    },
    keyFacts: [
      'Crustaceans have haemocyanin (copper-based, blue blood) for oxygen transport.',
      'Sepia has a calcareous cuttlebone; Loligo (squid) has a transparent chitinous pen; Octopus has no shell.',
      'Sacred chank (Turbinella pyrum) is a commercially important marine gastropod in Tamil Nadu/Kerala.',
    ],
    pyqConcepts: [
      'Penaeid vs Caridean (Macrobrachium) abdominal pleura overlap.',
      'Squid vs Cuttlefish vs Octopus internal shell & tentacle count.',
      'Blood pigment in crustaceans/molluscs (Haemocyanin — Copper).',
    ],
    quickRevision: [
      'Penaeid: 2nd pleura does NOT overlap 1st; Caridean: overlaps 1st & 3rd.',
      'Squid = pen; Cuttlefish = cuttlebone; Octopus = 8 arms, no shell.',
      'Haemocyanin contains Copper (Cu); Bivalves lack radula.',
    ],
  },
  M06T03: {
    topicId: 'M06T03',
    definitions: [
      { term: 'Lateral Line System', meaning: 'Sensory canal system with neuromast hair cells along the flank that detects water vibrations and pressure changes.' },
      { term: 'Swim Bladder (Air Bladder)', meaning: 'Gas-filled hydrostatic organ for buoyancy; Physostomous (connected to gut via pneumatic duct) vs Physoclistous (closed).' },
      { term: 'Weberian Ossicles', meaning: 'Chain of 4 small bones connecting swim bladder to inner ear in Ostariophysi (carps, catfishes) for enhanced hearing.' },
    ],
    coreConcepts: [
      'Fish heart is 2-chambered (1 atrium + 1 ventricle) + sinus venosus + bulbus/conus arteriosus; single circulation (venous heart — pumps only deoxygenated blood to gills).',
      'Gill structure: Gill arch supports gill rakers (filtering/protecting) on the inside and gill filaments with secondary lamellae (gas exchange) on the outside.',
      'Counter-current exchange in gills: blood flows opposite to water across lamellae, maximizing O₂ uptake (~80%+ efficiency).',
      'Accessory respiratory organs: Labyrinth organ (Anabas), Dendritic/arborescent organ (Clarias), Tubular air sac (Heteropneustes).',
    ],
    thanglishNote:
      'Meen heart-la 2 chambers (1 auricle, 1 ventricle) mattum than — athu deoxygenated blood-a gills-ku anuppum (single circulation). Gills-la thanniyum blood-um ethir ethir direction-la pogum (counter-current), athunala oxygen nalla absorb aagum. Carps-la Weberian ossicles hearing-ku help pannum.',
    comparisonTable: {
      headers: ['Fin / Organ', 'Main Function'],
      rows: [
        ['Caudal fin', 'Primary propulsion / forward thrust'],
        ['Dorsal & Anal fins', 'Stability against rolling'],
        ['Pectoral & Pelvic fins', 'Steering, braking, hovering'],
        ['Lateral line', 'Detects vibrations & hydrodynamic pressure'],
        ['Ampullae of Lorenzini (Sharks)', 'Electroreception (detects weak electric fields)'],
      ],
    },
    keyFacts: [
      'Physostomous swim bladder (e.g., carps, clupeids) has a pneumatic duct; Physoclistous (e.g., perch, seabass) uses gas gland + rete mirabile.',
      'Sharks lack a swim bladder and rely on large squalene-rich liver and dynamic lift from pectoral fins.',
      'Flatfishes (Cynoglossus, Psettodes) undergo metamorphosis where one eye migrates to the other side.',
    ],
    pyqConcepts: [
      '2-chambered venous heart and single circulation in fishes.',
      'Weberian ossicles in Ostariophysi and Ampullae of Lorenzini in sharks.',
      'Accessory respiratory organs of Anabas, Clarias, and Heteropneustes.',
    ],
    quickRevision: [
      'Heart = 2 chambers (single circulation); Gills = counter-current exchange.',
      'Physostomous = open duct; Physoclistous = closed (rete mirabile).',
      'Anabas = labyrinth organ; Clarias = arborescent organ.',
    ],
  },
  M06T04: {
    topicId: 'M06T04',
    definitions: [
      { term: 'Osmoregulation', meaning: 'Maintenance of internal water and salt balance across gills, kidney, and gut.' },
      { term: 'Stenohaline vs Euryhaline', meaning: 'Tolerates narrow salinity range (e.g., Rohu, tuna) vs wide salinity range (e.g., Tilapia, Seabass, Milkfish, Mullet).' },
      { term: 'Chloride Cells (Ionocytes)', meaning: 'Mitochondria-rich cells in gill epithelium that actively pump Cl⁻/Na⁺ in or out.' },
    ],
    coreConcepts: [
      'Freshwater teleosts are hyperosmotic to water: water enters by osmosis, salts diffuse out → they do NOT drink water, produce copious dilute urine, and actively absorb salts via gills.',
      'Marine teleosts are hypoosmotic to seawater: water leaves by osmosis, salts enter → they DRINK seawater, produce scant isotonic urine, and actively excrete excess Na⁺/Cl⁻ via gill chloride cells.',
      'Marine elasmobranchs retain high Urea + TMAO in blood to stay slightly hyperosmotic to seawater, avoiding water loss.',
      'Most teleosts are ammonotelic (excrete NH₃ across gills); elasmobranchs are ureotelic; fishes are poikilothermic (ectothermic), except regional endothermy in tuna/mako sharks.',
    ],
    thanglishNote:
      'Freshwater meen ulla uppu athigam, veliya kammi — athunala thanni ulla varum, meen thanni kudikkathu, neraiya dilute urine pogum. Kadal meen veliya uppu athigam — thanni veliya pogum, athunala kadal thanni kudichu gill chloride cells vazhiya uppu veliya thallum.',
    comparisonTable: {
      headers: ['Group', 'Internal vs Water', 'Drinks Water?', 'Urine', 'Nitrogen Waste'],
      rows: [
        ['Freshwater Teleost', 'Hyperosmotic', 'No', 'Copious, dilute', 'Ammonia (Ammonotelic)'],
        ['Marine Teleost', 'Hypoosmotic', 'Yes (seawater)', 'Scant, concentrated', 'Ammonia (mostly)'],
        ['Marine Shark', 'Slightly hyperosmotic (Urea+TMAO)', 'Minimal', 'Moderate', 'Urea (Ureotelic)'],
      ],
    },
    keyFacts: [
      'Root effect: reduction in oxygen-carrying capacity of fish haemoglobin at low pH (helps release O₂ into swim bladder).',
      'Bohr effect: decrease in O₂ affinity of haemoglobin at low pH / high CO₂.',
      'TMAO counteracts the protein-denaturing effect of high urea in shark blood.',
    ],
    pyqConcepts: [
      'Osmoregulation in freshwater vs marine teleosts vs elasmobranchs.',
      'Nitrogenous waste (ammonia vs urea) and gill chloride cells.',
      'Euryhaline species examples (Chanos chanos, Mugil cephalus, Lates calcarifer).',
    ],
    quickRevision: [
      'FW fish: NO drinking, dilute urine, absorb salts.',
      'Marine fish: DRINK seawater, scant urine, excrete salts via chloride cells.',
      'Sharks: retain Urea + TMAO; Tuna: regional endothermy.',
    ],
  },
  M06T05: {
    topicId: 'M06T05',
    definitions: [
      { term: 'Diadromous Migration', meaning: 'Migration between freshwater and marine waters (includes Anadromous, Catadromous, Amphidromous).' },
      { term: 'Potamodromous vs Oceanodromous', meaning: 'Migration wholly within freshwater (e.g., IMCs, Mahseer) vs wholly within the sea (e.g., Tuna, Mackerel).' },
      { term: 'Leptocephalus', meaning: 'Transparent, leaf-like pelagic larva of eels (Anguilla) that drifts from marine spawning grounds.' },
    ],
    coreConcepts: [
      'Anadromous: lives/grows in sea, migrates to freshwater to spawn (Salmon, Hilsa Tenualosa ilisha, Lamprey).',
      'Catadromous: lives/grows in freshwater, migrates to sea to spawn (Freshwater eel Anguilla anguilla / A. bengalensis — European eel spawns in Sargasso Sea).',
      'Amphidromous: moves between fresh and salt water for feeding/growth, not primarily for breeding (e.g., gobies).',
      'Fish ladders / fish passes are built across dams/barrages to allow migratory fish (like Hilsa and Mahseer) to cross.',
    ],
    thanglishNote:
      'Kadal-la valarnthu mutta poda aathukku (freshwater) vantha Anadromous (Hilsa, Salmon). Aathula valarnthu mutta poda kadalukku pona Catadromous (Eel / Vilangu meen). Eel-oda transparent larva-ku peru Leptocephalus.',
    scientificNames: [
      { name: 'Tenualosa ilisha', common: 'Hilsa shad (anadromous)' },
      { name: 'Anguilla anguilla / A. bengalensis', common: 'Freshwater eels (catadromous)' },
      { name: 'Tor putitora / Tor khudree', common: 'Mahseer (potamodromous)' },
      { name: 'Salmo salar', common: 'Atlantic salmon (anadromous)' },
    ],
    keyFacts: [
      'European & American eels migrate to the Sargasso Sea (North Atlantic) to spawn and die.',
      'Elver is the juvenile stage of eel that enters rivers from the sea after the leptocephalus stage.',
      'Homing behaviour in salmon is guided by olfactory memory (imprinting) of natal stream odour.',
    ],
    pyqConcepts: [
      'Anadromous (Hilsa, Salmon) vs Catadromous (Anguilla) examples.',
      'Leptocephalus larva and Sargasso Sea spawning of eels.',
      'Potamodromous vs Oceanodromous definitions.',
    ],
    quickRevision: [
      'Anadromous = Sea → River to spawn (Hilsa, Salmon).',
      'Catadromous = River → Sea to spawn (Eel / Anguilla).',
      'Eel larva = Leptocephalus → Glass eel → Elver.',
    ],
  },
  M07T01: {
    topicId: 'M07T01',
    definitions: [
      { term: 'Gynogenesis', meaning: 'All-female inheritance where egg is activated by UV-irradiated (genetically inactivated) sperm and diploidy is restored via shock.' },
      { term: 'Androgenesis', meaning: 'All-male/paternal inheritance where egg nucleus is inactivated (UV/gamma) and fertilized by normal sperm.' },
      { term: 'Triploidy (3n)', meaning: 'Fish with 3 chromosome sets (usually sterile), produced by applying pressure/temperature shock shortly after fertilization to retain the 2nd polar body.' },
    ],
    coreConcepts: [
      'Selective breeding improves quantitative traits (growth, disease resistance) over generations; GIFTs (Genetically Improved Farmed Tilapia) is a classic success.',
      'Hybridization crosses two species (e.g., Jayanti Rohu is a selectively bred strain; Catla × Rohu is an intergeneric hybrid).',
      'Inbreeding depression reduces survival, growth, and causes deformities; avoided by maintaining large effective population size (N_e) and rotating broodstock.',
      'Sex-reversal uses 17α-methyltestosterone (masculinization of tilapia) or estradiol-17β (feminization).',
    ],
    thanglishNote:
      'Gynogenesis-na sperm DNA-va UV light-la azhichitu egg-a stimulate pannuvanga — amma genes mattum varum. Triploid (3n) fish sterile-aa irukkum (breed aagathu), athunala energy full-aa valarchikku pogum — thermal/pressure shock pottu 2nd polar body-a thaduthu pannuvanga.',
    comparisonTable: {
      headers: ['Technique', 'Parental Genome', 'How Diploidy/Ploidy Restored'],
      rows: [
        ['Gynogenesis', 'Maternal only', 'UV-treated sperm + shock (retains 2nd polar body or blocks 1st cleavage)'],
        ['Androgenesis', 'Paternal only', 'Irradiated egg + normal sperm + shock'],
        ['Triploidy (3n)', '2 maternal + 1 paternal', 'Normal fertilization + early shock (retains 2nd polar body)'],
        ['Tetraploidy (4n)', '2 maternal + 2 paternal', 'Normal fertilization + late shock (blocks 1st mitotic cleavage)'],
      ],
    },
    keyFacts: [
      'Jayanti Rohu was developed by ICAR-CIFA through selective breeding (family selection).',
      'Triploid grass carp are widely stocked for weed control because they are sterile and cannot establish wild populations.',
      'Heritability (h²) = V_A / V_P (ratio of additive genetic variance to phenotypic variance).',
    ],
    pyqConcepts: [
      'Difference between Gynogenesis, Androgenesis, and Triploidy.',
      'How triploidy is induced (preventing extrusion of 2nd polar body).',
      'Jayanti Rohu and GIFT Tilapia breeding programmes.',
    ],
    quickRevision: [
      'Triploid (3n) = sterile; retain 2nd polar body via shock.',
      'Gynogenesis = maternal DNA only (UV-irradiated sperm).',
      'Jayanti Rohu = selective breeding at CIFA.',
    ],
  },
  M07T02: {
    topicId: 'M07T02',
    definitions: [
      { term: 'PCR (Polymerase Chain Reaction)', meaning: 'In-vitro enzymatic amplification of a specific DNA segment using Taq polymerase and thermal cycling.' },
      { term: 'Transgenic Fish', meaning: 'Fish carrying a foreign gene (e.g., AquAdvantage salmon with Chinook growth hormone gene + ocean pout antifreeze promoter).' },
      { term: 'DNA Barcoding', meaning: 'Species identification using a short standardized mitochondrial gene region — COI (Cytochrome c Oxidase subunit I).' },
    ],
    coreConcepts: [
      'PCR steps: Denaturation (~94–95°C) → Annealing (~50–65°C) → Extension (~72°C) using thermostable Taq DNA polymerase.',
      'Molecular markers: RFLP, RAPD, AFLP (dominant), Microsatellites/SSR (codominant, highly polymorphic), SNP.',
      'Cryopreservation of fish milt (sperm) uses extenders + cryoprotectants (DMSO, glycerol, methanol) stored in liquid nitrogen (-196°C).',
      'CRISPR-Cas9 enables targeted genome editing (e.g., disease resistance, sterility, faster growth) without necessarily introducing foreign DNA.',
    ],
    thanglishNote:
      'PCR-na chinna DNA piece-a crores copies edukka use panra machine (Denaturation 94°C, Annealing 55°C, Extension 72°C). Meen species-a DNA moolam identify panna COI gene (DNA barcoding) use pannuvanga. Fish sperm-a -196°C liquid nitrogen-la DMSO pottu store pannuvanga.',
    keyFacts: [
      'COI (Cytochrome Oxidase I) mitochondrial gene (~650 bp) is the universal animal DNA barcode.',
      'RT-PCR (Reverse Transcription PCR) converts RNA (e.g., RNA viruses like TiLV, VNN) to cDNA before amplification.',
      'GloFish (fluorescent zebrafish) was the first commercially sold transgenic ornamental fish.',
    ],
    pyqConcepts: [
      'PCR steps and temperatures, Taq polymerase.',
      'Mitochondrial gene used for DNA barcoding (COI).',
      'Cryoprotectants (DMSO) and liquid nitrogen (-196°C) for milt cryopreservation.',
    ],
    quickRevision: [
      'PCR: 94°C Denature → 55°C Anneal → 72°C Extend.',
      'DNA barcoding gene = Mitochondrial COI.',
      'Milt cryopreservation = DMSO + Liquid N₂ (-196°C).',
    ],
  },
  M08T01: {
    topicId: 'M08T01',
    definitions: [
      { term: 'EEZ (Exclusive Economic Zone)', meaning: 'Marine zone extending 200 nautical miles from a country’s baseline; India’s EEZ is ~2.02 million sq. km.' },
      { term: 'Pelagic vs Demersal', meaning: 'Fishes inhabiting upper/surface water column (sardine, mackerel, tuna) vs bottom/near-bottom waters (croakers, flatfish, catfish, shrimp).' },
      { term: 'Coldwater Fisheries', meaning: 'High-altitude/temperate riverine and lacustrine fisheries (>1500 m, <20°C) featuring Trout, Mahseer, and Snow trout (Schizothorax).' },
    ],
    coreConcepts: [
      'India’s coastline is ~8,118 km (revised recent MoFAHD/Survey figures ~11,098 km if islands/bays counted, traditionally 8,118 km in textbooks) with 9 coastal states and 4 coastal UTs.',
      'West coast (Arabian Sea) contributes more marine landings than East coast (Bay of Bengal), led by pelagic resources (oil sardine, Indian mackerel, Bombay duck).',
      'Inland resources include major river systems (Ganga, Brahmaputra, Indus, Peninsular rivers), reservoirs (~3.15 million ha), and brackishwater/estuaries (Chilika, Pulicat, Vembanad).',
      'Oil sardine (Sardinella longiceps) and Indian mackerel (Rastrelliger kanagurta) show wide inter-annual fluctuations linked to upwelling and monsoon.',
    ],
    thanglishNote:
      'India-oda EEZ 200 nautical miles (~2.02 million sq. km). Mela water-la irukkura meen Pelagic (Sardine, Mackerel, Tuna); adiyila irukkura meen Demersal (Flatfish, Croakers, Shrimp). West coast-la oil sardine & Bombay duck romba famous.',
    scientificNames: [
      { name: 'Tenualosa ilisha', common: 'Hilsa (Hooghly-Matlah estuary)' },
      { name: 'Schizothorax richardsonii', common: 'Snow trout (Himalayan coldwater)' },
      { name: 'Chanos chanos', common: 'Milkfish (brackishwater/coastal)' },
    ],
    keyFacts: [
      'India’s EEZ area: ~2.02 million km²; Continental shelf: ~0.53 million km².',
      'Chilika Lake (Odisha) is India’s largest brackishwater lagoon; Vembanad (Kerala) is the longest lake.',
      'Bombay duck (Harpadon nehereus) is predominantly caught along Maharashtra and Gujarat coasts.',
    ],
    pyqConcepts: [
      'India’s EEZ distance (200 nautical miles) and area (2.02 million sq km).',
      'Pelagic vs Demersal species examples.',
      'Major brackishwater lagoons (Chilika, Pulicat, Vembanad) and coldwater species.',
    ],
    quickRevision: [
      'EEZ = 200 nautical miles (~2.02 million sq. km).',
      'Pelagic = Sardine, Mackerel, Tuna; Demersal = Flatfish, Croakers, Shrimp.',
      'Largest brackish lagoon = Chilika; Bombay duck = Gujarat/Maharashtra.',
    ],
  },
  M08T02: {
    topicId: 'M08T02',
    definitions: [
      { term: 'MSY (Maximum Sustainable Yield)', meaning: 'Largest average catch that can be continuously taken from a fish stock under existing environmental conditions.' },
      { term: 'von Bertalanffy Growth Function (VBGF)', meaning: 'Standard fish growth equation: L_t = L_∞ [1 - e^(-K(t - t₀))].' },
      { term: 'Total Mortality (Z)', meaning: 'Sum of Natural Mortality (M) and Fishing Mortality (F): Z = M + F.' },
    ],
    coreConcepts: [
      'Surplus production models (Schaefer, Fox) estimate MSY and f_MSY from Catch and Effort (CPUE) time series.',
      'Length-weight relationship: W = a · Lᵇ. If b = 3, growth is isometric; b > 3 is positive allometric; b < 3 is negative allometric.',
      'Exploitation ratio E = F / Z; Gulland’s rule suggests optimal exploitation around E ≈ 0.5 (when F ≈ M).',
      'Virtual Population Analysis (VPA) / Cohort analysis reconstructs past stock sizes from catch-at-age data.',
    ],
    thanglishNote:
      'Stock assessment-na kadal-la evlo meen irukku, evlo pidikkalam-nu kanakku podurathu. MSY-na stock azhiyama edukka mudiyura maximum catch. Total mortality Z = Natural (M) + Fishing (F). Length-Weight formula W = aLᵇ-la b=3 iruntha isometric growth.',
    formulas: [
      { name: 'von Bertalanffy Growth (VBGF)', formula: 'L_t = L_∞ [1 - e^(-K(t - t₀))]', note: 'L_∞ = asymptotic length, K = growth coefficient' },
      { name: 'Mortality & Exploitation', formula: 'Z = M + F;   E = F / Z', note: 'Optimal E ≈ 0.5' },
      { name: 'Length-Weight Relationship', formula: 'W = a · Lᵇ', note: 'b = 3 indicates isometric growth' },
    ],
    keyFacts: [
      'Schaefer model assumes a parabolic catch-effort curve; MSY = -a² / (4b).',
      'CPUE (Catch Per Unit Effort) is used as an index of relative fish abundance.',
      'Pauly’s empirical formula estimates Natural Mortality (M) from L_∞, K, and mean water temperature T.',
    ],
    pyqConcepts: [
      'VBGF equation parameters (L_∞, K, t₀).',
      'Z = M + F and Exploitation ratio E = F/Z.',
      'Isometric growth condition (b = 3 in W = aLᵇ) and MSY concept.',
    ],
    quickRevision: [
      'Z = M + F; E = F/Z (optimal ≈ 0.5).',
      'W = aLᵇ (b = 3 is isometric).',
      'VBGF: L_t = L_∞(1 - e^(-K(t-t₀))).',
    ],
  },
  M08T03: {
    topicId: 'M08T03',
    definitions: [
      { term: 'Bycatch & Discards', meaning: 'Non-target organisms caught incidentally during fishing (bycatch) and thrown back dead or alive (discards).' },
      { term: 'TED (Turtle Excluder Device)', meaning: 'Grid/escape hatch fitted in trawl nets allowing sea turtles to escape while retaining shrimp.' },
      { term: 'MLS (Minimum Legal Size)', meaning: 'Smallest size of a fish species permitted to be landed/sold, protecting juveniles until first maturity.' },
    ],
    coreConcepts: [
      'Input controls restrict fishing effort (closed seasons/monsoon ban, Marine Protected Areas, gear/mesh size limits, vessel licensing).',
      'Output controls restrict catch (Total Allowable Catch / TAC, quotas, Minimum Legal Size).',
      'Square-mesh codends in trawls stay open under tension, allowing juvenile fish to escape (unlike diamond meshes which close).',
      'FAO Code of Conduct for Responsible Fisheries (CCRF, 1995) is the global voluntary framework for sustainable fisheries.',
    ],
    thanglishNote:
      'Kutti meengalum aamaigalum (turtles) valai-la maattama irukka Square mesh codend & TED (Turtle Excluder Device) use pannuvanga. Monsoon time-la trawling ban podurathu breeding meengala kaapatha. FAO CCRF (1995) responsible fishing-kana global rules.',
    keyFacts: [
      'India observes a 61-day monsoon trawl/mechanized fishing ban along East and West coasts.',
      'BRD (Bycatch Reduction Device) and JTED (Juvenile & Trash Excluder Device) reduce juvenile mortality in trawls.',
      'IUCN Red List categories: Extinct → CR (Critically Endangered) → EN (Endangered) → VU (Vulnerable) → NT → LC.',
    ],
    pyqConcepts: [
      'Purpose of TED, square-mesh codend, and Minimum Legal Size (MLS).',
      'Input vs Output fisheries management controls.',
      'Year of FAO Code of Conduct for Responsible Fisheries (1995).',
    ],
    quickRevision: [
      'TED = Turtle Excluder Device; Square mesh = juvenile escape.',
      'FAO CCRF = 1995; Monsoon ban = 61 days.',
      'Input control = gear/season/MPA; Output = TAC/quota/MLS.',
    ],
  },
};
