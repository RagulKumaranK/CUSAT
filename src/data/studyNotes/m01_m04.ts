import type { TopicStudyNote } from '../../types';

export const STUDY_NOTES_M01_M04: Record<string, TopicStudyNote> = {
  M01T01: {
    topicId: 'M01T01',
    definitions: [
      { term: 'Rigor mortis', meaning: 'Stiffening of fish muscle after death due to ATP depletion and irreversible actomyosin complex formation.' },
      { term: 'K-value', meaning: 'Freshness index based on ATP breakdown products: (HxR + Hx) / (ATP + ADP + AMP + IMP + HxR + Hx) × 100.' },
      { term: 'TVB-N', meaning: 'Total Volatile Basic Nitrogen; measures ammonia, DMA, and TMA produced during spoilage.' },
      { term: 'TMAO', meaning: 'Trimethylamine oxide; osmoregulatory compound in marine fish reduced by bacteria to fishy-smelling TMA.' },
    ],
    coreConcepts: [
      'Post-mortem stages: Pre-rigor (soft, elastic) → Rigor mortis (stiff) → Post-rigor (softening by autolytic enzymes) → Microbial spoilage.',
      'Chilling slows both autolytic enzymes and bacterial growth; ideal chilling temperature is 0°C to 2°C.',
      'Flake ice has high surface area and cools fish faster than block ice without bruising.',
      'CSW (Chilled Seawater) and RSW (Refrigerated Seawater) cool pelagic catches rapidly in bulk.',
    ],
    thanglishNote:
      'Meen sethathum mudhalla soft-aa irukkum (pre-rigor), apram ATP mudinjathum stiff aagum (rigor mortis). Ice pottu 0°C-la vachaa rigor delay aagum, spoilage bacteria slow aagum. Marine fish-la TMAO irukku — bacteria athai TMA-vaa maathumbothu than bad smell varuthu.',
    scientificNames: [
      { name: 'Shewanella putrefaciens', common: 'Major H₂S-producing spoilage bacterium in iced marine fish' },
      { name: 'Pseudomonas spp.', common: 'Aerobic psychrotrophic spoilage bacteria in chilled fish' },
      { name: 'Morganella morganii', common: 'Prolific histamine-forming bacterium in scombroid fish' },
    ],
    formulas: [
      { name: 'K-value (%)', formula: '[(HxR + Hx) / (ATP + ADP + AMP + IMP + HxR + Hx)] × 100', note: '< 20% = very fresh (sashimi grade); > 60% = spoiled' },
      { name: 'Standard Icing Ratio (Tropical)', formula: '1 : 1 (Ice : Fish by weight)', note: 'Can be 1:2 in insulated boxes in temperate zones' },
    ],
    comparisonTable: {
      headers: ['Method', 'Cooling Medium', 'Key Advantage'],
      rows: [
        ['Flake Ice', 'Thin ice flakes (~2 mm)', 'Fast heat transfer, no physical bruising'],
        ['Slurry Ice', 'Fine ice crystals in brine/water', 'Pumpable, rapid uniform contact'],
        ['CSW', 'Seawater + Ice', 'Good for bulk pelagic fish (sardine, mackerel)'],
        ['RSW', 'Mechanically cooled seawater', 'No ice needed on board; -1°C to 0°C'],
      ],
    },
    keyFacts: [
      'Histamine (scombroid poisoning) forms from free histidine by bacterial decarboxylation in tuna, mackerel, and sardine.',
      'IMP (Inosine monophosphate) gives fresh fish its desirable umami taste; Hx (hypoxanthine) gives bitterness.',
      'TVB-N limit for acceptable marine fish is generally 30–35 mg N / 100 g.',
    ],
    pyqConcepts: [
      'ATP degradation pathway: ATP → ADP → AMP → IMP → HxR → Hx.',
      'Cause of rigor mortis and effect of temperature on rigor onset.',
      'TMAO to TMA reduction and histamine formation in dark-muscled fish.',
    ],
    quickRevision: [
      'Chill to 0°C immediately; use 1:1 flake ice.',
      'K-value < 20% = very fresh; TMA/TVB-N rises in spoilage.',
      'Rigor mortis = ATP loss → actin + myosin lock.',
    ],
  },
  M01T02: {
    topicId: 'M01T02',
    definitions: [
      { term: 'Zone of Maximum Ice Crystal Formation', meaning: 'Temperature range -1°C to -5°C where ~75–80% of fish water freezes.' },
      { term: 'Quick Freezing', meaning: 'Passing through the thermal arrest zone (-1°C to -5°C) rapidly (typically < 30 min), forming small intracellular ice crystals.' },
      { term: 'Glazing', meaning: 'Dipping or spraying frozen fish with chilled water to form a thin ice coat that prevents dehydration and oxidation.' },
      { term: 'Freezer Burn', meaning: 'Irreversible surface dehydration and spongy texture caused by sublimation of ice during frozen storage.' },
    ],
    coreConcepts: [
      'Slow freezing forms large extracellular ice crystals that rupture cell membranes, causing high thaw drip loss.',
      'Recommended commercial frozen storage temperature for fish is -18°C to -20°C (or -30°C to -40°C for tuna).',
      'Plate freezers are used for block/packed fillets; Air blast freezers suit irregular shapes; Cryogenic freezers (liquid N₂ at -196°C, CO₂ at -78.5°C) give ultra-fast IQF.',
      'Common industrial refrigerants: Ammonia (R-717, toxic but high latent heat) and Freons/HFCs.',
    ],
    thanglishNote:
      'Fish-a vegama freeze panna (quick freezing) chinna ice crystals form aagum, cells damage aagathu. Slow-aa freeze panna periya crystals vanthu thaw pannumbothu water (drip) veliya pogum. Surface kaayama irukka mela thin ice layer podurathu than glazing.',
    formulas: [
      { name: 'COP (Coefficient of Performance)', formula: 'COP = Heat Removed (Refrigeration Effect) / Work Input' },
      { name: '1 Ton of Refrigeration (TR)', formula: '3.517 kW (or 12,000 BTU/hr)', note: 'Heat to freeze 1 short ton of water at 0°C in 24 h' },
    ],
    comparisonTable: {
      headers: ['Freezing Type', 'Crystal Size', 'Cell Damage', 'Thaw Drip'],
      rows: [
        ['Quick Freezing', 'Small, intracellular', 'Minimal', 'Low'],
        ['Slow Freezing', 'Large, extracellular', 'High membrane rupture', 'High'],
      ],
    },
    keyFacts: [
      'Fish muscle starts freezing at around -1°C to -2°C due to dissolved solutes.',
      'Cryogenic freezing uses Liquid Nitrogen (-196°C) or Liquid/Solid CO₂ (-78.5°C).',
      'Refrigeration cycle components: Compressor → Condenser → Expansion Valve → Evaporator.',
    ],
    pyqConcepts: [
      'Temperature range of maximum ice crystal formation (-1°C to -5°C).',
      'Purpose of glazing and cause of freezer burn.',
      'Ammonia (R-717) in fish processing plants and IQF vs plate freezers.',
    ],
    quickRevision: [
      'Thermal arrest zone: -1°C to -5°C.',
      'Frozen storage: -18°C to -20°C; Liquid N₂: -196°C.',
      'Glazing prevents freezer burn & lipid oxidation.',
    ],
  },
  M01T03: {
    topicId: 'M01T03',
    definitions: [
      { term: 'Commercial Sterility', meaning: 'Destruction of all pathogens and spoilage organisms capable of growing under normal non-refrigerated storage.' },
      { term: 'D-value (Decimal Reduction Time)', meaning: 'Time at a given temperature required to reduce microbial population by 90% (1 log cycle).' },
      { term: 'Z-value', meaning: 'Temperature change (°C or °F) needed to change the D-value by a factor of 10.' },
      { term: '12D Concept (Botulinum Cook)', meaning: 'Thermal process reducing Clostridium botulinum spores by 10¹² (F₀ ≈ 2.52 to 3.0 min at 121.1°C).' },
    ],
    coreConcepts: [
      'Canning steps: Dressing → Brining/Precooking → Exhausting (removes air/O₂) → Double Seaming → Retorting (121.1°C) → Cooling → Warehousing.',
      'Exhausting creates vacuum inside the can, prevents internal corrosion, and avoids excess pressure during retorting.',
      'Clostridium botulinum (anaerobic, spore-forming, neurotoxin) is the target pathogen in low-acid canned foods (pH > 4.6, like fish).',
      'Double seam inspection checks body hook, cover hook, overlap, and tightness.',
    ],
    thanglishNote:
      'Canning-la oxygen-a veliya anuppa "exhausting" pannuvanga, illana tin ulla rust aagum, heat pannumbothu burst aagum. Fish low-acid food (pH > 4.6), athunala Clostridium botulinum spores-a azhikka 121.1°C-la 12D process (retorting) pannuvanga.',
    scientificNames: [
      { name: 'Clostridium botulinum', common: 'Target heat-resistant anaerobic spore-former in canned fish' },
      { name: 'Geobacillus stearothermophilus', common: 'Thermophilic flat-sour spoilage indicator organism' },
    ],
    formulas: [
      { name: '12D Botulinum Cook', formula: 'F₀ = 12 × D₁₂₁.₁°C ≈ 2.52–3.0 min', note: 'D₁₂₁.₁ for C. botulinum ≈ 0.21 min; Z = 10°C' },
    ],
    comparisonTable: {
      headers: ['Can Defect', 'Appearance', 'Primary Cause'],
      rows: [
        ['Flipper', 'Flat ends; one end bulges if struck', 'Slight overfill or poor vacuum'],
        ['Springer', 'One end bulges; pressing pushes other out', 'Moderate gas or poor exhaust'],
        ['Soft Swell', 'Both ends bulged, yields to finger pressure', 'Bacterial gas production'],
        ['Hard Swell', 'Both ends bulged hard, cannot press in', 'Advanced microbial spoilage / H₂ gas'],
      ],
    },
    keyFacts: [
      'Enamel/lacquer coating inside cans (e.g., C-enamel with ZnO) prevents blackening (FeS) in sulphur-rich seafood.',
      'Precooking removes excess water from fish so packing medium (oil/brine) is not diluted.',
      'Chlorinated water (2–5 ppm) is used for cooling cans after retorting to prevent post-process contamination.',
    ],
    pyqConcepts: [
      'D-value, Z-value, and F₀ value definitions.',
      'Target organism in fish canning (Clostridium botulinum) and 121.1°C retort temperature.',
      'Purpose of exhausting, double seaming, and sulphur-resistant lacquer.',
    ],
    quickRevision: [
      'Target: C. botulinum (12D cook at 121.1°C).',
      'D-value = 90% kill time; Z-value = °C for 10× D change.',
      'Swell order: Flipper → Springer → Soft Swell → Hard Swell.',
    ],
  },
  M01T04: {
    topicId: 'M01T04',
    definitions: [
      { term: 'Water Activity (a_w)', meaning: 'Ratio of vapour pressure of food to pure water at same temperature (p/p₀); measures free water for microbes.' },
      { term: 'Hurdle Technology', meaning: 'Combining multiple mild preservation factors (salt, drying, pH, smoke, temperature) to inhibit spoilage.' },
      { term: 'Kench Curing', meaning: 'Dry salting where fish is stacked with salt and pickle drains away freely.' },
      { term: 'Mona Curing', meaning: 'Dry salting in tanks/pits where self-brine (pickle) is retained.' },
    ],
    coreConcepts: [
      'Pure water has a_w = 1.0. Most spoilage bacteria stop growing below a_w 0.91; moulds stop below 0.70–0.80.',
      'Drying occurs in two phases: Constant Rate Period (surface water evaporation) and Falling Rate Period (internal moisture diffusion).',
      'Cold smoking (20–30°C) preserves via smoke + salt without cooking; Hot smoking (70–80°C) cooks the fish.',
      'Liquid smoke and electrostatic smoking reduce PAH (polycyclic aromatic hydrocarbons like benzo[a]pyrene).',
    ],
    thanglishNote:
      'Fish-la irukka free water-a (water activity) kuraicha bacteria valarathu. Uppu (salt), veyil/dryer (drying), pukai (smoking) ellam serthu podurathu than Hurdle Technology. Dry salting-la thanni vadinja Kench curing; tank-la thanni thangi iruntha Mona/Pickle curing.',
    scientificNames: [
      { name: 'Halobacterium / Halococcus', common: 'Red/pink halophilic bacteria causing "pink" spoilage in salted fish' },
      { name: 'Wallemia sebi', common: 'Halophilic mould causing "dun" (brown spots) on dried salted fish' },
    ],
    formulas: [
      { name: 'Water Activity', formula: 'a_w = p / p₀ = ERH / 100', note: 'ERH = Equilibrium Relative Humidity (%)' },
    ],
    comparisonTable: {
      headers: ['Spoilage in Dried/Salted Fish', 'Causative Agent', 'Appearance'],
      rows: [
        ['Pink / Red spoilage', 'Halophilic bacteria (Halobacterium)', 'Pinkish-red slime on surface'],
        ['Dun spoilage', 'Halophilic mould (Wallemia sebi)', 'Chocolate-brown powdery spots'],
        ['Case hardening', 'Too-fast initial drying', 'Dry hard crust trapping moist core'],
      ],
    },
    keyFacts: [
      'Colombo curing uses salt + Malabar tamarind (Garcinia cambogia / kudampuli) for mackerel.',
      'Masmin is a traditional smoked, boiled, and sun-dried tuna product from Lakshadweep.',
      'Phenols in wood smoke give antioxidant and antimicrobial properties; formaldehyde & organic acids also contribute.',
    ],
    pyqConcepts: [
      'Minimum a_w for bacteria (~0.91), yeast (~0.88), and moulds (~0.80).',
      'Pink vs Dun spoilage in salted fish.',
      'Cold vs hot smoking temperatures and Masmin / Colombo curing.',
    ],
    quickRevision: [
      'a_w = p/p₀; bacteria need > 0.91.',
      'Pink = Halobacterium; Dun = Wallemia sebi.',
      'Cold smoke: 20–30°C; Hot smoke: 70–80°C.',
    ],
  },
  M01T05: {
    topicId: 'M01T05',
    definitions: [
      { term: 'Surimi', meaning: 'Stabilized myofibrillar fish protein concentrate obtained by washing minced fish meat and mixing with cryoprotectants.' },
      { term: 'Kamaboko', meaning: 'Traditional Japanese steamed/boiled fish gel product made from surimi.' },
      { term: 'FPC (Fish Protein Concentrate)', meaning: 'Stable, odourless, high-protein powder (>75–80% protein) from whole fish via solvent extraction.' },
      { term: 'Suwari (Setting)', meaning: 'Low-temperature gelation (25–40°C) of surimi paste mediated by endogenous transglutaminase.' },
    ],
    coreConcepts: [
      'Surimi washing removes sarcoplasmic (water-soluble) proteins, blood, fat, and TMAO, concentrating myofibrillar proteins (actin & myosin) for strong gelation.',
      'Cryoprotectants (4% sucrose + 4% sorbitol + 0.2–0.3% polyphosphates) prevent protein denaturation during frozen storage of surimi.',
      'Modori is gel weakening that occurs around 50–65°C due to heat-activated proteases.',
      'Battered & breaded products (fish fingers, cutlets, nuggets) use predust → batter → breading → flash frying → IQF.',
    ],
    thanglishNote:
      'Surimi-na meen sathai-a nalla wash panni sarcoplasmic protein, fat ellam eduthutu myofibrillar protein mattum vachu cryoprotectant (sugar + sorbitol) mix panni freeze pannuvanga. Itha vachu kamaboko, crab stick ellam seivanga.',
    comparisonTable: {
      headers: ['FPC Type', 'Fat Content', 'Characteristics'],
      rows: [
        ['Type A', '< 0.75%', 'Virtually odourless, tasteless, white/cream powder (>80% protein)'],
        ['Type B', '< 3%', 'Retains slight fishy flavour/odour'],
        ['Type C', '> 3%', 'Fish meal grade for animal/human use under hygienic conditions'],
      ],
    },
    keyFacts: [
      'Threadfin bream (Nemipterus spp.) and Alaska pollock are major raw materials for surimi.',
      'Transglutaminase (TGase) cross-links myosin heavy chains during suwari (setting).',
      'FPH (Fish Protein Hydrolysate) is produced by enzymatic (papain, bromelain, alcalase) hydrolysis.',
    ],
    pyqConcepts: [
      'Cryoprotectants used in surimi (sucrose + sorbitol + polyphosphate).',
      'Why surimi mince is washed (removal of sarcoplasmic proteins).',
      'Suwari vs Modori and FPC Type A specifications.',
    ],
    quickRevision: [
      'Surimi concentrates myofibrillar protein; cryoprotectants = sucrose + sorbitol + polyphosphate.',
      'Suwari = gel setting; Modori = gel weakening.',
      'FPC Type A: <0.75% fat, >80% protein.',
    ],
  },
  M01T06: {
    topicId: 'M01T06',
    definitions: [
      { term: 'Chitin', meaning: 'Linear polysaccharide (poly-β-(1→4)-N-acetyl-D-glucosamine) from crustacean shells (shrimp/crab).' },
      { term: 'Chitosan', meaning: 'Deacetylated derivative of chitin soluble in dilute organic acids; widely used as antimicrobial, flocculant, and edible film.' },
      { term: 'Fish Silage', meaning: 'Liquid protein product made by acidifying (formic/mineral acid) or fermenting fish waste using endogenous enzymes.' },
      { term: 'Isinglass', meaning: 'High-purity collagen from fish air bladder (swim bladder), used to clarify wine and beer.' },
    ],
    coreConcepts: [
      'Chitin extraction from shrimp shell: Demineralization (dilute HCl removes CaCO₃) → Deproteinization (dilute NaOH removes protein) → Chitin → Deacetylation (strong NaOH, high temp) → Chitosan.',
      'Fish meal production: Cooking → Pressing (separates press cake & press liquor) → Drying → Grinding; press liquor yields fish oil + stickwater.',
      'Fish liver oil (shark, cod) is rich in Vitamins A & D; fish body oil (sardine, menhaden) is rich in omega-3 PUFAs (EPA & DHA).',
      'Shark fin rays, squalene (deep-sea shark liver oil), and pearl essence (guanine crystals from scales) are high-value byproducts.',
    ],
    thanglishNote:
      'Eral (shrimp) thol-la irunthu HCl pottu calcium eduthu, NaOH pottu protein edutha Chitin kidaikkum. Athai strong NaOH-la boil panna Chitosan aagum. Meen swim bladder-la irunthu edukkurathu Isinglass (beer/wine clear panna use aagum).',
    scientificNames: [
      { name: 'Centrophorus spp.', common: 'Deep-sea sharks rich in squalene in liver oil' },
      { name: 'Sardinella longiceps', common: 'Indian oil sardine; major source of omega-3 fish body oil' },
    ],
    comparisonTable: {
      headers: ['Oil Type', 'Source', 'Key Bioactive'],
      rows: [
        ['Fish Liver Oil', 'Shark, Cod, Halibut liver', 'Vitamins A & D, Squalene (deep-sea sharks)'],
        ['Fish Body Oil', 'Oil sardine, Anchovy, Menhaden', 'Omega-3 PUFA (EPA 20:5, DHA 22:6)'],
      ],
    },
    keyFacts: [
      'Glucosamine is obtained by complete acid hydrolysis of chitin.',
      'Fish gelatin is extracted from fish skin/bones and has a lower melting/gelling point than mammalian gelatin.',
      'Ambergris is a waxy substance from sperm whale digestive tract (historically used in perfumery; regulated).',
    ],
    pyqConcepts: [
      'Chitin to chitosan steps (demineralization with HCl, deproteinization with NaOH, deacetylation).',
      'Source of isinglass (swim bladder) and pearl essence (guanine from scales).',
      'EPA & DHA in fish body oil vs Vitamins A & D in liver oil.',
    ],
    quickRevision: [
      'Shell → HCl (demineralize) → NaOH (deproteinize) → Chitin → strong NaOH → Chitosan.',
      'Isinglass = swim bladder; Squalene = deep-sea shark liver.',
      'Fish body oil = EPA + DHA; Liver oil = Vit A & D.',
    ],
  },
  M01T07: {
    topicId: 'M01T07',
    definitions: [
      { term: 'MAP (Modified Atmosphere Packaging)', meaning: 'Replacing air inside a package with a tailored gas mixture (CO₂, N₂, O₂) before sealing.' },
      { term: 'Retort Pouch', meaning: 'Flexible laminated pouch (typically PET / Aluminium foil / CPP) capable of withstanding 121°C thermal processing.' },
      { term: 'WVTR & OTR', meaning: 'Water Vapour Transmission Rate and Oxygen Transmission Rate; measures barrier quality of packaging films.' },
    ],
    coreConcepts: [
      'In MAP for lean fish, CO₂ (40–60%) inhibits aerobic bacteria, N₂ acts as inert filler to prevent pack collapse, and O₂ (optional) prevents anaerobic C. botulinum growth.',
      'Fatty fish MAP avoids O₂ (or uses vacuum) to prevent lipid rancidity.',
      'Retort pouch layers: Outer Polyester (PET, strength/print) → Middle Aluminium foil (total light/gas/moisture barrier) → Inner Cast Polypropylene (CPP, heat sealable, food grade).',
      'LDPE is flexible and moisture-barrier; HDPE is stiffer; PVDC and EVOH are high oxygen-barrier polymers.',
    ],
    thanglishNote:
      'MAP-na packet ulla irukka normal air-a eduthutu CO₂ (bacteria-va thadukka) + N₂ (packet surungama irukka) fill panrathu. Retort pouch-la 3 layers irukkum: veliya PET, naduvula Aluminium foil, ulla heat-seal panna CPP.',
    comparisonTable: {
      headers: ['Retort Pouch Layer', 'Material', 'Function'],
      rows: [
        ['Outer layer', 'PET (Polyester)', 'Mechanical strength, abrasion resistance, printing'],
        ['Middle layer', 'Aluminium Foil', 'Complete barrier to O₂, moisture, and light'],
        ['Inner layer', 'CPP (Cast Polypropylene)', 'Heat-sealing and food-contact safety'],
      ],
    },
    keyFacts: [
      'Vacuum packaging removes air to retard oxidative rancidity and aerobic spoilage.',
      'Active packaging includes oxygen scavengers, moisture absorbers, and antimicrobial films.',
      'Intelligent/smart packaging uses time-temperature indicators (TTI) and freshness sensors.',
    ],
    pyqConcepts: [
      '3-layer structure of retort pouch (PET / Al foil / CPP).',
      'Role of CO₂ and N₂ in MAP of fishery products.',
    ],
    quickRevision: [
      'Retort pouch = PET / Al / CPP (withstands 121°C).',
      'MAP: CO₂ inhibits bacteria, N₂ prevents collapse.',
      'EVOH/PVDC = O₂ barrier; LDPE/HDPE = moisture barrier.',
    ],
  },
  M02T01: {
    topicId: 'M02T01',
    definitions: [
      { term: 'Composite Fish Culture', meaning: 'Polyculture of compatible fast-growing Indian and exotic carps utilizing different pond ecological niches.' },
      { term: 'FCR (Feed Conversion Ratio)', meaning: 'Dry weight of feed given divided by wet weight gain of fish (lower FCR = better efficiency).' },
      { term: 'RAS (Recirculating Aquaculture System)', meaning: 'Intensive closed-loop culture system treating and reusing >90% of water via mechanical and bio-filtration.' },
      { term: 'Biofloc Technology (BFT)', meaning: 'Zero/minimal water exchange system using high C:N ratio (~10–15:1) to convert toxic ammonia into microbial protein.' },
    ],
    coreConcepts: [
      'Six-species composite carp culture: Catla (surface feeder), Silver carp (surface phytoplankton), Rohu (column feeder), Grass carp (macrophyte feeder), Mrigal & Common carp (bottom feeders).',
      'Extensive systems rely on natural food; Semi-intensive adds fertilization + supplementary feed; Intensive relies on complete pelleted feed + aeration.',
      'Integrated Fish Farming (IFF) combines fish with paddy, duck, pig, or poultry to recycle nutrients and reduce feed/fertilizer cost.',
      'Cage culture is practiced in reservoirs/lakes/sea; Pen culture encloses shallow coastal/backwater margins.',
    ],
    thanglishNote:
      'Composite fish culture-na oru kulathula 6 vithamana meen-a serthu valarkurathu — Catla/Silver carp mela, Rohu naduvula, Mrigal/Common carp adiyila, Grass carp pullu saapidum. Food waste aagama full pond use aagum.',
    scientificNames: [
      { name: 'Catla catla (Labeo catla)', common: 'Catla — surface zooplanktivore' },
      { name: 'Labeo rohita', common: 'Rohu — column/mid-water feeder' },
      { name: 'Cirrhinus mrigala', common: 'Mrigal — bottom detritivore' },
      { name: 'Hypophthalmichthys molitrix', common: 'Silver carp — surface phytoplanktivore' },
      { name: 'Ctenopharyngodon idella', common: 'Grass carp — herbivore (macrophytes)' },
      { name: 'Cyprinus carpio', common: 'Common carp — bottom omnivore' },
    ],
    formulas: [
      { name: 'FCR', formula: 'FCR = Total Feed Given (kg) / Net Fish Biomass Gain (kg)' },
      { name: 'Survival Rate (%)', formula: '(Number Harvested / Number Stocked) × 100' },
    ],
    comparisonTable: {
      headers: ['Carp Species', 'Feeding Zone', 'Primary Natural Food'],
      rows: [
        ['Catla', 'Surface', 'Zooplankton'],
        ['Silver carp', 'Surface', 'Phytoplankton'],
        ['Rohu', 'Column (mid-water)', 'Periphyton, decaying plants'],
        ['Grass carp', 'Column / Margin', 'Aquatic weeds / grasses'],
        ['Mrigal', 'Bottom', 'Detritus, benthic organisms'],
        ['Common carp', 'Bottom', 'Omnivorous bottom feeder'],
      ],
    },
    keyFacts: [
      'Biofloc requires maintaining Carbon : Nitrogen (C:N) ratio around 10:1 to 15:1 (using molasses, starch).',
      'RAS biofilters use Nitrosomonas (NH₃ → NO₂⁻) and Nitrobacter (NO₂⁻ → NO₃⁻).',
      'IMTA (Integrated Multi-Trophic Aquaculture) pairs fed finfish with extractive seaweeds and filter-feeding bivalves.',
    ],
    pyqConcepts: [
      'Feeding zones of the 6 composite carp species.',
      'C:N ratio and mechanism of Biofloc technology.',
      'RAS nitrification bacteria and Integrated Fish Farming combinations.',
    ],
    quickRevision: [
      'Surface: Catla (zoo), Silver (phyto); Column: Rohu, Grass; Bottom: Mrigal, Common.',
      'Biofloc C:N = 10–15:1; RAS uses Nitrosomonas & Nitrobacter.',
      'Lower FCR = better feed efficiency.',
    ],
  },
  M02T02: {
    topicId: 'M02T02',
    definitions: [
      { term: 'Freeboard', meaning: 'Vertical distance between maximum water level and the top (crest) of the pond dyke.' },
      { term: 'Monk', meaning: 'Concrete/brick outlet structure with grooved planks and screens used to regulate water level and drain the pond.' },
      { term: 'Slope (Side Slope)', meaning: 'Ratio of horizontal run to vertical rise of a dyke (e.g., 2:1 or 3:1) to prevent erosion.' },
    ],
    coreConcepts: [
      'Ideal aquaculture soil is clay-loam or sandy-clay (20–30% clay) to retain water without excessive cracking.',
      'Nursery ponds (0.02–0.05 ha, 1–1.5 m deep) hold spawn to fry; Rearing ponds (0.05–0.2 ha, 1.5–2 m) hold fry to fingerlings; Grow-out/stocking ponds (0.5–2 ha, 2–2.5 m) raise marketable fish.',
      'Pond orientation: longer axis parallel to prevailing wind improves natural oxygenation and wave mixing.',
      'Seepage is minimized by proper compaction, core trenches in dykes, or HDPE/LDPE lining in sandy soils.',
    ],
    thanglishNote:
      'Pond kattum bothu clay-loam soil best, illana thanni keela irangidum (seepage). Thanni level-க்கு mela dyke height irukkurathu than Freeboard. Thanni veliya anuppa use panra sluice/outlet structure-ku peru Monk.',
    comparisonTable: {
      headers: ['Pond Type', 'Stage Raised', 'Typical Depth', 'Duration'],
      rows: [
        ['Nursery pond', 'Spawn → Fry', '1.0 – 1.5 m', '15–20 days'],
        ['Rearing pond', 'Fry → Fingerling', '1.5 – 2.0 m', '2–3 months'],
        ['Stocking / Grow-out', 'Fingerling → Market size', '2.0 – 2.5 m', '8–12 months'],
      ],
    },
    keyFacts: [
      'Typical pond farm area allocation: Nursery (~5%), Rearing (~15–20%), Stocking/Grow-out (~70–75%).',
      'Dyke crest width is usually 1.5–3 m for walking/vehicle access; inner slope 2:1 to 3:1.',
      'Inlet and outlet should be at opposite ends with fine-mesh screens to exclude predators and prevent fish escape.',
    ],
    pyqConcepts: [
      'Ideal soil texture for fish ponds (clay-loam).',
      'Purpose of monk, freeboard, and core trench in pond dykes.',
      'Area ratio and depth of nursery, rearing, and grow-out ponds.',
    ],
    quickRevision: [
      'Best soil: Clay-loam; Dyke top above water = Freeboard.',
      'Outlet structure = Monk; Nursery → Rearing → Stocking.',
      'Grow-out occupies ~70–75% of farm water area.',
    ],
  },
  M02T03: {
    topicId: 'M02T03',
    definitions: [
      { term: 'Dissolved Oxygen (DO)', meaning: 'Oxygen gas dissolved in water; optimal > 5 mg/L for warm-water aquaculture.' },
      { term: 'Secchi Disc Visibility', meaning: 'Measure of water transparency/turbidity; ideal 30–40 cm indicates healthy plankton bloom.' },
      { term: 'Total Alkalinity', meaning: 'Capacity of water to neutralize acids (mainly HCO₃⁻ and CO₃²⁻); ideal 60–150 mg/L as CaCO₃.' },
      { term: 'Mahua Oil Cake', meaning: 'Plant piscicide (Bassia latifolia) containing saponin; kills weed fish at 200–250 ppm and later acts as organic manure.' },
    ],
    coreConcepts: [
      'DO fluctuates diurnally: lowest at dawn (respiration overnight) and highest in afternoon (photosynthesis).',
      'Toxic unionized ammonia (NH₃) increases with high pH and high temperature; nitrite (NO₂⁻) causes brown blood disease (methemoglobinemia).',
      'Liming (agricultural limestone CaCO₃, quicklime CaO, slaked lime Ca(OH)₂) raises soil/water pH, buffers alkalinity, and disinfects pond bottom.',
      'Pond fertilization uses organic manures (cow dung) + inorganic fertilizers (urea, SSP) to boost plankton.',
    ],
    thanglishNote:
      'Pond-la oxygen (DO) kaalaila (early morning) kammiya irukkum, athanala paddle wheel aerator poduvanga. Water transparency Secchi disc-la 30–40 cm iruntha nalla plankton irukku-nu artham. Soil pH adjust panna lime (sunnambu) poduvanga.',
    formulas: [
      { name: 'Winkler Method', formula: 'Standard titrimetric method for Dissolved Oxygen (DO)' },
      { name: 'Secchi Depth', formula: 'Ideal transparency = 30–40 cm in carp ponds' },
    ],
    comparisonTable: {
      headers: ['Parameter', 'Optimal Range (Carp/Shrimp)', 'If Too Low / High'],
      rows: [
        ['Dissolved Oxygen', '> 5.0 mg/L', '< 3 mg/L causes stress/asphyxiation'],
        ['pH', '7.0 – 8.5', 'High pH increases toxic NH₃'],
        ['Total Alkalinity', '60 – 150 mg/L (CaCO₃)', 'Low alkalinity causes wide pH swings'],
        ['Unionized Ammonia (NH₃)', '< 0.05 mg/L', 'Gill damage, mortality'],
        ['Nitrite (NO₂⁻)', '< 0.1 mg/L', 'Brown blood disease'],
      ],
    },
    keyFacts: [
      'Mahua oil cake (250 ppm) toxicity lasts ~15–20 days before stocking fish.',
      'Zeolite is used in shrimp ponds to adsorb ammonia; EDTA chelates heavy metals.',
      'Acid sulphate soils (common in coastal mangroves) contain pyrite (FeS₂) which oxidizes to H₂SO₄ when exposed to air.',
    ],
    pyqConcepts: [
      'Optimal DO, pH, alkalinity, and Secchi disc visibility.',
      'Mahua oil cake active ingredient (saponin) and dosage.',
      'Winkler method for DO and effect of pH/temperature on NH₃ toxicity.',
    ],
    quickRevision: [
      'DO > 5 mg/L (lowest at dawn); pH 7.0–8.5; Secchi 30–40 cm.',
      'Mahua oil cake = saponin (250 ppm); Nitrite = brown blood disease.',
      'Liming buffers pH and boosts alkalinity.',
    ],
  },
  M02T04: {
    topicId: 'M02T04',
    definitions: [
      { term: 'Scampi', meaning: 'Giant freshwater prawn (Macrobrachium rosenbergii); requires brackishwater for larval development.' },
      { term: 'Monosex Culture', meaning: 'Culturing only male tilapia (e.g., via 17α-methyltestosterone or YY supermales) to prevent unwanted breeding and stunting.' },
      { term: 'Air-Breathing Fishes', meaning: 'Species with accessory respiratory organs (Clarias, Heteropneustes, Anabas, Channa) suited to swampy/low-DO waters.' },
    ],
    coreConcepts: [
      'Macrobrachium rosenbergii adults live in freshwater, but berried females migrate to estuaries (10–15 ppt salinity) for larval hatching and metamorphosis.',
      'Ornamental fishes include livebearers (Guppy, Molly, Platy, Swordtail) and egg-layers (Goldfish, Koi, Angelfish, Fighter/Betta).',
      'Pangasius (Pangasianodon hypophthalmus) and GIFT Tilapia are major high-yield freshwater species.',
      'Coldwater aquaculture in India focuses on Rainbow trout (Oncorhynchus mykiss) and Mahseer (Tor spp.).',
    ],
    thanglishNote:
      'Scampi (Macrobrachium rosenbergii) periyavanga freshwater-la valarum, aana athaoda larvae valara brackishwater (10–15 ppt uppu thanni) venum. Tilapia sikiram kutti podum-nu male mattum valarkurathu monosex culture.',
    scientificNames: [
      { name: 'Macrobrachium rosenbergii', common: 'Giant freshwater prawn (Scampi)' },
      { name: 'Oreochromis niloticus', common: 'Nile tilapia (GIFT strain)' },
      { name: 'Clarias magur (C. batrachus)', common: 'Indian walking catfish (Magur)' },
      { name: 'Heteropneustes fossilis', common: 'Stinging catfish (Singhi)' },
      { name: 'Poecilia reticulata', common: 'Guppy (livebearer ornamental fish)' },
      { name: 'Carassius auratus', common: 'Goldfish (egg-laying ornamental fish)' },
    ],
    keyFacts: [
      'Male scampi show three morphotypes: Small Male (SM), Orange Claw (OC), and Blue Claw (BC — dominant).',
      'Trout requires cold, well-oxygenated running water (10–18°C, DO > 7–8 mg/L).',
      'Channa striatus (striped murrel) and Anabas testudineus (climbing perch) are high-value air-breathing fishes.',
    ],
    pyqConcepts: [
      'Brackishwater requirement for M. rosenbergii larval stages.',
      'Livebearer vs egg-layer ornamental fishes.',
      'Scientific names of Magur, Singhi, Tilapia, and Scampi.',
    ],
    quickRevision: [
      'Scampi larvae need 10–15 ppt brackishwater.',
      'Livebearers: Guppy, Molly, Platy, Swordtail.',
      'Monosex tilapia avoids overbreeding & stunting.',
    ],
  },
  M02T05: {
    topicId: 'M02T05',
    definitions: [
      { term: 'Litopenaeus vannamei', meaning: 'Pacific whiteleg shrimp; dominant exotic farmed shrimp in India (SPF stocks).' },
      { term: 'SPF (Specific Pathogen Free)', meaning: 'Shrimp broodstock/seed certified free of listed pathogens (e.g., WSSV, IHHNV, TSV, EHP).' },
      { term: 'Bivalve Raft/Rack Culture', meaning: 'Off-bottom farming of mussels and oysters using suspended ropes/racks in coastal waters.' },
    ],
    coreConcepts: [
      'Coastal shrimp farming evolved from Penaeus monodon (Black tiger shrimp) to L. vannamei due to SPF availability and higher stocking density.',
      'Finfish mariculture in India: Asian seabass (Lates calcarifer), Cobia (Rachycentron canadum), Silver pompano (Trachinotus blochii) in sea cages.',
      'Mud crab (Scylla serrata) fattening holds soft-shelled crabs in cages/pens for 2–4 weeks until shell hardens.',
      'Pearl culture uses Pinctada fucata (marine pearl oyster) via mantle tissue + nucleus implantation.',
    ],
    thanglishNote:
      'Kadal & brackishwater farming-la ippo L. vannamei (whiteleg shrimp) than அதிகம் valarkuranga, yenna SPF (disease-free) seed kidaikkuthu. Sea cage-la Cobia, Seabass, Pompano valarkuranga. Mussels & oysters rope-la katti rack/raft-la valarkuranga.',
    scientificNames: [
      { name: 'Penaeus monodon', common: 'Giant tiger prawn (Black tiger shrimp)' },
      { name: 'Litopenaeus vannamei', common: 'Pacific whiteleg shrimp' },
      { name: 'Lates calcarifer', common: 'Asian seabass (Bhetki)' },
      { name: 'Scylla serrata', common: 'Giant mud crab' },
      { name: 'Perna viridis', common: 'Asian green mussel' },
      { name: 'Pinctada fucata', common: 'Indian pearl oyster' },
    ],
    keyFacts: [
      'Optimal salinity for L. vannamei is wide (euryhaline: 5–35 ppt); P. monodon prefers 15–25 ppt.',
      'CAA (Coastal Aquaculture Authority) regulates coastal aquaculture farms in India.',
      'Kappaphycus alvarezii is the major carrageenan-yielding seaweed farmed on rafts in Tamil Nadu.',
    ],
    pyqConcepts: [
      'SPF shrimp (L. vannamei) vs P. monodon.',
      'Scientific names of green mussel, pearl oyster, seabass, and mud crab.',
      'CMFRI sea-cage mariculture species (Cobia, Pompano, Seabass).',
    ],
    quickRevision: [
      'L. vannamei = SPF whiteleg shrimp; P. monodon = Tiger shrimp.',
      'Sea cage fish: Lates calcarifer, Rachycentron canadum, Trachinotus blochii.',
      'Pearl oyster = Pinctada fucata; Green mussel = Perna viridis.',
    ],
  },
  M03T01: {
    topicId: 'M03T01',
    definitions: [
      { term: 'Hypophysation', meaning: 'Induced breeding of fish by injecting pituitary gland extract (PGE) containing gonadotropins.' },
      { term: 'Synthetic Inducing Agents', meaning: 'Ready-to-use GnRH analogue + dopamine antagonist formulations (e.g., Ovaprim, Ovatide, WOVA-FH).' },
      { term: 'HPG Axis', meaning: 'Hypothalamus (GnRH) → Pituitary (GtH-I/FSH & GtH-II/LH) → Gonad (steroids, maturation, spawning).' },
    ],
    coreConcepts: [
      'Indian Major Carps (IMCs) do not naturally spawn in confined ponds; they require riverine/bundh-like monsoon cues or induced breeding.',
      'Pituitary extract contains GtH; synthetic agents like Ovaprim contain sGnRH-a + Domperidone (dopamine blocker).',
      'Traditional carp hypophysation uses two doses for females (resolving dose 6 h after priming dose) and one dose for males; synthetic agents usually need only a single dose.',
      'Chinese/Eco-carp hatchery has 4 units: Broodstock pond → Breeding pool → Incubation (hatching) pool → Spawn collection chamber.',
    ],
    thanglishNote:
      'Carps pond-la thaana mutta podathu, athanala pituitary extract allathu Ovaprim/Ovatide injection pottu breed pannuvanga (induced breeding). Ovaprim-la GnRH + Domperidone irukku. Chinese circular hatchery-la thanni suthikitte irukkum, mutta keezha pogama irukka.',
    scientificNames: [
      { name: 'Cyprinus carpio', common: 'Common carp (donor of pituitary gland & pond-spawner)' },
    ],
    comparisonTable: {
      headers: ['Agent', 'Composition', 'Female Dosing'],
      rows: [
        ['Carp Pituitary Extract (CPE)', 'Natural GtH from donor fish', 'Priming (2–3 mg/kg) + Resolving (5–8 mg/kg)'],
        ['Ovaprim / Ovatide', 'sGnRH-a + Domperidone', 'Single dose (~0.3–0.5 mL/kg)'],
        ['hCG', 'Human Chorionic Gonadotropin', 'Used in catfish, seabass, grey mullet'],
      ],
    },
    keyFacts: [
      'HCG (Human Chorionic Gonadotropin) is widely used for inducing spawning in catfishes and marine fishes like seabass.',
      'Absolute fecundity = total eggs in ovary; Relative fecundity = eggs per kg body weight.',
      'GSI (Gonadosomatic Index) = (Gonad weight / Total body weight) × 100; peaks just before spawning.',
    ],
    pyqConcepts: [
      'Composition of Ovaprim/Ovatide (GnRH analogue + dopamine antagonist).',
      'Who pioneered induced breeding of IMCs in India (Hiralal Chaudhuri & K.H. Alikunhi, 1957).',
      'Units of Chinese circular carp hatchery and GSI formula.',
    ],
    quickRevision: [
      '1957: Chaudhuri & Alikunhi achieved first IMC induced breeding.',
      'Ovaprim = sGnRH-a + Domperidone (single dose).',
      'GSI = (Gonad wt / Body wt) × 100.',
    ],
  },
  M03T02: {
    topicId: 'M03T02',
    definitions: [
      { term: 'Spawn → Fry → Fingerling', meaning: 'Carp seed stages: Spawn (~6–8 mm, yolk absorbed), Fry (20–25 mm), Fingerling (80–100 mm).' },
      { term: 'Nauplius → Zoea → Mysis → Post-larva', meaning: 'Sequential larval stages of penaeid shrimp (Penaeus/Litopenaeus).' },
      { term: 'Eyestalk Ablation', meaning: 'Unilateral removal of eyestalk in female shrimp to remove GIH (Gonad Inhibiting Hormone) and induce maturation.' },
    ],
    coreConcepts: [
      'Carp eggs are non-adhesive, pelagic/demersal and swell on water absorption; Common carp eggs are adhesive (require aquatic weeds/kakabans).',
      'At ~27–30°C, carp eggs hatch in 14–18 hours; yolk sac is absorbed in ~72 hours (3 days), after which spawn must be fed/stocked.',
      'In penaeid shrimp hatcheries, Nauplius (6 substages, non-feeding, yolk) → Protozoea/Zoea (3 substages, algae) → Mysis (3 substages, algae + Artemia) → Post-larva (PL).',
      'Seed transport uses oxygen-filled polythene bags (1/3 water, 2/3 O₂) at cool temperatures.',
    ],
    thanglishNote:
      'Carp meen mutta 14–18 hours-la hatch aagum, 3 naal-la yolk sac mudinjathum Spawn aagum. Eral (shrimp) hatchery-la Nauplius → Zoea → Mysis → Post-larva (PL) stages irukku. Amma eral kannu (eyestalk) remove panna GIH hormone poidum, sikiram mutta podum.',
    comparisonTable: {
      headers: ['Shrimp Larval Stage', 'Substages', 'Primary Feed'],
      rows: [
        ['Nauplius (N1–N6)', '6', 'Non-feeding (endogenous yolk)'],
        ['Protozoea / Zoea (Z1–Z3)', '3', 'Microalgae (Chaetoceros, Skeletonema)'],
        ['Mysis (M1–M3)', '3', 'Microalgae + Artemia nauplii'],
        ['Post-larva (PL)', 'PL1–PL20', 'Artemia + formulated larval diet'],
      ],
    },
    keyFacts: [
      'Eyestalk X-organ–sinus gland complex secretes GIH (Gonad Inhibiting Hormone) and MIH (Molt Inhibiting Hormone).',
      'Macrobrachium rosenbergii has 11 zoeal stages before metamorphosing into PL.',
      'Bivalve larvae pass through Trochophore → Veliger (D-hinge) → Pediveliger → Spat.',
    ],
    pyqConcepts: [
      'Order of shrimp larval stages (Nauplius → Zoea → Mysis → PL).',
      'Reason for unilateral eyestalk ablation (removes GIH).',
      'Size/age of spawn, fry, and fingerling; common carp adhesive eggs.',
    ],
    quickRevision: [
      'Shrimp: Nauplius (6) → Zoea (3) → Mysis (3) → PL.',
      'Eyestalk ablation removes GIH (X-organ sinus gland).',
      'Carp hatching: 14–18 h; yolk absorption: ~72 h.',
    ],
  },
  M03T03: {
    topicId: 'M03T03',
    definitions: [
      { term: 'Live Feed', meaning: 'Living microscopic plants (microalgae) or animals (rotifers, Artemia, Moina) fed to fish/shrimp larvae.' },
      { term: 'Artemia (Brine Shrimp)', meaning: 'Anostracan crustacean whose dormant cysts hatch into protein-rich nauplii in 24 h at 28–30°C, 30–35 ppt.' },
      { term: 'Bioencapsulation (Enrichment)', meaning: 'Feeding live feeds (rotifers/Artemia) with HUFA-rich emulsions (EPA/DHA) before feeding them to marine larvae.' },
    ],
    coreConcepts: [
      'Microalgae (Chaetoceros, Skeletonema, Isochrysis, Nannochloropsis, Chlorella) are primary live feeds for shrimp zoea, bivalve larvae, and rotifer culture.',
      'Rotifers (Brachionus plicatilis, 100–250 µm) are the ideal first feed for small-mouthed marine finfish larvae.',
      'Artemia cysts can be decapsulated using sodium hypochlorite (bleach) to remove the chorion, disinfecting cysts and improving hatching.',
      'Freshwater cladocerans (Moina, Daphnia) and Tubifex worms are widely used for freshwater/ornamental fry.',
    ],
    thanglishNote:
      'Kutti meen & eral larvae-ku dry feed saapida theriyathu, athunala live feed tharuvanga. Mudhalla microalgae (Chaetoceros, Chlorella), apram Rotifer (Brachionus), apram Artemia nauplii. Artemia cyst-a bleach (hypochlorite) pottu shell edutha decapsulation.',
    scientificNames: [
      { name: 'Artemia salina / A. franciscana', common: 'Brine shrimp (live feed for fish & shrimp larvae)' },
      { name: 'Brachionus plicatilis', common: 'Marine rotifer (first feed for marine finfish larvae)' },
      { name: 'Chaetoceros calcitrans / Skeletonema costatum', common: 'Marine diatoms used in shrimp hatcheries' },
      { name: 'Isochrysis galbana', common: 'Flagellate microalga rich in DHA' },
      { name: 'Moina micrura / Daphnia spp.', common: 'Freshwater cladocerans (water fleas)' },
    ],
    keyFacts: [
      'Green-water technique uses Chlorella/Nannochloropsis in larval tanks to stabilize water quality and nourish rotifers.',
      'Artemia cysts hatch best under continuous aeration, light (>1000–2000 lux), pH 8.0–8.5, 28–30°C.',
      'Copepods provide superior natural HUFA profile for marine fish larvae compared to unenriched Artemia.',
    ],
    pyqConcepts: [
      'Scientific name of marine rotifer (Brachionus plicatilis) and brine shrimp (Artemia).',
      'Chemical used for Artemia cyst decapsulation (sodium hypochlorite).',
      'Green-water microalgae and diatoms used for shrimp zoea.',
    ],
    quickRevision: [
      'Microalgae: Chaetoceros, Isochrysis, Nannochloropsis.',
      'Rotifer: Brachionus plicatilis; Cladoceran: Moina, Daphnia.',
      'Artemia decapsulation: NaOCl; hatching: 24 h, 28–30°C, light.',
    ],
  },
  M03T04: {
    topicId: 'M03T04',
    definitions: [
      { term: 'Oviparous / Ovoviviparous / Viviparous', meaning: 'Egg-laying (most teleosts) / Eggs hatch inside mother using yolk (guppy, some sharks) / Placental nourishment (some sharks).' },
      { term: 'Anadromous vs Catadromous', meaning: 'Spawns in freshwater, grows in sea (Salmon, Hilsa) vs Spawns in sea, grows in freshwater (Eel, Anguilla).' },
      { term: 'Mouthbrooder', meaning: 'Fish that incubates fertilized eggs and fry inside the oral cavity (e.g., Oreochromis niloticus, Arius).' },
    ],
    coreConcepts: [
      'Most teleosts are dioecious (separate sexes) with external fertilization; elasmobranchs (sharks/rays) have internal fertilization via claspers.',
      'Hermaphroditism occurs in some marine fishes: Protandrous (male first → female, e.g., Asian seabass Lates calcarifer) and Protogynous (female first → male, e.g., groupers Epinephelus).',
      'Parental care strategies: Nest building (Gourami bubble nest, Stickleback, Tilapia pit), Mouthbrooding (Tilapia, sea catfish Arius), Brood pouch (Seahorse Hippocampus — male carries eggs!).',
    ],
    thanglishNote:
      'Fish-la perumbalum veliya thanni-la fertilization nadakkum (external), aana shark/ray-la claspers moolam ulla nadakkum (internal). Seahorse-la appa (male) vayithu pouch-la mutta vachu valarkkum. Tilapia vaai-la vachu protect pannum (mouthbrooder).',
    scientificNames: [
      { name: 'Hippocampus spp.', common: 'Seahorse (male brood pouch parental care)' },
      { name: 'Lates calcarifer', common: 'Asian seabass (protandrous hermaphrodite)' },
      { name: 'Tenualosa ilisha', common: 'Hilsa shad (anadromous)' },
      { name: 'Anguilla bengalensis', common: 'Freshwater eel (catadromous)' },
    ],
    comparisonTable: {
      headers: ['Term', 'Meaning', 'Example'],
      rows: [
        ['Protandrous', 'Male → Female sex change', 'Lates calcarifer (Seabass), Sparus aurata'],
        ['Protogynous', 'Female → Male sex change', 'Epinephelus (Grouper), Thalassoma'],
        ['Mouthbrooding', 'Eggs/larvae carried in mouth', 'Oreochromis (Tilapia), Arius'],
        ['Male Brood Pouch', 'Male incubates eggs in pouch', 'Hippocampus (Seahorse), Syngnathus'],
      ],
    },
    keyFacts: [
      'Mermaid’s purse is the leathery egg case of oviparous elasmobranchs (skates, dogfish).',
      'Viviparous teleosts (Poecilia/guppy, Gambusia) have a modified anal fin called gonopodium.',
      'Semelparous fishes spawn once and die (Pacific salmon, Anguilla); Iteroparous spawn multiple seasons.',
    ],
    pyqConcepts: [
      'Male parental care in Seahorse (Hippocampus) and mouthbrooding in Tilapia/Arius.',
      'Protandrous vs protogynous hermaphroditism examples.',
      'Claspers in elasmobranchs and gonopodium in livebearers.',
    ],
    quickRevision: [
      'Elasmobranchs: internal fertilization via claspers.',
      'Seabass = protandrous (M→F); Grouper = protogynous (F→M).',
      'Seahorse = male brood pouch; Tilapia = mouthbrooder.',
    ],
  },
  M04T01: {
    topicId: 'M04T01',
    definitions: [
      { term: 'Essential Amino Acids (EAA)', meaning: '10 amino acids fish cannot synthesize and must get from diet (Arginine, Histidine, Isoleucine, Leucine, Lysine, Methionine, Phenylalanine, Threonine, Tryptophan, Valine).' },
      { term: 'Protein Sparing Effect', meaning: 'Using adequate non-protein energy (lipids/carbohydrates) so dietary protein is used for growth rather than energy.' },
      { term: 'Pyloric Caeca', meaning: 'Finger-like pouches at the stomach-intestine junction in many fishes that increase surface area for digestion/absorption.' },
    ],
    coreConcepts: [
      'Fish require higher dietary protein (25–50%) than terrestrial livestock because they use protein efficiently for energy and excrete ammonia directly.',
      'Carnivores (seabass, trout) need 40–50% protein and utilize carbohydrates poorly; Herbivores/omnivores (carps, tilapia) need 25–35% protein and digest carbohydrates well.',
      'Essential Fatty Acids (EFA): Freshwater fish need n-3 and n-6 (linolenic 18:3n-3, linoleic 18:2n-6); Marine fish require preformed HUFA (EPA 20:5n-3 and DHA 22:6n-3).',
      'Vitamin C (ascorbic acid) deficiency causes broken back syndrome (scoliosis/lordosis) in fish.',
    ],
    thanglishNote:
      'Meenukku manushanga maari 10 essential amino acids (PVT TIM HALL) feed-la venum. Carnivore meenukku 40–50% protein venum, carp maari herbivore-ku 25–35% pothum. Marine meenukku EPA/DHA fat kandippa venum. Vitamin C kammi aana muthugu valaiyum (scoliosis/lordosis).',
    comparisonTable: {
      headers: ['Feeding Guild', 'Protein Need', 'Gut Length (RGL)', 'Carbohydrate Use'],
      rows: [
        ['Carnivore (Seabass, Trout)', '40–50%', 'Short (< 1× body length)', 'Poor'],
        ['Omnivore (Tilapia, Catfish)', '30–38%', 'Medium (1–3×)', 'Moderate'],
        ['Herbivore (Grass carp, Rohu)', '25–32%', 'Long (> 3× body length)', 'Good'],
      ],
    },
    keyFacts: [
      'Mnemonic for 10 EAA: PVT TIM HALL (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys).',
      'Carps lack a true acid-secreting stomach and pepsin; digestion is alkaline in the intestine.',
      'Cholesterol and phospholipids are essential dietary lipids for shrimp (they cannot synthesize cholesterol de novo).',
    ],
    pyqConcepts: [
      '10 essential amino acids and protein requirement of carps vs carnivores.',
      'EFA difference between freshwater (18:3n-3) and marine fish (EPA/DHA).',
      'Vitamin C deficiency (scoliosis/lordosis) and absence of true stomach in carps.',
    ],
    quickRevision: [
      '10 EAA = PVT TIM HALL.',
      'Carps: no true stomach, 25–35% protein.',
      'Marine fish need EPA & DHA; Shrimp need dietary cholesterol.',
    ],
  },
  M04T02: {
    topicId: 'M04T02',
    definitions: [
      { term: 'Pearson’s Square', meaning: 'Simple mathematical method to calculate mixing proportions of two feed ingredients to achieve a target protein level.' },
      { term: 'Antinutritional Factors (ANFs)', meaning: 'Compounds in plant ingredients (e.g., trypsin inhibitor in soybean, gossypol in cottonseed, phytic acid) that reduce nutrient utilization.' },
      { term: 'Extruded (Floating) Feed', meaning: 'Feed processed under high temperature, pressure, and moisture causing starch gelatinization and expansion so pellets float.' },
    ],
    coreConcepts: [
      'Conventional carp feed in India: 1:1 mixture of Rice bran (energy) and Groundnut oil cake / Mustard oil cake (protein).',
      'Fishmeal is the gold-standard protein source (~60–72% protein) with balanced EAA profile; soybean meal is the leading plant replacement.',
      'Heat treatment (toasting) destroys trypsin inhibitors and lectins in soybean meal.',
      'Binders (guar gum, CMC, gelatinized starch, wheat gluten) ensure water stability of shrimp/fish pellets.',
    ],
    thanglishNote:
      'Fish feed-la protein source-ku Fishmeal / Soybean meal / Groundnut oil cake use pannuvanga. Rice bran energy-kku. Renda mix panni exact protein % kondu vara Pearson Square formula use pannuvanga. Floating feed (extruded) podumbothu meen evlo saapiduthu-nu paaka easy.',
    formulas: [
      { name: 'Pearson’s Square', formula: 'Part A = |Target - %B|;  Part B = |Target - %A|', note: 'Proportion A = Part A / (Part A + Part B)' },
    ],
    comparisonTable: {
      headers: ['Plant Ingredient', 'Antinutritional Factor', 'Remedy'],
      rows: [
        ['Soybean meal', 'Trypsin inhibitor, phytate', 'Heat treatment / toasting, phytase'],
        ['Cottonseed meal', 'Gossypol', 'Ferrous sulphate / low-gossypol varieties'],
        ['Mustard/Rapeseed', 'Glucosinolates, erucic acid', 'Solvent extraction / breeding'],
      ],
    },
    keyFacts: [
      'Sinking pellets are preferred for bottom-feeding shrimp/mrighal; floating extruded pellets suit surface/column feeders.',
      'Shrimp pellets require high water stability (>2 hours) because shrimp nibble slowly.',
      'Astaxanthin / canthaxanthin are carotenoid pigments added to salmonid/ornamental feeds for colour.',
    ],
    pyqConcepts: [
      'Pearson’s square calculation for feed formulation.',
      'Antinutritional factors (trypsin inhibitor in soy, gossypol in cottonseed).',
      'Floating (extruded) vs sinking (steam-pelleted) feeds.',
    ],
    quickRevision: [
      'Traditional carp feed = Rice bran + GNOC (1:1).',
      'Soybean ANF = Trypsin inhibitor (destroyed by heat).',
      'Extrusion = floating feed via starch gelatinization.',
    ],
  },
  M04T03: {
    topicId: 'M04T03',
    definitions: [
      { term: 'SGR (Specific Growth Rate)', meaning: 'Percentage body weight gain per day: [(ln W₂ - ln W₁) / t] × 100.' },
      { term: 'PER (Protein Efficiency Ratio)', meaning: 'Wet weight gain (g) per unit dry protein consumed (g).' },
      { term: 'ANPU / PPV', meaning: 'Apparent Net Protein Utilization / Productive Protein Value = (Protein retained in body / Protein consumed) × 100.' },
    ],
    coreConcepts: [
      'Feed evaluation combines growth metrics (SGR, WG%), feed efficiency (FCR, FCE), and protein utilization (PER, ANPU).',
      'Digestibility is measured using an inert marker such as Chromic oxide (Cr₂O₃, 0.5–1%) in the diet without collecting all faeces.',
      'Condition Factor (K = W × 100 / L³) reflects plumpness and nutritional well-being of fish.',
    ],
    thanglishNote:
      'Feed nalla work aagutha-nu check panna FCR (kammiya irukkanum), PER & SGR (athigama irukkanum) paapanga. Fish evlo feed digest pannuthu-nu check panna Chromic oxide (Cr₂O₃) marker mix panni pottu test pannuvanga.',
    formulas: [
      { name: 'Specific Growth Rate (SGR %/day)', formula: '[(ln W₂ - ln W₁) / (t₂ - t₁)] × 100' },
      { name: 'Protein Efficiency Ratio (PER)', formula: 'Wet Weight Gain (g) / Crude Protein Intake (g)' },
      { name: 'Apparent Digestibility Coefficient (ADC %)', formula: '100 - [100 × (%Marker_feed / %Marker_faeces) × (%Nutrient_faeces / %Nutrient_feed)]' },
    ],
    keyFacts: [
      'FCR = 1 / FCE (Feed Conversion Efficiency).',
      'Chromic oxide (Cr₂O₃) is the standard inert external marker for digestibility trials.',
      'Proximate composition of feed (AOAC) measures moisture, crude protein (Kjeldahl N × 6.25), crude lipid (Soxhlet), crude fibre, and ash.',
    ],
    pyqConcepts: [
      'Formulas for SGR, FCR, and PER.',
      'Inert marker used in fish digestibility studies (Chromic oxide).',
      'Kjeldahl factor (6.25) for crude protein estimation.',
    ],
    quickRevision: [
      'SGR = [(ln W₂ - ln W₁)/t] × 100; PER = Weight gain / Protein intake.',
      'Digestibility marker = Cr₂O₃ (Chromic oxide).',
      'Crude protein = Kjeldahl Nitrogen × 6.25.',
    ],
  },
};
