import { VehiclePart } from '../types';

export const VEHICLE_PARTS: VehiclePart[] = [
  // --- AUTOMOBILE ---
  {
    id: 'part-rad-01',
    nameEn: 'Radiator',
    nameIt: 'Radiatore',
    nameAm: 'ራዲያተር',
    category: 'automobile',
    system: 'engine',
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የሞተር ሙቀትን በውሃ እና በወኪል ፈሳሽ (Coolant) አማካኝነት የሚቀንስ እና ሞተር እንዳይቃጠል የሚያደርግ አካል ነው።',
    descriptionEn: 'Heat exchanger used to cool internal combustion engines by circulating coolant through fins.',
    maintenanceTipAm: 'ሁልጊዜ የራዲያተር ውሃ መጠንን እና የቱቦዎች መፍሰስን በየጠዋቱ ያረጋግጡ።',
    maintenanceTipEn: 'Check coolant level and hose connections every morning before starting.'
  },
  {
    id: 'part-pst-02',
    nameEn: 'Piston',
    nameIt: 'Pistone',
    nameAm: 'ፒስተን',
    category: 'automobile',
    system: 'engine',
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'በሲሊንደር ውስጥ ወደ ላይ እና ወደ ታች በመንቀሳቀስ የነዳጅ እና አየር መቃጠል ኃይልን ወደ ሜካኒካል እንቅስቃሴ የሚቀይር የሞተር ክፍል ነው።',
    descriptionEn: 'A sliding cylinder component that transfers force from expanding combustion gases to the crankshaft.',
    maintenanceTipAm: 'የሞተር ዘይት በወቅቱ ካልተቀየረ ፒስተን እና ሪንግ በግጭት ይበላሻሉ።',
    maintenanceTipEn: 'Ensure timely engine oil changes to prevent piston ring wear and friction damage.'
  },
  {
    id: 'part-dif-03',
    nameEn: 'Differential',
    nameIt: 'Differenziale',
    nameAm: 'ዲፈረንሻል',
    category: 'automobile',
    system: 'transmission',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'መኪናው ሲታጠፍ የግራ እና የቀኝ ጎማዎች በተختلف ፍጥነት እንዲሽከረከሩ የሚያስችል የማርሽ ስርዓት ነው።',
    descriptionEn: 'A gear train with three shafts that allows outer drive wheels to rotate faster than inner drive wheels during turns.',
    maintenanceTipAm: 'የዲፈረንሻል ዘይት (Gear Oil) በየ 40,000 ኪ.ሜ መፈተሽ እና መለወጥ አለበት።',
    maintenanceTipEn: 'Inspect and replace differential gear oil every 40,000 km.'
  },
  {
    id: 'part-clt-04',
    nameEn: 'Clutch Disc',
    nameIt: 'Frizione',
    nameAm: 'ፍሪሲዮን',
    category: 'automobile',
    system: 'transmission',
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የሞተርን ኃይል ከማርሽ ሳጥን (Gearbox) ጋር የሚያያዝ እና የሚለያይ የመጋጨት ዲስክ ነው።',
    descriptionEn: 'Friction disc used to engage and disengage power transmission from the engine to the gearbox.',
    maintenanceTipAm: 'እግርን በፍሪሲዮን ፔዳል ላይ አሳርፎ መንዳት (Clutch riding) ፍሪሲዮኑን በፍጥነት ያቃጥላል።',
    maintenanceTipEn: 'Avoid resting your foot on the clutch pedal while driving to prevent friction plate burnout.'
  },
  {
    id: 'part-alt-05',
    nameEn: 'Alternator',
    nameIt: 'Alternatore',
    nameAm: 'አልተርኔተር',
    category: 'automobile',
    system: 'electrical',
    imageUrl: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'ሞተሩ ሲሰራ ኤሌክትሪክ በማመንጨት ባትሪውን የሚሞላ እና ለመብራቶች እና ኤሌክትሮኒክስ ኤሌክትሪክ የሚያቀርብ ገነሬተር ነው።',
    descriptionEn: 'An electric generator that charges the battery and powers the electrical system when the engine is running.',
    maintenanceTipAm: 'የአልተርኔተር ቀበቶ (V-Belt) መወጠርና አለመላላቱን በየጊዜው ያረጋግጡ።',
    maintenanceTipEn: 'Check the alternator drive belt tension regularly for optimal charging.'
  },
  {
    id: 'part-brk-06',
    nameEn: 'Brake Pad / Disc',
    nameIt: 'Pastiglia / Disco',
    nameAm: 'ፓስቲያ / ፍሬን ዲስክ',
    category: 'automobile',
    system: 'braking',
    imageUrl: 'https://images.unsplash.com/photo-1600706432520-2c7001402a50?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'በጎማው ዲስክ ላይ በመጫን የመኪናውን ፍጥነት የሚቀንስ ወይም ሙሉ በሙሉ የሚያቆም የፍሬን አካል ነው።',
    descriptionEn: 'Steel backing plates with friction material that press against the brake rotor to slow or stop the vehicle.',
    maintenanceTipAm: 'የፓስቲያ ውፍረት ከ 3 ሚሊሜትር ካነሰ ወዲያውኑ መለወጥ አለበት።',
    maintenanceTipEn: 'Replace brake pads when friction lining thickness drops below 3mm.'
  },

  // --- PUBLIC TRANSPORT (BUS) ---
  {
    id: 'part-airbrk-07',
    nameEn: 'Pneumatic Air Brake Compressor',
    nameIt: 'Compressore d\'Aria',
    nameAm: 'የአየር ፍሬን ኮምፕረሰር',
    category: 'bus',
    system: 'braking',
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'በትልልቅ አውቶቡሶችና ከባድ ተሽከርካሪዎች ላይ የታመቀ አየር በማመንጨት ለሃይለኛ የአየር ፍሬን (Air Brake) ሲሊንደሮች የሚያቀርብ አካል ነው።',
    descriptionEn: 'Engine-driven pump that pumps compressed air into the air reservoirs for heavy-duty pneumatic bus braking.',
    maintenanceTipAm: 'የአየር ታንክ እርጥበትና ውሃን በየቀኑ በቫልቭ (Drain Valve) በኩል ማፍሰስ ያስፈልጋል።',
    maintenanceTipEn: 'Drain moisture and water condensate from air storage tanks daily.'
  },
  {
    id: 'part-bussusp-08',
    nameEn: 'Air Suspension Bellows',
    nameIt: 'Sospensione Pneumatica',
    nameAm: 'የአየር ሶስፔንሽን (ባልንቦላ)',
    category: 'bus',
    system: 'suspension',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'ለተሳፋሪዎች ምቾት የታመቀ አየር በመጠቀም ድንጋጤንና የጎዳና ላይ መወዛወዝን የሚቀንስ የዘመናዊ አውቶቡስ ሶስፔንሽን ነው።',
    descriptionEn: 'Heavy-duty rubber bladders filled with compressed air that absorb road shocks for passenger comfort.',
    maintenanceTipAm: 'የአየር መሾለክ (Air Leakage) እና የጎማ ቦርሳ መሸረፍን በየቀኑ ያረጋግጡ።',
    maintenanceTipEn: 'Inspect air bellows daily for punctures, cracks, or pneumatic pressure drops.'
  },
  {
    id: 'part-busdoor-09',
    nameEn: 'Pneumatic Passenger Door Actuator',
    nameIt: 'Attuatore Porta',
    nameAm: 'የአየር በር መክፈቻ ሲሊንደር',
    category: 'bus',
    system: 'body',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የሕዝብ ማጓጓዣ አውቶቡስ በሮች በአየር ግፊት በደህነነት እንዲከፈቱና እንዲዘጋ የሚያደርግ የሲሊንደር ስርዓት ነው።',
    descriptionEn: 'Pneumatic door cylinder system allowing safe automated opening and closing of passenger doors.',
    maintenanceTipAm: 'የበሩ ድንገተኛ መክፈቻ (Emergency Release Valve) በትክክል መስራቱን በየቀኑ ያረጋግጡ።',
    maintenanceTipEn: 'Verify emergency manual release valves on all bus doors before passenger service.'
  },

  // --- COMMERCIAL PICKUP ---
  {
    id: 'part-pick-leaf-10',
    nameEn: 'Leaf Spring Assembly',
    nameIt: 'Balestra',
    nameAm: 'ባሌስትራ (የቅጠል ስፕሪንግ)',
    category: 'pickup',
    system: 'suspension',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'ከባድ ጭነት በሚጫኑ የፒክአፕና የጭነት መኪኖች ላይ ጭነቱን ለመሸከም የሚያገለግል በርካታ የብረት ቅጠሎች ስብስብ ነው።',
    descriptionEn: 'A simple form of spring commonly used for suspension in commercial pickup trucks carrying heavy loads.',
    maintenanceTipAm: 'የባሌስትራ ቡሾች (Bushing) እና U-Bolt መወጠራቸውን በመደበኛነት ይፈትሹ።',
    maintenanceTipEn: 'Check leaf spring U-bolts and rubber center bushings for wear or looseness.'
  },
  {
    id: 'part-pick-turbo-11',
    nameEn: 'Turbocharger',
    nameIt: 'Turbocompressore',
    nameAm: 'ቱርቦ ቻርጀር',
    category: 'pickup',
    system: 'engine',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የወጣውን የጭስ ጋዝ ኃይል በመጠቀም ወደ ሞተሩ አየር በግፊት በመስደድ የዲዜል ሞተር ጉልበትን የሚያሳድግ መሳሪያ ነው።',
    descriptionEn: 'Turbine-driven forced induction device that increases internal combustion engine efficiency and power output.',
    maintenanceTipAm: 'ከከባድ ጉዞ በኋላ ሞተሩን ወዲያውኑ አያጥፉ፤ ቱርቦው እንዲቀዘቅዝ ለ 2 ደቂቃ በነጻ (Idle) ያንቀሳቅሱ።',
    maintenanceTipEn: 'Allow turbocharger to cool down at idle for 1-2 minutes before shutting off after heavy loads.'
  },
  {
    id: 'part-pick-transfer-12',
    nameEn: 'Transfer Case (4WD)',
    nameIt: 'Riduttore (4x4)',
    nameAm: 'ትራንስፈር ኬዝ (4x4 ማርሽ)',
    category: 'pickup',
    system: 'transmission',
    imageUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የሞተርን ጉልበት ወደ አራቱም ጎማዎች (4WD) የሚያከፋፍል እና በጭቃና አሸዋ መንገድ ላይ ተጨማሪ ጉልበት የሚያስገኝ ማርሽ ነው።',
    descriptionEn: 'Part of a four-wheel-drive system that splits power between front and rear axles.',
    maintenanceTipAm: '4x4 ማርሽ በደረቅ አስፋልት መንገድ ላይ ጥቅም ላይ መዋል የለበትም።',
    maintenanceTipEn: 'Do not engage 4WD Lock mode on dry paved roads to prevent driveline windup.'
  },

  // --- HEAVY FREIGHT TRUCK ---
  {
    id: 'part-truck-fifth-13',
    nameEn: 'Fifth Wheel Coupling',
    nameIt: 'Ralla di Aggancio',
    nameAm: 'ራላ (የተሳቢ ማሰሪያ)',
    category: 'truck',
    system: 'body',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'የከባድ የጭነት መኪና (ትራክተር) ከተሳቢው (Semi-trailer) ጋር በጥብቅ እና በደህንነት የሚያያዝበት ትልቅ የብረት ሳህንና ቁልፍ ነው።',
    descriptionEn: 'Heavy duty coupling link between the tractor unit and the semi-trailer.',
    maintenanceTipAm: 'የራላውን ወለል ሁልጊዜ በቅባት (Grease) ማለስለስ እና የኪንግፒን (Kingpin) መቆለፊያን ማረጋገጥ ያስፈልጋል።',
    maintenanceTipEn: 'Keep the fifth wheel plate well greased and inspect kingpin locking mechanism before every haul.'
  },
  {
    id: 'part-truck-retarder-14',
    nameEn: 'Engine Retarder / Jake Brake',
    nameIt: 'Rallentatore idraulico',
    nameAm: 'የሞተር ፍሬን (ሬታርደር)',
    category: 'truck',
    system: 'braking',
    imageUrl: 'https://images.unsplash.com/photo-1586191582152-475176b6e408?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'በቁልቁለት መንገድ ላይ የከባድ መኪናን ፍጥነት ያለ አገልግሎት ፍሬን (Foot Brake) ማሞቅ የሚቀንስ የሞተር መጭመቂያ ፍሬን ነው።',
    descriptionEn: 'Auxiliary braking system that slows heavy trucks using compression release or hydraulic resistance.',
    maintenanceTipAm: 'በተንሸራታች እና እርጥብ መንገድ ላይ ሬታርደር ሲጠቀሙ ተሳቢው እንዳይወዛወዝ (Jackknife) ይጠንቀቁ።',
    maintenanceTipEn: 'Use engine retarders cautiously on slippery surfaces to prevent tractor-trailer jackknifing.'
  },
  {
    id: 'part-truck-interaxle-15',
    nameEn: 'Inter-Axle Differential Lock',
    nameIt: 'Blocco Differenziale',
    nameAm: 'የተሻጋሪ አክስል ዲፈረንሻል ቁልፍ',
    category: 'truck',
    system: 'transmission',
    imageUrl: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80&w=800',
    descriptionAm: 'በሁለቱ የኋላ ድርብ አክስሎች መካከል ጉልበትን እኩል በማካፈል መኪናው ከባድ አሸዋ ወይም ጭቃ ውስጥ ሲሰጥም የሚያወጣ ቁልፍ ነው።',
    descriptionEn: 'Locks tandem drive axles together so both axles turn at the same speed for maximum off-road traction.',
    maintenanceTipAm: 'መኪናው ከተራመደ እና ጭቃው ካለቀ በኋላ ዲፈረንሻል ቁልፉን ወዲያውኑ ይፍቱ።',
    maintenanceTipEn: 'Disengage inter-axle lock as soon as maximum traction is no longer required.'
  }
];
