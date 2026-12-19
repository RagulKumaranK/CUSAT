import type { TopicStudyNote } from '../../types';

export const STUDY_NOTES_M09_M13: Record<string, TopicStudyNote> = {
  M09T01: {
    topicId: 'M09T01',
    definitions: [
      { term: 'Trawl Net', meaning: 'Active conical bag net towed along the bottom (demersal/otter trawl) or mid-water (pelagic trawl) kept open horizontally by otter boards.' },
      { term: 'Purse Seine', meaning: 'Surrounding net with a purse line along the bottom rings that closes the net like a drawstring around pelagic schools (sardine, mackerel, tuna).' },
      { term: 'Gill Net', meaning: 'Passive wall of netting hanging vertically; fish are gilled, wedged, or entangled based on mesh size.' },
    ],
    coreConcepts: [
      'Active gears (trawl, purse seine, cast net, drag net) chase/encircle fish; Passive gears (gill net, trammel net, traps, longline) wait for fish to encounter them.',
      'Dol net is a traditional stationary bag net anchored in strong tidal currents along Maharashtra/Gujarat to catch Bombay duck.',
      'Hook & line / Longline (mainline + branch lines/snoods + baited hooks) targets large pelagics like tuna, sharks, and billfishes.',
      'Ring seine (mini purse seine) is widely used along Kerala/Karnataka coasts for oil sardine and mackerel.',
    ],
    thanglishNote:
      'Active gear-na boat valai-a izhuthukittu pogum (Trawl, Purse seine). Passive gear-na valai-a oru edathula vachutu meen varum varai wait pannum (Gill net, Traps, Longline). Trawl net vaai-a open panna Otter boards use pannuvanga. Maharashtra-la Bombay duck pidikka Dol net use pannuvanga.',
    comparisonTable: {
      headers: ['Gear', 'Active / Passive', 'Target Resource'],
      rows: [
        ['Otter Trawl', 'Active', 'Demersal fish & shrimp'],
        ['Purse Seine / Ring Seine', 'Active (surrounding)', 'Pelagic shoals (sardine, mackerel, tuna)'],
        ['Gill Net / Drift Net', 'Passive (entangling)', 'Seerfish, mackerel, pomfret, hilsa'],
        ['Longline', 'Passive (hook & line)', 'Tuna, sharks, billfishes'],
        ['Dol Net', 'Passive (fixed bag net)', 'Bombay duck, non-penaeid prawns'],
      ],
    },
    keyFacts: [
      'Otter boards provide horizontal mouth opening in single-boat trawls; floats (headrope) & sinkers (footrope) give vertical opening.',
      'Trammel net has 3 layers of netting (two outer large-mesh walls + one inner slack small-mesh wall) for entangling.',
      'Chinese dip nets (Cheena vala) in Kochi are shore-operated lift nets.',
    ],
    pyqConcepts: [
      'Role of otter boards in trawl nets and purse line in purse seines.',
      'Dol net for Bombay duck and Cheena vala (lift net).',
      'Active vs passive fishing gear classification.',
    ],
    quickRevision: [
      'Otter board = horizontal trawl opening.',
      'Purse seine = pelagic shoals; Dol net = Bombay duck.',
      'Trammel net = 3-walled entangling net.',
    ],
  },
  M09T02: {
    topicId: 'M09T02',
    definitions: [
      { term: 'Tex System', meaning: 'Direct yarn numbering system: weight in grams of 1,000 metres of yarn/twine (higher Tex = thicker twine).' },
      { term: 'Denier', meaning: 'Direct yarn numbering system: weight in grams of 9,000 metres of filament/yarn (1 Tex = 9 Denier).' },
      { term: 'Hanging Ratio (E)', meaning: 'Ratio of mounted length of netting on the rope to the stretched length of the netting: E = L_rope / L_stretched.' },
    ],
    coreConcepts: [
      'Synthetic fibres replaced natural fibres (cotton, hemp, coir) because they are rot-proof, stronger, and lighter.',
      'Polyamide (PA / Nylon): high strength, high elasticity, sinks in water (specific gravity 1.14) — ideal for gill nets and purse seines.',
      'Polyethylene (PE) and Polypropylene (PP): specific gravity < 1.0 (0.91–0.96, they float!), high abrasion resistance — HDPE is standard for trawl nets.',
      'Polyester (PES) has high specific gravity (1.38) and low stretch; braided vs twisted twines and knotted vs knotless webbing.',
    ],
    thanglishNote:
      'Ippo fishing valai ellam synthetic fibre-la seiyuranga. Nylon (PA) thanni-la moozhgum (SG 1.14) — gill net-ku nallathu. HDPE / PP thanni-la mithakkum (SG < 1) — trawl net-ku HDPE use pannuvanga. Twine thickness measure panna Tex (1000 m weight in g) use pannuvanga.',
    formulas: [
      { name: 'Hanging Ratio (E)', formula: 'E = Mounted Rope Length / Stretched Netting Length', note: 'Usually 0.50 to 0.70 for gill nets' },
      { name: 'Tex to Denier', formula: 'Denier = 9 × Tex', note: 'Tex = g per 1,000 m; Denier = g per 9,000 m' },
    ],
    comparisonTable: {
      headers: ['Polymer', 'Code', 'Specific Gravity', 'Floats / Sinks'],
      rows: [
        ['Polypropylene', 'PP', '0.91', 'Floats'],
        ['Polyethylene (HDPE)', 'PE', '0.95 – 0.96', 'Floats'],
        ['Polyamide (Nylon)', 'PA', '1.14', 'Sinks'],
        ['Polyester', 'PES', '1.38', 'Sinks rapidly'],
      ],
    },
    keyFacts: [
      'PA (Nylon) absorbs moisture slightly and loses ~10–15% breaking strength when wet; PE/PP are hydrophobic.',
      'Direct numbering systems (Tex, Denier): higher number = thicker twine; Indirect systems (Ne, Nm): higher number = finer twine.',
      'R-tex denotes resultant linear density of plied/twisted twine.',
    ],
    pyqConcepts: [
      'Specific gravity of PA (1.14), PE (0.95), PP (0.91), and PES (1.38).',
      'Definitions of Tex, Denier, and Hanging Ratio.',
      'Why HDPE is preferred for trawl nets and PA for gill nets.',
    ],
    quickRevision: [
      'PP (0.91) & PE (0.95) float; PA (1.14) & PES (1.38) sink.',
      'Tex = g/1000 m; Denier = g/9000 m (1 Tex = 9 Denier).',
      'Hanging ratio E = L_mounted / L_stretched.',
    ],
  },
  M09T03: {
    topicId: 'M09T03',
    definitions: [
      { term: 'LOA, LBP, Beam & Draft', meaning: 'Length Overall, Length Between Perpendiculars, maximum width (Beam), and depth of hull below waterline (Draft).' },
      { term: 'FRP (Fibre-reinforced Plastic)', meaning: 'Composite boat-building material (glass fibre + polyester/epoxy resin); lightweight, corrosion-free, low maintenance.' },
      { term: '2-Stroke vs 4-Stroke OBM', meaning: 'Outboard motors: 2-stroke fires every revolution (lighter, oil mixed with petrol); 4-stroke fires every 2 revolutions (fuel-efficient, lower emissions).' },
    ],
    coreConcepts: [
      'Traditional Indian fishing crafts: Catamaran (kattumaram — lashed logs on East coast), Dugout canoe (Kerala), Masula boat (stitched planks, surf-crossing), Plank-built Tuticorin/Vallam boats.',
      'Boat hull materials: Wood (teak, aini), FRP, Steel (deep-sea trawlers), Aluminium, and Ferrocement.',
      'Marine engines: Inboard diesel engines (for trawlers/gillnetters) vs Outboard motors (OBMs, petrol/kerosene, for beach-landing crafts).',
      'Safety at sea: Life jackets (PFDs), lifebuoys, distress flares, VHF radio, EPIRB (Emergency Position Indicating Radio Beacon).',
    ],
    thanglishNote:
      'Traditional boat-la Catamaran (maram kattiya theppam), Dugout canoe, Masula boat ellam irukku. Ippo mostly FRP (Fibreglass) boat than use pannuranga yenna thuru pidikkathu, maintenance kammi. Boat-oda full length LOA, water-ku keela irukkura depth Draft.',
    keyFacts: [
      'Metacentric height (GM) measures transverse stability of a vessel: positive GM means the boat returns upright after rolling.',
      '1 Knot = 1 Nautical Mile per hour = 1.852 km/h.',
      'EPIRB transmits distress signals on 406 MHz via COSPAS-SARSAT satellites.',
    ],
    pyqConcepts: [
      'Traditional crafts of India (Catamaran, Masula, Dugout canoe).',
      'Boat dimensions (LOA, Beam, Draft, Freeboard) and FRP advantages.',
      '1 Knot = 1.852 km/h and marine safety equipment (EPIRB).',
    ],
    quickRevision: [
      'LOA = total length; Draft = depth below waterline.',
      '1 Knot = 1.852 km/h (1 nautical mile/hr).',
      'FRP = lightweight, rot-proof; EPIRB = distress beacon.',
    ],
  },
  M09T04: {
    topicId: 'M09T04',
    definitions: [
      { term: 'Echo Sounder', meaning: 'Acoustic instrument transmitting ultrasonic pulses downward to measure water depth and detect fish shoals.' },
      { term: 'SONAR (Sound Navigation and Ranging)', meaning: 'Horizontal/omni-directional acoustic scanning to locate fish schools ahead or around the vessel.' },
      { term: 'GPS & AIS', meaning: 'Global Positioning System (satellite position fix) and Automatic Identification System (vessel tracking & collision avoidance).' },
    ],
    coreConcepts: [
      'Echo sounder calculates depth using: Depth = (Speed of sound in seawater × Time) / 2 (speed of sound in seawater ≈ 1,500 m/s).',
      'Magnetic compass indicates magnetic north; Gyrocompass indicates true geographic north without magnetic variation.',
      'RADAR (Radio Detection and Ranging) uses microwaves to detect landmasses, buoys, and other vessels in fog or night.',
      'Navigation lights at night: Starboard (right) = Green, Port (left) = Red, Masthead = White.',
    ],
    thanglishNote:
      'Kadal aazham & meen kootam paaka Echo sounder (keela paakkum) & SONAR (pakka vaattula paakkum) use pannuvanga. Seawater-la sound speed ~1500 m/s. Ship-la night light: Right side (Starboard) = Green, Left side (Port) = Red.',
    formulas: [
      { name: 'Echo Sounder Depth', formula: 'Depth = (c × t) / 2', note: 'c ≈ 1,500 m/s in seawater; t = two-way travel time' },
    ],
    comparisonTable: {
      headers: ['Instrument', 'Wave / Signal Used', 'Primary Purpose'],
      rows: [
        ['Echo Sounder', 'Ultrasonic sound (vertical)', 'Water depth & fish beneath vessel'],
        ['SONAR', 'Ultrasonic sound (horizontal/tilted)', 'Detect fish shoals around vessel'],
        ['RADAR', 'Radio / Microwaves', 'Collision avoidance, coastline in fog/night'],
        ['GPS', 'Satellite radio signals', 'Exact latitude, longitude, speed'],
      ],
    },
    keyFacts: [
      '1 Nautical Mile = 1,852 metres (1 minute of latitude).',
      '1 Fathom = 6 feet = 1.8288 metres (traditional depth unit).',
      'Port = Left (Red light); Starboard = Right (Green light).',
    ],
    pyqConcepts: [
      'Speed of sound in seawater (~1,500 m/s) and echo sounder principle.',
      'Difference between Echo sounder, SONAR, RADAR, and GPS.',
      'Port (Red) vs Starboard (Green) navigation lights and 1 Fathom = 6 feet.',
    ],
    quickRevision: [
      'Depth = (1500 × t) / 2; 1 Fathom = 6 ft.',
      '1 Nautical mile = 1852 m.',
      'Port = Left (Red); Starboard = Right (Green).',
    ],
  },
  M10T01: {
    topicId: 'M10T01',
    definitions: [
      { term: 'Salinity', meaning: 'Total grams of dissolved salts in 1 kg of seawater (psu / ppt); average ocean salinity is ~35 ppt.' },
      { term: 'Upwelling', meaning: 'Wind-driven upward movement of cold, nutrient-rich deep water to the sunlit surface, boosting primary productivity and fisheries.' },
      { term: 'Thermocline / Halocline / Pycnocline', meaning: 'Ocean layers of rapid change in Temperature / Salinity / Density with depth.' },
    ],
    coreConcepts: [
      'Average seawater salinity is 35 ppt; major ions in order: Cl⁻ (~55%) > Na⁺ (~30.6%) > SO₄²⁻ > Mg²⁺ > Ca²⁺ > K⁺ (Dittmar’s Principle of Constant Proportions).',
      'Coriolis force deflects moving water/winds to the RIGHT in the Northern Hemisphere and LEFT in the Southern Hemisphere; Ekman transport moves surface water 90° to wind direction.',
      'Spring tides (highest range) occur at New Moon and Full Moon (sun, moon, earth aligned); Neap tides (lowest range) occur at 1st and 3rd quarter moons.',
      'El Niño weakens Pacific trade winds and suppresses upwelling off Peru, reducing anchovy catch and impacting global monsoons.',
    ],
    thanglishNote:
      'Kadal thanni-la average uppu (salinity) 35 ppt (Chloride & Sodium athigam). Deep sea-la irukkura cold, nutrient-rich thanni mela varrathu than Upwelling — ithu vantha plankton & meen neraiya kidaikkum (Kerala coast-la monsoon-la nadakkum). Full moon & New moon-la Spring tide (high tide) varum.',
    formulas: [
      { name: 'Knudsen’s Salinity Formula', formula: 'Salinity (‰) = 1.80655 × Chlorinity (‰)' },
    ],
    keyFacts: [
      'Red Sea has high salinity (~40–41 ppt) due to high evaporation; Baltic Sea has low salinity (<10 ppt) due to river runoff.',
      'Nansen bottle / Rosette sampler collects water at depth; Bathythermograph (XBT) / CTD measures temperature, salinity, depth.',
      'Southwest monsoon drives coastal upwelling along India’s southwest coast (Kerala–Karnataka), supporting oil sardine & mackerel.',
    ],
    pyqConcepts: [
      'Average ocean salinity (35 ppt) and Knudsen’s formula (S = 1.80655 × Cl).',
      'Spring tide vs Neap tide moon phases.',
      'Upwelling mechanism and Coriolis deflection.',
    ],
    quickRevision: [
      'Avg ocean salinity = 35 ppt (Cl⁻ > Na⁺ > SO₄²⁻ > Mg²⁺).',
      'S = 1.80655 × Cl; Upwelling = cold nutrient-rich deep water rises.',
      'Spring tide = New/Full Moon; Neap tide = Quarter Moons.',
    ],
  },
  M10T02: {
    topicId: 'M10T02',
    definitions: [
      { term: 'Limnology', meaning: 'Scientific study of inland waters (lakes, rivers, ponds, reservoirs, wetlands) — biological, chemical, physical.' },
      { term: 'Lentic vs Lotic', meaning: 'Standing/still freshwater habitats (lakes, ponds, swamps) vs Flowing/running waters (rivers, streams).' },
      { term: 'Eutrophication', meaning: 'Nutrient enrichment (excess N & P) leading to dense algal blooms, nocturnal DO depletion, and fish kills.' },
    ],
    coreConcepts: [
      'Thermal stratification in temperate lakes: Epilimnion (warm upper layer) → Metalimnion / Thermocline (steep temp drop) → Hypolimnion (cold, often O₂-poor bottom layer).',
      'Lake trophic status: Oligotrophic (nutrient-poor, clear, high bottom O₂) → Mesotrophic → Eutrophic (nutrient-rich, turbid, algal blooms, low hypolimnetic O₂).',
      'Estuaries are semi-enclosed coastal bodies where freshwater meets seawater; categorized as positive (river inflow > evaporation) or negative (hypersaline).',
      'Mangroves (Rhizophora, Avicennia, Sonneratia) have pneumatophores (breathing roots) and viviparous germination; Sundarbans is the world’s largest mangrove forest.',
    ],
    thanglishNote:
      'Nikkira thanni (lake, pond) Lentic; odura thanni (river, stream) Lotic. Lake-la top warm layer Epilimnion, nadu layer Thermocline, bottom cold layer Hypolimnion. Fertilizer/sewage athigama poyi algae bloom aagurathu Eutrophication.',
    comparisonTable: {
      headers: ['Lake Type', 'Nutrients & Productivity', 'Water Clarity', 'Deep Oxygen'],
      rows: [
        ['Oligotrophic', 'Low nutrients, low algae', 'Very clear (deep Secchi)', 'High'],
        ['Eutrophic', 'High N & P, algal blooms', 'Turbid / green', 'Low / anoxic in hypolimnion'],
      ],
    },
    keyFacts: [
      'Maximum density of pure water is at 4°C (3.98°C), which allows ice (0°C) to float and prevents lakes from freezing solid.',
      'Ramsar Convention (1971) is the international treaty for conservation of wetlands (Vembanad-Kol, Chilika, Ashtamudi, Loktak).',
      'BOD (Biochemical Oxygen Demand) measures biodegradable organic pollution; high BOD = low DO.',
    ],
    pyqConcepts: [
      'Lentic vs Lotic water bodies and Epilimnion / Thermocline / Hypolimnion.',
      'Maximum density of water at 4°C and Ramsar Convention (1971).',
      'Eutrophication causes (N & P) and Oligotrophic vs Eutrophic lakes.',
    ],
    quickRevision: [
      'Lentic = standing (lake); Lotic = flowing (river).',
      'Water max density = 4°C; Ramsar = Wetlands (1971).',
      'Eutrophication = excess N & P → algal bloom → hypoxia.',
    ],
  },
  M10T03: {
    topicId: 'M10T03',
    definitions: [
      { term: 'Plankton vs Nekton vs Benthos', meaning: 'Drifting organisms (phyto/zooplankton) vs Actively swimming organisms (fish, squid) vs Bottom-dwelling organisms (crabs, clams, polychaetes).' },
      { term: 'Primary Productivity', meaning: 'Rate at which autotrophs (phytoplankton, seaweeds) fix inorganic carbon into organic matter via photosynthesis.' },
      { term: 'Biological Pump', meaning: 'Export of carbon from surface ocean to deep sea via sinking plankton and faecal pellets.' },
    ],
    coreConcepts: [
      'Plankton size classes: Picoplankton (0.2–2 µm) → Nanoplankton (2–20 µm) → Microplankton (20–200 µm) → Mesoplankton (0.2–20 mm).',
      'Holoplankton spend entire life as plankton (copepods, diatoms, krill); Meroplankton are planktonic only in larval stages (fish eggs/larvae, crab zoea, veliger).',
      'Primary productivity is measured by Light & Dark Bottle (O₂) method or ¹⁴C (Steemann Nielsen) radioisotope method.',
      '10% Energy Law (Lindeman): only ~10% of energy transfers from one trophic level to the next.',
    ],
    thanglishNote:
      'Thanni ottathoda adichu pogurathu Plankton; ethirthu neenthurathu Nekton (meen); kadal adiyila vaazhurathu Benthos. Life full-aa plankton-aa iruntha Holoplankton (copepod); kutti stage-la mattum plankton-aa iruntha Meroplankton (fish/crab larvae).',
    formulas: [
      { name: 'Light & Dark Bottle Productivity', formula: 'NPP = Light - Initial;   Respiration = Initial - Dark;   GPP = Light - Dark' },
    ],
    keyFacts: [
      'Copepods (e.g., Calanus) are the most abundant metazoan zooplankton in the oceans.',
      'Diatoms (siliceous frustule) and Dinoflagellates (Ceratium, Noctiluca) are dominant marine phytoplankton.',
      'Coral reefs have mutualistic zooxanthellae (Symbiodinium dinoflagellates) inside coral polyps; coral bleaching occurs when zooxanthellae are expelled under thermal stress.',
    ],
    pyqConcepts: [
      'Holoplankton vs Meroplankton examples.',
      'Light & Dark bottle formula (GPP = Light - Dark).',
      'Coral bleaching (loss of zooxanthellae) and 10% energy transfer law.',
    ],
    quickRevision: [
      'GPP = Light - Dark; NPP = Light - Initial.',
      'Holoplankton = always plankton; Meroplankton = larval plankton.',
      'Coral symbiont = Zooxanthellae (dinoflagellate).',
    ],
  },
  M10T04: {
    topicId: 'M10T04',
    definitions: [
      { term: 'Ocean Acidification', meaning: 'Decrease in ocean pH (~0.1 unit since pre-industrial era) caused by uptake of atmospheric CO₂ forming carbonic acid, reducing carbonate ions (CO₃²⁻).' },
      { term: 'Harmful Algal Blooms (HABs / Red Tide)', meaning: 'Dense proliferation of toxin-producing microalgae (e.g., Karenia brevis, Alexandrium, Dinophysis) causing fish kills and shellfish poisoning.' },
      { term: 'Microplastics', meaning: 'Plastic particles < 5 mm in size that enter marine food webs and adsorb hydrophobic pollutants.' },
    ],
    coreConcepts: [
      'Thermal pollution from coastal power plants lowers dissolved oxygen and stresses stenothermal organisms.',
      'Oil spills smother gills/feathers and block light; bioremediation uses oil-degrading bacteria (e.g., Alcanivorax, Pseudomonas).',
      'Hypoxic "Dead Zones" form when nutrient runoff triggers algal blooms whose decomposition consumes bottom oxygen (< 2 mg/L DO).',
      'MARPOL (73/78) is the international convention for prevention of marine pollution from ships.',
    ],
    thanglishNote:
      'Atmosphere-la CO₂ athigamaagumbothu kadal-la karainju ocean pH kammi aagum (Ocean Acidification) — ithu chippi/coral shell-a karachidum. Red tide-na toxic dinoflagellates bloom aagurathu, ithu saapitta shellfish-la poison varum (PSP, DSP).',
    comparisonTable: {
      headers: ['Shellfish Poisoning', 'Toxin', 'Causative Microalgae'],
      rows: [
        ['PSP (Paralytic)', 'Saxitoxin', 'Alexandrium, Gymnodinium, Pyrodinium'],
        ['DSP (Diarrhetic)', 'Okadaic acid', 'Dinophysis, Prorocentrum'],
        ['ASP (Amnesic)', 'Domoic acid', 'Pseudo-nitzschia (diatom)'],
        ['CFP (Ciguatera)', 'Ciguatoxin', 'Gambierdiscus toxicus'],
      ],
    },
    keyFacts: [
      'Microplastics are defined as plastic fragments < 5 mm.',
      'Ocean acidification reduces aragonite/calcite saturation, impairing calcification in corals, oysters, and pteropods.',
      'Ballast water from ships is a major vector for invasive aquatic species (regulated by IMO Ballast Water Management Convention).',
    ],
    pyqConcepts: [
      'Causes and effects of Ocean Acidification (CO₂ → H₂CO₃ → reduced CO₃²⁻).',
      'HABs and shellfish toxins (PSP = Saxitoxin, ASP = Domoic acid).',
      'Microplastics size (< 5 mm) and MARPOL convention.',
    ],
    quickRevision: [
      'Ocean acidification = CO₂ uptake lowers pH & CO₃²⁻.',
      'PSP = Saxitoxin; ASP = Domoic acid (Pseudo-nitzschia).',
      'Microplastics < 5 mm; Dead zone DO < 2 mg/L.',
    ],
  },
  M10T05: {
    topicId: 'M10T05',
    definitions: [
      { term: 'Agar-agar', meaning: 'Phycocolloid extracted from red seaweeds (Gelidium, Gracilaria) used in microbiology media, food gelling, and cosmetics.' },
      { term: 'Carrageenan', meaning: 'Sulphated galactan phycocolloid from red seaweeds (Kappaphycus alvarezii, Eucheuma) used as thickener/stabilizer.' },
      { term: 'Alginates (Alginic acid)', meaning: 'Phycocolloid extracted from brown seaweeds (Sargassum, Turbinaria, Laminaria).' },
    ],
    coreConcepts: [
      'Seaweeds (macroalgae) are classified by pigments: Chlorophyceae (Green — Ulva, Caulerpa), Phaeophyceae (Brown — Sargassum, Turbinaria, Laminaria), Rhodophyceae (Red — Gracilaria, Gelidium, Kappaphycus, Porphyra).',
      'Seagrasses (e.g., Thalassia, Halophila, Cymodocea) are true marine flowering plants (angiosperms) with roots, rhizomes, and flowers — key dugong & sea turtle habitat.',
      'Non-fish marine resources: Holothurians (sea cucumbers — processed into Beche-de-mer; protected under Wildlife Protection Act), Sponges, Corals, and Horseshoe crabs (LAL test from blue blood).',
    ],
    thanglishNote:
      'Kadal paasi (seaweeds)-la irunthu moonu main chemicals edukkuranga: Red seaweed Gracilaria/Gelidium → Agar; Kappaphycus → Carrageenan; Brown seaweed Sargassum → Alginate. Seagrass (kadal pul) true flowering plant — Dugong (kadal pasu) athai saapidum.',
    comparisonTable: {
      headers: ['Phycocolloid', 'Seaweed Group', 'Key Genera'],
      rows: [
        ['Agar', 'Red (Rhodophyceae)', 'Gelidium, Gracilaria'],
        ['Carrageenan', 'Red (Rhodophyceae)', 'Kappaphycus alvarezii, Eucheuma, Chondrus'],
        ['Alginate / Alginic acid', 'Brown (Phaeophyceae)', 'Sargassum, Turbinaria, Laminaria'],
      ],
    },
    keyFacts: [
      'Limulus Amebocyte Lysate (LAL) test for bacterial endotoxins uses the blue blood (amoebocytes) of horseshoe crab (Limulus / Tachypleus).',
      'Beche-de-mer is dried sea cucumber (Holothuria scabra); all sea cucumbers are Schedule I protected in India.',
      'Spirulina (Arthrospira) is a protein-rich (~60–70%) filamentous cyanobacterium.',
    ],
    pyqConcepts: [
      'Sources of Agar (Gracilaria/Gelidium), Carrageenan (Kappaphycus), and Alginate (Sargassum).',
      'Difference between Seaweeds (algae) and Seagrasses (flowering plants).',
      'Beche-de-mer (sea cucumber) and LAL test (horseshoe crab).',
    ],
    quickRevision: [
      'Agar = Gelidium/Gracilaria; Carrageenan = Kappaphycus; Alginate = Sargassum.',
      'Seagrasses = marine angiosperms (dugong food).',
      'Beche-de-mer = dried sea cucumber.',
    ],
  },
  M11T01: {
    topicId: 'M11T01',
    definitions: [
      { term: 'Psychrotrophic Bacteria', meaning: 'Cold-tolerant bacteria capable of growing at 0–7°C (e.g., Pseudomonas, Shewanella, Listeria monocytogenes) — main cause of iced fish spoilage.' },
      { term: 'Coliforms / E. coli', meaning: 'Faecal indicator bacteria; presence in seafood indicates poor hygiene or sewage contamination.' },
      { term: 'SSO (Specific Spoilage Organism)', meaning: 'Microorganism actually responsible for off-odours/flavours in a given storage condition (e.g., Shewanella putrefaciens in iced marine fish).' },
    ],
    coreConcepts: [
      'Fresh fish muscle is sterile; bacteria reside on skin, gills, and gut, invading flesh after death.',
      'Key seafood pathogens: Vibrio cholerae, V. parahaemolyticus (halophilic, causes gastroenteritis from raw/undercooked seafood), Salmonella, Listeria monocytogenes (grows at 4°C), Clostridium botulinum type E (non-proteolytic, grows down to 3.3°C), Staphylococcus aureus (heat-stable enterotoxin from handlers).',
      'Selective media: TCBS agar for Vibrio spp., XLD/Bismuth sulphite for Salmonella, EMB/MacConkey for E. coli.',
      'IMViC tests differentiate coliforms: E. coli is (+ + - -); Enterobacter aerogenes is (- - + +).',
    ],
    thanglishNote:
      'Ice-la vacha meen-a kedukka koodiya bacteria Psychrotrophs (Pseudomonas, Shewanella). Seafood-la Vibrio parahaemolyticus (uppu thanni-la valarum) & Salmonella mukkiyamana pathogens. Vibrio test panna TCBS agar use pannuvanga.',
    comparisonTable: {
      headers: ['Pathogen', 'Key Feature', 'Selective Medium'],
      rows: [
        ['Vibrio parahaemolyticus', 'Halophilic (needs NaCl); raw seafood', 'TCBS Agar (green/blue-green colonies)'],
        ['Vibrio cholerae', 'Yellow sucrose-fermenting colonies', 'TCBS Agar (yellow colonies)'],
        ['Escherichia coli', 'Faecal hygiene indicator; IMViC ++--', 'EMB / MacConkey Agar'],
        ['Listeria monocytogenes', 'Grows at fridge temp (4°C)', 'PALCAM / Oxford Agar'],
      ],
    },
    keyFacts: [
      'Clostridium botulinum Type E is the most common marine type and can grow/produce toxin at temperatures as low as 3.3°C.',
      'TPC (Total Plate Count / APC) for acceptable fresh fish is generally < 10⁵–10⁶ CFU/g.',
      'Staphylococcus aureus enterotoxin is heat-stable (survives normal cooking).',
    ],
    pyqConcepts: [
      'TCBS agar for Vibrio spp. and IMViC profile of E. coli (++--).',
      'Psychrotrophic spoilage bacteria (Pseudomonas, Shewanella).',
      'C. botulinum Type E minimum growth temperature (3.3°C) and S. aureus heat-stable toxin.',
    ],
    quickRevision: [
      'TCBS = Vibrio (V. cholerae yellow, V. para green).',
      'E. coli IMViC = ++--; C. botulinum Type E grows at 3.3°C.',
      'Iced fish SSO = Shewanella putrefaciens / Pseudomonas.',
    ],
  },
  M11T02: {
    topicId: 'M11T02',
    definitions: [
      { term: 'Proximate Composition of Fish', meaning: 'Moisture (~70–80%), Protein (~16–22%), Lipid (~0.5–20%), Ash/Minerals (~1–2%), Carbohydrate (<1%).' },
      { term: 'Sarcoplasmic vs Myofibrillar vs Stroma Proteins', meaning: 'Water-soluble (myogen, enzymes ~20–30%), Salt-soluble (actin, myosin ~65–75%), Insoluble connective tissue (collagen ~2–5%).' },
      { term: 'PUFA & Rancidity', meaning: 'Polyunsaturated fatty acids (EPA, DHA) are prone to oxidative rancidity, measured by Peroxide Value (PV) and TBA (Thiobarbituric Acid) value.' },
    ],
    coreConcepts: [
      'Fish muscle has very low connective tissue (collagen ~2–5% vs 15%+ in beef), making fish tender and easily digestible.',
      'Myofibrillar proteins (myosin + actin) are soluble in high-ionic-strength salt solutions (0.5–0.6 M KCl/NaCl) and give fish paste its gel-forming ability.',
      'Dark (red) muscle is rich in myoglobin, lipids, mitochondria, and histamine/histidine (high in tuna, mackerel); White muscle is rich in glycogen for burst swimming.',
      'Lipid oxidation stages: Initiation → Propagation (hydroperoxides, measured by PV) → Termination (malonaldehyde, measured by TBARS/TBA).',
    ],
    thanglishNote:
      'Meen-la 70–80% thanni, 16–22% protein irukkum; fat percentage meenukku meen maarum (lean fish <2%, fatty fish >8%). Protein-la 65–75% Myofibrillar (actin, myosin — salt-la karaiyum). Meen fat (EPA/DHA) sikiram oxidize aagi smell adikkum (rancidity) — atha PV & TBA test-la measure pannuvanga.',
    comparisonTable: {
      headers: ['Protein Fraction', '% in Fish Muscle', 'Solubility', 'Examples'],
      rows: [
        ['Myofibrillar', '65 – 75%', 'Salt-soluble (0.5–0.6 M)', 'Myosin, Actin, Tropomyosin'],
        ['Sarcoplasmic', '20 – 30%', 'Water-soluble', 'Myoglobin, enzymes (myogen)'],
        ['Stroma', '2 – 5%', 'Insoluble', 'Collagen, Elastin'],
      ],
    },
    keyFacts: [
      'Moisture + Lipid in fish muscle is roughly constant (~80%): fatty fish have lower moisture.',
      'Astaxanthin gives pink-orange colour to salmon flesh and cooked shrimp/crab shells (crustacyanin complex denatures on heating).',
      'Fish is a rich source of iodine, selenium, phosphorus, calcium (if small fish eaten with bones), and Vitamins A, D, B₁₂.',
    ],
    pyqConcepts: [
      'Proximate composition percentages and inverse moisture-lipid relationship.',
      'Solubility of myofibrillar vs sarcoplasmic proteins.',
      'Peroxide Value (PV) and TBA value for lipid oxidation.',
    ],
    quickRevision: [
      'Fish muscle: 70–80% water, 16–22% protein, <1% carb.',
      'Myofibrillar (65–75%) = salt-soluble; Sarcoplasmic (20–30%) = water-soluble.',
      'Rancidity tests: PV (primary) & TBA (secondary/malonaldehyde).',
    ],
  },
  M11T03: {
    topicId: 'M11T03',
    definitions: [
      { term: 'HACCP', meaning: 'Hazard Analysis and Critical Control Points — preventive food safety system with 7 principles.' },
      { term: 'SSOP & GMP', meaning: 'Sanitation Standard Operating Procedures (8 key areas) and Good Manufacturing Practices (prerequisite programmes).' },
      { term: 'Codex Alimentarius', meaning: 'Joint FAO/WHO international food standards, guidelines, and codes of practice.' },
    ],
    coreConcepts: [
      '7 Principles of HACCP: (1) Conduct Hazard Analysis → (2) Identify CCPs → (3) Establish Critical Limits → (4) Monitor CCPs → (5) Corrective Actions → (6) Verification → (7) Record Keeping.',
      'Three hazard types: Biological (Vibrio, Salmonella, histamine), Chemical (heavy metals, banned antibiotics, allergens/sulphites), Physical (glass, metal fragments, hooks).',
      'In India: FSSAI regulates domestic food safety; EIA / EIC (Export Inspection Council) certifies seafood export plants; MPEDA promotes marine exports.',
      'ISO 22000 integrates ISO 9001 quality management with HACCP food safety principles.',
    ],
    thanglishNote:
      'HACCP-na food safety-la problem varathukku munnadiye thadukkura 7-step system (Hazard analysis, CCP, Critical limits, Monitoring, Corrective action, Verification, Records). India-la export fish plants-a EIC/EIA check pannum; domestic food-a FSSAI paakkum.',
    keyFacts: [
      'Histamine limit (US FDA / EU): 50 ppm (US FDA defect action level) / 100–200 ppm (EU).',
      'Chlorine level for potable water in processing plant: 0.5–2 ppm free residual; foot-dip / equipment sanitation: 100–200 ppm.',
      'Traceability allows tracking a seafood lot one step back (boat/farm) and one step forward (buyer).',
    ],
    pyqConcepts: [
      'The 7 principles of HACCP in order.',
      'Role of EIC/EIA, MPEDA, FSSAI, and Codex Alimentarius.',
      'Biological, chemical, and physical hazards in seafood.',
    ],
    quickRevision: [
      'HACCP = 7 principles (Hazard → CCP → Limits → Monitor → Correct → Verify → Records).',
      'Export inspection = EIC/EIA; Domestic = FSSAI; Global = Codex (FAO/WHO).',
      'Potable water Cl₂ = 0.5–2 ppm; Sanitizing = 100–200 ppm.',
    ],
  },
  M12T01: {
    topicId: 'M12T01',
    definitions: [
      { term: 'ICAR Fisheries Institutes', meaning: 'Central research institutes under ICAR (SMD: Fisheries Science) covering marine, inland, aquaculture, technology, genetics, coldwater, and education.' },
      { term: 'MPEDA', meaning: 'Marine Products Export Development Authority (HQ: Kochi, est. 1972) under Ministry of Commerce & Industry.' },
      { term: 'NFDB', meaning: 'National Fisheries Development Board (HQ: Hyderabad, est. 2006) under Ministry of Fisheries, Animal Husbandry & Dairying.' },
    ],
    coreConcepts: [
      'Know the exact headquarters of all 8 ICAR Fisheries Institutes (very frequent PYQ!).',
      'CIFT (Kochi) = Fishing & Fish Processing Technology; CMFRI (Kochi) = Marine Fisheries Research; CIFRI (Barrackpore) = Inland Fisheries.',
      'CIFA (Bhubaneswar) = Freshwater Aquaculture; CIBA (Chennai) = Brackishwater Aquaculture; CIFE (Mumbai) = Fisheries Education (Deemed University).',
      'NBFGR (Lucknow) = Fish Genetic Resources; DCFR (Bhimtal, Uttarakhand) = Coldwater Fisheries Research.',
    ],
    thanglishNote:
      'ICAR fisheries institutes & headquarters exam-la kandippa varum: Kochi-la CMFRI & CIFT; Chennai-la CIBA; Bhubaneswar-la CIFA; Mumbai-la CIFE; Barrackpore-la CIFRI; Lucknow-la NBFGR; Bhimtal-la DCFR; Hyderabad-la NFDB.',
    comparisonTable: {
      headers: ['Institute / Body', 'Full Focus', 'Headquarters'],
      rows: [
        ['CMFRI', 'Marine Fisheries Research', 'Kochi, Kerala'],
        ['CIFT', 'Fisheries Technology (Gear/Craft/Processing)', 'Kochi, Kerala'],
        ['CIFRI', 'Inland Fisheries Research', 'Barrackpore, West Bengal'],
        ['CIFA', 'Freshwater Aquaculture', 'Bhubaneswar, Odisha'],
        ['CIBA', 'Brackishwater Aquaculture', 'Chennai, Tamil Nadu'],
        ['CIFE', 'Fisheries Education (Deemed Univ)', 'Mumbai, Maharashtra'],
        ['NBFGR', 'Fish Genetic Resources', 'Lucknow, Uttar Pradesh'],
        ['DCFR', 'Coldwater Fisheries Research', 'Bhimtal, Uttarakhand'],
        ['MPEDA', 'Marine Products Export Development', 'Kochi, Kerala'],
        ['NFDB', 'National Fisheries Development Board', 'Hyderabad, Telangana'],
        ['FSI', 'Fishery Survey of India', 'Mumbai, Maharashtra'],
      ],
    },
    keyFacts: [
      'FAO (Food and Agriculture Organization) HQ: Rome, Italy; WorldFish HQ: Penang, Malaysia.',
      'BOBP-IGO (Bay of Bengal Programme Inter-Governmental Organisation) HQ: Chennai.',
      'PMMSY (Pradhan Mantri Matsya Sampada Yojana) was launched in 2020 for the Blue Revolution.',
    ],
    pyqConcepts: [
      'Headquarters of CMFRI, CIFT, CIBA, CIFA, CIFRI, CIFE, NBFGR, DCFR, MPEDA, NFDB.',
      'FAO headquarters (Rome) and PMMSY.',
    ],
    quickRevision: [
      'Kochi = CMFRI, CIFT, MPEDA; Chennai = CIBA; Mumbai = CIFE, FSI.',
      'Bhubaneswar = CIFA; Barrackpore = CIFRI; Lucknow = NBFGR; Bhimtal = DCFR.',
      'Hyderabad = NFDB; Rome = FAO.',
    ],
  },
  M12T02: {
    topicId: 'M12T02',
    definitions: [
      { term: 'UNCLOS (1982)', meaning: 'UN Convention on the Law of the Sea; defines Territorial Sea (12 NM), Contiguous Zone (24 NM), and EEZ (200 NM).' },
      { term: 'Indian Fisheries Act, 1897', meaning: 'Historic central legislation prohibiting use of dynamite/poison to kill fish; empowered states to frame fisheries rules.' },
      { term: 'MFRA (Marine Fishing Regulation Act)', meaning: 'State-level acts (e.g., Kerala MFRA 1980) demarcating fishing zones (e.g., reserving nearshore waters for traditional/artisanal fishers).' },
    ],
    coreConcepts: [
      'Maritime zones under UNCLOS: Internal waters → Territorial Sea (up to 12 nautical miles) → Contiguous Zone (24 NM) → Exclusive Economic Zone / EEZ (up to 200 NM) → High Seas.',
      'Wildlife (Protection) Act, 1972 protects endangered marine/freshwater species (e.g., Whale shark Rhincodon typus, sea cucumbers, sea turtles, Gangetic dolphin, sawfishes) under Schedule I.',
      'Coastal Aquaculture Authority (CAA) Act, 2005 regulates shrimp/coastal farms within 2 km of High Tide Line (HTL).',
      'CITES regulates international trade in endangered species (e.g., seahorses, sharks, corals).',
    ],
    thanglishNote:
      'UNCLOS-padi kadal-la 12 nautical miles Territorial sea, 200 nautical miles EEZ. Nearshore area-va traditional meenavargalukku reserve panna state-la MFRA (Marine Fishing Regulation Act) irukku. Whale shark, sea turtle, sea cucumber ellam Wildlife Protection Act 1972-la protected.',
    comparisonTable: {
      headers: ['Maritime Zone (UNCLOS)', 'Distance from Baseline', 'Coastal State Rights'],
      rows: [
        ['Territorial Sea', 'Up to 12 NM', 'Full sovereignty (airspace, water, seabed)'],
        ['Contiguous Zone', 'Up to 24 NM', 'Customs, fiscal, immigration, sanitary enforcement'],
        ['Exclusive Economic Zone (EEZ)', 'Up to 200 NM', 'Sovereign rights to explore/exploit living & non-living resources'],
      ],
    },
    keyFacts: [
      'Whale shark (Rhincodon typus) was the first fish placed under Schedule I of the Wildlife (Protection) Act, 1972 (in 2001).',
      'Fisheries is a State subject in India (Entry 21, State List), while fishing beyond territorial waters (12 NM to 200 NM EEZ) is Union List (Entry 57).',
      'CRZ (Coastal Regulation Zone) Notification under Environment (Protection) Act, 1986 governs coastal development.',
    ],
    pyqConcepts: [
      'UNCLOS maritime zones (12 NM Territorial, 200 NM EEZ).',
      'Indian Fisheries Act 1897, Wildlife Protection Act 1972, and CAA Act 2005.',
      'Constitutional division: State List (inland/territorial) vs Union List (beyond territorial waters).',
    ],
    quickRevision: [
      'Territorial Sea = 12 NM; Contiguous = 24 NM; EEZ = 200 NM.',
      'Indian Fisheries Act = 1897; Wildlife Act = 1972; CAA = 2005.',
      'Territorial waters = State List; EEZ beyond 12 NM = Union List.',
    ],
  },
  M12T03: {
    topicId: 'M12T03',
    definitions: [
      { term: 'Law of Demand', meaning: 'Other things equal, quantity demanded increases when price falls and decreases when price rises (inverse relationship).' },
      { term: 'Fixed Cost vs Variable Cost', meaning: 'Costs independent of output (pond lease, depreciation, interest) vs costs varying with output (seed, feed, fuel, labour).' },
      { term: 'Break-Even Point (BEP)', meaning: 'Output level where Total Revenue = Total Cost (zero profit, zero loss).' },
    ],
    coreConcepts: [
      'Fish is highly perishable, causing inelastic short-run supply at landing centres and wide price fluctuations unless cold-chain/ice is available.',
      'Fisherman’s share in consumer’s rupee increases when marketing channels are shorter (fewer middlemen) or via cooperatives (e.g., Matsyafed in Kerala).',
      'Project appraisal metrics: NPV (Net Present Value > 0), BCR (Benefit-Cost Ratio > 1), IRR (Internal Rate of Return > discount rate).',
      'Major export markets for Indian seafood (led by frozen shrimp L. vannamei): USA, China, EU, Japan, Vietnam.',
    ],
    thanglishNote:
      'Fixed cost-na meen valarkalanalum selavu aagum (pond rent, loan interest). Variable cost-na production-ku etha maari maarum (seed, feed, diesel). Loss illama, profit illama irukkura point Break-Even Point (BEP). Project nallatha-nu paaka BCR > 1 & NPV > 0 irukkanum.',
    formulas: [
      { name: 'Break-Even Quantity', formula: 'BEP = Fixed Cost / (Selling Price per unit - Variable Cost per unit)' },
      { name: 'Benefit-Cost Ratio (BCR)', formula: 'BCR = Present Worth of Benefits / Present Worth of Costs', note: 'Viable if BCR > 1' },
    ],
    keyFacts: [
      'Frozen shrimp accounts for the largest share of India’s seafood export earnings by value.',
      'Elasticity of demand (E_d) = % change in quantity demanded / % change in price.',
      'Blue Revolution / PMMSY provides institutional credit (Kisan Credit Card extended to fishers & fish farmers in 2018–19).',
    ],
    pyqConcepts: [
      'Fixed vs variable costs in aquaculture/fishing.',
      'Project evaluation criteria (NPV > 0, BCR > 1, IRR).',
      'India’s top seafood export item (frozen shrimp) and marketing efficiency.',
    ],
    quickRevision: [
      'Fixed cost = rent/depreciation; Variable = feed/seed/fuel.',
      'Viable project: NPV > 0, BCR > 1.',
      'Top Indian seafood export (value): Frozen shrimp.',
    ],
  },
  M12T04: {
    topicId: 'M12T04',
    definitions: [
      { term: 'Extension Education', meaning: 'Out-of-school informal education system helping fishers/farmers adopt scientific technologies to improve livelihoods.' },
      { term: 'Adopter Categories (Rogers)', meaning: 'Innovators (2.5%) → Early Adopters (13.5%) → Early Majority (34%) → Late Majority (34%) → Laggards (16%).' },
      { term: 'KVK (Krishi Vigyan Kendra)', meaning: 'District-level farm science centre conducting On-Farm Testing (OFT), Frontline Demonstrations (FLD), and vocational training.' },
    ],
    coreConcepts: [
      'Extension teaching methods: Individual (farm/home visit), Group (result demonstration, method demonstration, field day), Mass (radio, TV, mobile apps, exhibitions).',
      'Method demonstration shows HOW to do a skill (e.g., pituitary injection, net mending); Result demonstration proves WHY a practice is better over time (e.g., composite culture yield).',
      'Communication model (SMCR — Berlo): Source → Message → Channel → Receiver (+ Feedback).',
      'FFDA (Fish Farmers Development Agency) and BFDA (Brackishwater FDA) were established to promote aquaculture extension and subsidies.',
    ],
    thanglishNote:
      'Extension-na lab-la kandupudicha technology-a farmers/meenavargalku kondu pogurathu. Oru vishayam eppadi seiyanum-nu kaaturathu Method demonstration; athoda nalla result-a kaaturathu Result demonstration. Pudhu tech-a mudhalla try panravanga Innovators (2.5%).',
    keyFacts: [
      'Innovation-Decision Process stages (Rogers): Knowledge → Persuasion → Decision → Implementation → Confirmation.',
      'PRA (Participatory Rural Appraisal) uses community mapping, seasonal calendars, and transect walks.',
      'Matsya Setu is an online course/extension app developed by ICAR-CIFA & NFDB for fish farmers.',
    ],
    pyqConcepts: [
      'Method demonstration vs Result demonstration.',
      'Rogers’ adopter categories and percentages.',
      'Role of KVK (OFT, FLD) and FFDA.',
    ],
    quickRevision: [
      'Method demo = HOW to do; Result demo = WHY it works.',
      'Adopters: Innovators (2.5%), Early Adopters (13.5%), Early/Late Maj (34% each), Laggards (16%).',
      'KVK = OFT + FLD + Training.',
    ],
  },
  M13T01: {
    topicId: 'M13T01',
    definitions: [
      { term: 'Mean, Median & Mode', meaning: 'Measures of central tendency: arithmetic average, middle value, and most frequent value.' },
      { term: 'Standard Deviation (SD) & Variance', meaning: 'Measures of dispersion around the mean (SD = √Variance; Standard Error SE = SD / √n).' },
      { term: 'CRD vs RBD', meaning: 'Completely Randomized Design (homogeneous lab tanks) vs Randomized Block Design (accounts for 1 blocking factor like pond gradient).' },
    ],
    coreConcepts: [
      'Normal distribution is symmetric and bell-shaped: Mean = Median = Mode; ~68% data within ±1 SD, ~95% within ±1.96 SD.',
      'Student’s t-test compares means of 2 groups; ANOVA (F-test) compares means of ≥ 3 groups; Chi-square (χ²) tests categorical frequencies / goodness of fit.',
      'Correlation (r, -1 to +1) measures strength/direction of linear association; Regression (Y = a + bX) predicts Y from X.',
      'Null hypothesis (H₀) states no difference/effect; p < 0.05 rejects H₀ at 5% significance level (Type I error α = false positive).',
    ],
    thanglishNote:
      'Rendu group mean compare panna t-test; moonu allathu athukku mela group compare panna ANOVA (F-test). Category/frequency data-ku Chi-square (χ²) test. Experimental design-la lab tanks uniform-aa iruntha CRD; pond-la variation iruntha RBD use pannuvanga.',
    formulas: [
      { name: 'Standard Error (SE)', formula: 'SE = SD / √n' },
      { name: 'Coefficient of Variation (CV %)', formula: 'CV = (SD / Mean) × 100', note: 'Compares variability across datasets with different units' },
    ],
    comparisonTable: {
      headers: ['Statistical Test', 'Used For'],
      rows: [
        ['t-test', 'Comparing means of 2 groups'],
        ['ANOVA (F-test)', 'Comparing means of 3 or more groups'],
        ['Chi-square (χ²)', 'Association between categorical variables / goodness-of-fit'],
        ['Pearson r', 'Linear correlation (-1 to +1) between two continuous variables'],
      ],
    },
    keyFacts: [
      'Type I error (α): rejecting a true H₀; Type II error (β): failing to reject a false H₀ (Power = 1 - β).',
      'Latin Square Design (LSD) controls two sources of variation (rows and columns).',
      'Degrees of freedom for 1-sample t-test = n - 1; for r×c contingency χ² = (r - 1)(c - 1).',
    ],
    pyqConcepts: [
      'Choice of test: t-test vs ANOVA vs Chi-square.',
      'CRD vs RBD vs Latin Square Design.',
      'Standard Error, Coefficient of Variation, and Normal distribution properties.',
    ],
    quickRevision: [
      '2 means = t-test; ≥3 means = ANOVA; Counts = Chi-square.',
      'SE = SD / √n; CV = (SD / Mean) × 100.',
      'Normal curve: Mean = Median = Mode.',
    ],
  },
  M13T02: {
    topicId: 'M13T02',
    definitions: [
      { term: 'ppm (parts per million)', meaning: '1 mg/L in water (or 1 mg/kg in feed/solid); 1% = 10,000 ppm.' },
      { term: 'Spectrophotometer', meaning: 'Measures light absorbance at a specific wavelength using Beer-Lambert Law (A = ε · c · l) for nutrient/biochemical assays.' },
      { term: 'pH Meter & Refractometer', meaning: 'Measures H⁺ ion activity (-log[H⁺]) and salinity (via refractive index of seawater).' },
    ],
    coreConcepts: [
      'Unit conversions: 1 ha = 10,000 m² = 2.471 acres; 1 m³ = 1,000 litres; 1 ppm = 1 mg/L = 1 g/m³.',
      'Pond dosage calculation: Chemical needed (kg) = Area (m²) × Depth (m) × Dose (ppm) / 1,000.',
      'Chromatography: TLC, HPLC (vitamins, amino acids, toxins), GC (fatty acid methyl esters / FAMEs, volatile amines, pesticides).',
      'Electrophoresis (SDS-PAGE, agarose gel) separates proteins/DNA by molecular weight and charge.',
    ],
    thanglishNote:
      'Pond calculation-la 1 hectare = 10,000 m², 1 m³ = 1000 litres, 1 ppm = 1 mg/L = 1 gram per m³. So 1 hectare pond-la 1 metre depth iruntha total water 10,000 m³ — 1 ppm dose podanum-na 10 kg chemical venum! Salinity check panna Refractometer use pannuvanga.',
    formulas: [
      { name: 'Pond Volume & Chemical Dose', formula: 'Chemical (g) = Volume (m³) × Dose (ppm)', note: '1 m³ = 1,000 L; 1 ha·m = 10,000 m³' },
      { name: 'Beer-Lambert Law', formula: 'A = ε · c · l', note: 'Absorbance proportional to concentration (c) and path length (l)' },
      { name: 'Percentage to ppm', formula: '1% = 10,000 ppm', note: '1 ppt = 1,000 ppm' },
    ],
    keyFacts: [
      'For 1 hectare pond at 1 m depth (10,000 m³): 1 ppm dose requires exactly 10 kg of active chemical.',
      'Atomic Absorption Spectrophotometer (AAS) / ICP-MS measures heavy metals (Hg, Pb, Cd, As) in fish.',
      'Gas Chromatography (GC) is standard for fatty acid profiling (EPA/DHA) and pesticide residues.',
    ],
    pyqConcepts: [
      'Pond chemical dosage calculations (ha, m³, ppm).',
      '1% = 10,000 ppm; 1 ppt = 1,000 ppm; 1 ha = 10,000 m².',
      'Instruments: Refractometer (salinity), AAS (heavy metals), GC (fatty acids), Spectrophotometer (Beer-Lambert).',
    ],
    quickRevision: [
      '1 ppm = 1 mg/L = 1 g/m³; 1% = 10,000 ppm.',
      '1 ha × 1 m depth = 10,000 m³ → 1 ppm = 10 kg.',
      'Refractometer = salinity; AAS = heavy metals; GC = fatty acids.',
    ],
  },
};
