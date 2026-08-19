import { Question } from '../types';

export const QUESTIONS_BANK: Question[] = [
  // ==========================================
  // CATEGORY 1: Vehicle Mechanics (ቴክኒክና መካኒክስ)
  // ==========================================
  {
    id: 'mech-001',
    category: 'mechanics',
    questionAm: 'የተሽከርካሪዎ የሞተር ሙቀት መለኪያ (Temperature Gauge) ድንገት ወደ ቀይ ዞን (Hot) ካቀና ምን ማድረግ አለብዎት?',
    questionEn: 'If your vehicle temperature gauge suddenly spikes into the red zone, what should you do immediately?',
    optionsAm: [
      'ፍጥነት በመጨመር አየር ሞተሩን እንዲቀዘቅዝ ማድረግ',
      'ተሽከርካሪውን ወዲያውኑ ከአስፋልቱ ውጪ ደህነኛ ቦታ አቁሞ ሞተሩን ማጥፋት',
      'የራዲያተር ክዳንን ወዲያውኑ በመክፈት ቀዝቃዛ ውሃ መጨመር',
      'በዝቅተኛ ማርሽ መጓዝ መቀጠል'
    ],
    optionsEn: [
      'Increase speed to air-cool the engine',
      'Pull over safely off the road and turn off the engine immediately',
      'Open the radiator cap right away and add cold water',
      'Continue driving in a lower gear'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ሞተር ሲሞቅ ወዲያውኑ ደህንነቱ በተጠበቀ ቦታ ማቆም እና ማጥፋት ይገባል። የሞቀ ራዲያተር ክዳን ወዲያውኑ መክፈት በከፍተኛ ግፊት የሚወጣ የፈላ ውሃ ስለሚያቃጥል አደገኛ ነው!',
    explanationEn: 'Never open a hot radiator cap immediately due to risk of severe steam burns. Safely stop and turn off engine.'
  },
  {
    id: 'mech-002',
    category: 'mechanics',
    questionAm: 'በመንዳት ላይ ሳሉ የፍሬን ፔዳል (Brake Pedal) ወደ ታች ሙሉ በሙሉ ቢሰጥም እና ፍሬን ባይዝ (Brake Failure) የመጀመሪያው እርምጃ ምንድነው?',
    questionEn: 'If the brake pedal goes all the way to the floor without stopping the car, what is your first response?',
    optionsAm: [
      'የእጅ ፍሬን (Handbrake) በከፍተኛ ኃይል ወዲያውኑ ሳቦ ማድረግ',
      'የፍሬን ፔዳሉን በፍጥነት እየደጋገሙ በመጫን (Pump) የአየር/ዘይት ግፊት ለመፍጠር መሞከር እና ማርሽ ወደ ዝቅተኛ መቀየር',
      'ሞተሩን በማጥፋት መሪውን መቆለፍ',
      'መኪናውን ወደ መንገድ ዳር ድንጋይ ማጋጨት'
    ],
    optionsEn: [
      'Pull the handbrake abruptly with full force',
      'Pump the brake pedal rapidly to rebuild hydraulic pressure and downshift to lower gears',
      'Turn off the ignition key to lock steering',
      'Steer into a roadside barrier'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የፍሬን ፔዳሉን ደጋግሞ መጫን (Pumping) የቀረውን የግፊት ኃይል ሊመልስ ይችላል፤ ከዚያም የሞተር ፍሬን (Engine Braking) ለመጠቀም ማርሽ ወደ ዝቅተኛ (1ኛ/2ኛ) መቀየር ያዝጋታል።',
    explanationEn: 'Pumping the brake pedal can restore hydraulic pressure. Downshifting uses engine compression to slow down safely.'
  },
  {
    id: 'mech-003',
    category: 'mechanics',
    questionAm: 'በተሽከርካሪ ሞተር ውስጥ የሞተር ዘይት (Engine Oil) ዋነኛ ጥቅም ምንድነው?',
    questionEn: 'What is the primary function of engine oil in an internal combustion engine?',
    optionsAm: [
      'የነዳጅ አጠቃቀምን መቀነስ ብቻ',
      'በተንቀሳቃሽ የሞተር ክፍሎች መካከል የሚፈጠር ግጭትን መቀነስ፣ ማቀዝቀዝ እና ማጽዳት',
      'የባትሪ ኃይል እንዲጨምር ማድረግ',
      'የጭስ ማውጫ ድምጽን መቀነስ'
    ],
    optionsEn: [
      'Only to decrease fuel consumption',
      'Reduce friction between moving metal components, cool, and clean internal parts',
      'Increase electrical battery power',
      'Muffle exhaust noise'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የሞተር ዘይት የብረት ለብረት ግጭትን ይከላከላል፣ የሞተር ሙቀትን ይወስዳል እንዲሁም የብረት ቅንጣቶችን በማጠብ ሞተሩ እንዳይበላሽ ያደርጋል።',
    explanationEn: 'Engine oil lubricates moving internal parts, reduces friction heat, and prevents premature metal wear.'
  },
  {
    id: 'mech-004',
    category: 'mechanics',
    questionAm: 'በተሽከርካሪዎ ሰረዝ (Dashboard) ላይ የባትሪ ምስል ያለው መብራት (Battery/Charging Light) ቢበራ ትርጉሙ ምንድነው?',
    questionEn: 'What does an illuminated battery warning light on your dashboard signify?',
    optionsAm: [
      'ባትሪው ሙሉ በሙሉ ተሞልቷል',
      'አልተርኔተሩ (Alternator) ወይም የባትሪ መሙያ ስርዓቱ በትክክል ኤሌክትሪክ አያመነጨውም',
      'የመኪናው መብራቶች በሙሉ ተበላሽተዋል',
      'የነዳጅ መጠን አልቋል'
    ],
    optionsEn: [
      'The battery is fully charged',
      'The alternator or electrical charging system is failing to charge the battery',
      'All exterior lights are faulty',
      'Fuel reserve is empty'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የባትሪ ምልክት መብራት ሲበራ አልተርኔተሩ (Alternator) ኤሌክትሪክ ማመንጨት ማቆሙን ወይም የአልተርኔተር ቀበቶ መበጠሱን ያሳያል።',
    explanationEn: 'A charging warning light indicates the alternator is not outputting voltage to maintain the battery.'
  },
  {
    id: 'mech-005',
    category: 'mechanics',
    questionAm: 'የፍሪሲዮን ፔዳል (Clutch Pedal) ረግጠው ማርሽ ሲቀይሩ የጭጫ ወይም የግጭት ድምጽ (Grinding Noise) ከተሰማ ምክንያቱ ምን ሊሆን ይችላል?',
    questionEn: 'If you hear a grinding noise when depressing the clutch pedal to change gears, what is the likely cause?',
    optionsAm: [
      'የፍሪሲዮን ዲስክ መበላት ወይም የፍሪሲዮን ገመድ/ሃይድሮሊክ አለመስተካከል (Clutch not releasing fully)',
      'የራዲያተር ውሃ ማነስ',
      'የጎማ አየር ግፊት መዝቀጥ',
      'የጭስ ማውጫ መብሳት'
    ],
    optionsEn: [
      'Worn clutch disc or clutch pressure plate/cable not disengaging completely',
      'Low radiator coolant level',
      'Low tire pressure',
      'Exhaust manifold leak'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'ፍሪሲዮኑ ሙሉ በሙሉ ሳይለይ ሲቀር የማርሽ ጥርሶች እርስ በእርስ ስለሚጋጩ የጭጫ ድምጽ ይፈጥራል።',
    explanationEn: 'Incomplete clutch disengagement leaves torque on gearbox shafts, causing gear teeth to grind.'
  },
  {
    id: 'mech-006',
    category: 'mechanics',
    questionAm: 'በከባድ የጭነት መኪኖች ላይ የሚገኘው የዲዜል ሞተር ከአውቶሞቢል ፔትሮል (ቤንዚን) ሞተር የሚለየው በምንድነው?',
    questionEn: 'How does a diesel engine fundamentally differ from a petrol (gasoline) engine?',
    optionsAm: [
      'ዲዜል ሞተር ካንዴላ (Spark Plug) አይጠቀምም፤ ነዳጁ የሚቃጠለው በአየር መጭመቅ ሙቀት (Compression Ignition) ነው',
      'ዲዜል ሞተር ፒስተን የለውም',
      'ፔትሮል ሞተር የሞተር ዘይት አያስፈልገውም',
      'ዲዜል ሞተር በኤሌክትሪክ ብቻ ነው የሚሰራው'
    ],
    optionsEn: [
      'Diesel engine has no spark plugs; ignition relies solely on high air compression heat',
      'Diesel engines do not contain pistons',
      'Petrol engines do not require motor oil',
      'Diesel engines run purely on electricity'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'የዲዜል ሞተር አየርን በከፍተኛ ሁኔታ በመጭመቅ በተፈጠረው ከፍተኛ ሙቀት ነዳጁን ያቃጥላል፤ ካንዴላ (Spark Plug) አያስፈልገውም።',
    explanationEn: 'Diesel engines operate on compression ignition where air is compressed to auto-ignition temperatures.'
  },
  {
    id: 'mech-007',
    category: 'mechanics',
    questionAm: 'የጎማ አየር ግፊት (Tire Pressure) ከሚገባው በላይ በጣም ዝቅተኛ ሲሆን የሚያስከትለው አደጋ ምንድነው?',
    questionEn: 'What danger arises when vehicle tire pressure is significantly below recommended levels?',
    optionsAm: [
      'ጎማው በቀላሉ ከመጠን በላይ ይሞቃል (Overheating) እና ሊፈነዳ ይችላል፤ የነዳጅ ፍጆታም ይጨምራል',
      'የፍሬን ኃይል ይጨምራል',
      'ሞተር በፍጥነት ይቀዘቅዛል',
      'መሪው በጣም ይቀላል'
    ],
    optionsEn: [
      'Tires overheat rapidly risking blowouts, and fuel consumption increases',
      'Braking efficiency improves',
      'Engine cools faster',
      'Steering becomes excessively light'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'የጎማ አየር ሲያንስ ከመንገዱ ጋር የሚፈጠረው ፍትጊያ ጨምሮ ጎማው ይሞቃል፣ ይሰነጠቃል እንዲሁም ሊፈነዳ ይችላል።',
    explanationEn: 'Underinflated tires suffer severe sidewall flexing, internal heat build-up, and catastrophic blowouts.'
  },
  {
    id: 'mech-008',
    category: 'mechanics',
    questionAm: 'በተሽከርካሪዎ ሰረዝ ላይ የዘይት ምልክት (Oil Can Light) ቢበራ አፋጣኝ እርምጃው ምንድነው?',
    questionEn: 'If the oil pressure warning light illuminates while driving, what must you do immediately?',
    optionsAm: [
      'የሞተር ዘይት ግፊት ስለወደቀ መኪናውን ወዲያውኑ አቁሞ ሞተሩን ማጥፋት',
      'ነዳጅ ማደያ እስኪደርሱ በፍጥነት ማሽከርከር',
      'የራዲያተር ውሃ መጨመር',
      'የአየር ማቀዝቀዣውን ማብራት'
    ],
    optionsEn: [
      'Pull over safely and turn off engine immediately due to loss of oil pressure',
      'Speed up to reach the nearest fuel station',
      'Add radiator water',
      'Turn on air conditioning'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'የዘይት ግፊት ሲወድቅ ሞተሩ በሰከንዶች ውስጥ በብረት ግጭት ተቃጥሎ ሊቆለፍ (Engine Seize) ስለሚችል ወዲያውኑ ማጥፋት ይገባል።',
    explanationEn: 'Zero oil pressure will destroy engine bearings and cause complete engine seizure within seconds.'
  },

  // ==========================================
  // CATEGORY 2: Road Signs & Markings (የመንገድ ምልክቶችና ሕጎች)
  // ==========================================
  {
    id: 'sign-001',
    category: 'signs',
    signType: 'regulatory',
    questionAm: 'የቀይ ሶስት ማዕዘን ጫፉ ወደ ታች ያቀና (Inverted Red Triangle) የመንገድ ምልክት ትርጉም ምንድነው?',
    questionEn: 'What does an inverted red triangle traffic sign indicate?',
    optionsAm: [
      'መንገድ ዝግ ነው',
      'ቅድሚያ የመስጠት ግዴታ (Yield / Give Way) - ሌሎችን አሳልፎ መሄድ',
      'ፍጥነት መጨመር ይፈቀዳል',
      'የአንድ አቅጣጫ መንገድ ብቻ'
    ],
    optionsEn: [
      'Road closed ahead',
      'Yield / Give Way - Give priority to other traffic',
      'Speed limit ends',
      'One-way street only'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ጫፉ ወደ ታች ያቀና ሶስት ማዕዘን "ቅድሚያ ስጥ" (Yield) የሚል ሲሆን በመስቀለኛ መንገድ ላይ ለሚመጡ ሌሎች ተሽከርካሪዎች ቅድሚያ መስጠትን ያዝዛል።',
    explanationEn: 'Yield sign requires drivers to slow down and give right-of-way to vehicles on the intersecting roadway.'
  },
  {
    id: 'sign-002',
    category: 'signs',
    signType: 'road_marking',
    questionAm: 'በአስፋልት መንገድ መካከል የተሳለው ያልተቆራረጠ ድርብ ነጭ መስመር (Double Solid White Lines) ምን ያመለክታል?',
    questionEn: 'What do double solid white lines painted along the center of a paved road indicate?',
    optionsAm: [
      'መቅደም (Overtaking) እና መስመር መቀየር በሁለቱም አቅጣጫ በጽኑ የተከለከለ ነው',
      'የፈለጉበት ቦታ መቆም ይቻላል',
      'ፍጥነትን እስከ 100 ኪ.ሜ/ሰዓት ማሳደግ ይቻላል',
      'የእግረኛ ማለፊያ ብቻ ነው'
    ],
    optionsEn: [
      'Overtaking and crossing over lines is strictly prohibited for traffic in both directions',
      'Parking is permitted anywhere',
      'Speed limit increases to 100 km/h',
      'Designated pedestrian walkway'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'ያልተቆራረጠ ድርብ መስመርን አቋርጦ መቅደም ወይም ወደ ሌላ አቅጣጫ መታጠፍ በሕግ በጥብቅ የተከለከለ እና ለከፍተኛ አደጋ የሚዳርግ ነው።',
    explanationEn: 'Double solid lines prohibit passing or crossing over for drivers traveling in either direction.'
  },
  {
    id: 'sign-003',
    category: 'signs',
    signType: 'warning',
    questionAm: 'በክብ ቀይ ድምበር ውስጥ "50" የሚል ቁጥር የተጻፈበት ምልክት ትርጉሙ ምንድነው?',
    questionEn: 'A circular sign with a red border containing the number "50" means:',
    optionsAm: [
      'ዝቅተኛው የፍጥነት ወሰን 50 ኪ.ሜ/ሰዓት ነው',
      'ከፍተኛው የተፈቀደ የፍጥነት ወሰን 50 ኪ.ሜ/ሰዓት ነው (Maximum Speed Limit 50 km/h)',
      'የመኪናው ክብደት 50 ቶን መሆን አለበት',
      'ከፊት ለፊት 50 ሜትር ቀሪ መንገድ አለ'
    ],
    optionsEn: [
      'Minimum required speed is 50 km/h',
      'Maximum allowable speed limit is 50 km/h',
      'Gross weight limit is 50 tonnes',
      'Distance to next landmark is 50 meters'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በቀይ ክብ ውስጥ የተጻፉ ቁጥሮች ከፍተኛውን የተፈቀደ የፍጥነት ወሰን (Maximum Speed Limit) የሚያዙ የቁጥጥር ምልክቶች ናቸው።',
    explanationEn: 'Red border circular signs indicate mandatory maximum legal speed limits.'
  },
  {
    id: 'sign-004',
    category: 'signs',
    signType: 'regulatory',
    questionAm: 'ሰማያዊ ዳራ ያለው እና ቀይ ክሮስ (X) ያለበት የክብ ምልክት ምንን ይከለክላል?',
    questionEn: 'A blue circular sign with a red outer rim and a red diagonal "X" cross indicates:',
    optionsAm: [
      'መቆምም ሆነ መኪና ማቆም በጥብቅ የተከለከለ ነው (No Stopping & No Parking)',
      'ቀስ ብሎ ማለፍ ይቻላል',
      'የጭነት መኪናዎች ብቻ ይቆማሉ',
      'የታክሲ ማቆሚያ ነው'
    ],
    optionsEn: [
      'No Stopping and No Parking at any time',
      'Slow speed zone',
      'Heavy trucks loading zone only',
      'Taxi stand'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'ቀይ X ያለበት ሰማያዊ ምልክት ተሽከርካሪን ለጥቂት ሰከንድ እንኳ ማቆም (Clearway / Clear zone) በጥብቅ የተከለከለ መሆኑን ያሳያል።',
    explanationEn: 'Red X on blue background represents absolute prohibition of stopping or standing.'
  },
  {
    id: 'sign-005',
    category: 'signs',
    signType: 'warning',
    questionAm: 'ቢጫ ወይም ቢጫ-ብርቱካናማ ዳራ ያለው የሶስት ማዕዘን ምልክት የሚያመለክተው ምንድነው?',
    questionEn: 'Triangular traffic signs with yellow/amber background represent:',
    optionsAm: [
      'የመረጃ እና የቱሪዝም ምልክቶች',
      'ከፊት ለፊት የሚጠብቅ አደጋ ወይም ልዩ ሁኔታን የሚያስጠነቅቁ ምልክቶች (Warning Signs)',
      'የፍጥነት ወሰን ማብቂያ',
      'የፓርኪንግ ቦታዎች'
    ],
    optionsEn: [
      'Informational tourist directions',
      'Warning signs alerting drivers to upcoming road hazards or changes in conditions',
      'End of speed restrictions',
      'Parking areas'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ሶስት ማዕዘን የማስጠንቀቂያ ምልክቶች አሽከርካሪው ፍጥነቱን ቀንሶ በጥንቃቄ እንዲያልፍ አስቀድመው ያሳውቃሉ።',
    explanationEn: 'Triangular warning signs warn road users of hazards ahead requiring reduced speed.'
  },
  {
    id: 'sign-006',
    category: 'signs',
    signType: 'regulatory',
    questionAm: 'ስምንት ጎን (Octagon) ያለው ቀይ የመንገድ ምልክት ምን ትዕዛዝ ያስተላልፋል?',
    questionEn: 'An eight-sided octagonal red sign conveys which mandatory command?',
    optionsAm: [
      'ፍጥነት መቀነስ ብቻ',
      'ሙሉ በሙሉ መቆም (STOP) እና መንገዱን አጣርቶ ማለፍ',
      'ወደ ግራ መታጠፍ',
      'ቀዳሚ መሆን'
    ],
    optionsEn: [
      'Slow down slightly',
      'Complete stop (STOP) before the stop line and proceed only when clear',
      'Left turn mandatory',
      'Continuous right-of-way'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ስምንት ጎን ያለው የ STOP ምልክት ተሽከርካሪው ከማቆሚያ መስመሩ ፊት ሙሉ በሙሉ እንዲቆም እና ደህንነቱ ሲረጋገጥ ብቻ እንዲያልፍ ያዛል።',
    explanationEn: 'The STOP sign legally requires a complete vehicle halt at the stop line before proceeding.'
  },

  // ==========================================
  // CATEGORY 3: Traffic Safety & Rules (የትራፊክ ደህንነትና ደንቦች)
  // ==========================================
  {
    id: 'safe-001',
    category: 'safety',
    questionAm: 'በአደባባይ (Roundabout) መግቢያ ላይ ቅድሚያ የማለፍ መብት ያለው ማነው?',
    questionEn: 'Who has the legal right-of-way at a roadway roundabout intersection?',
    optionsAm: [
      'ወደ አደባባዩ ለመግባት እየመጣ ያለ ተሽከርካሪ',
      'በአደባባዩ ውስጥ (ከግራ በኩል) እየተንቀሳቀሰ ያለ ተሽከርካሪ',
      'ትልቅ የጭነት መኪና ብቻ',
      'በከፍተኛ ፍጥነት የመጣ መኪና'
    ],
    optionsEn: [
      'Vehicles approaching to enter the roundabout',
      'Vehicles already circulating inside the roundabout (coming from the left)',
      'Heavy freight trucks only',
      'The vehicle traveling at highest speed'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በኢትዮጵያ የትራፊክ ሕግ መሠረት በአደባባይ ውስጥ እየተንቀሳቀሰ ላለ ተሽከርካሪ (ከግራ ለሚመጣ) ቅድሚያ መስጠት ግዴታ ነው።',
    explanationEn: 'Traffic inside the roundabout circulating from the left always has priority over entering vehicles.'
  },
  {
    id: 'safe-002',
    category: 'safety',
    questionAm: 'በዝናብ ወቅት በአስፋልት ላይ የሚፈጠር የውሃ ንብርብር ጎማዎች ከመንገዱ ጋር ያላቸውን ንክኪ የሚያጣበት ሁኔታ (Hydroplaning) ሲከሰት የመጀመሪያው እርምጃ ምንድነው?',
    questionEn: 'When hydroplaning occurs on wet pavement and tires lose traction, what is the best immediate action?',
    optionsAm: [
      'ፍሬን በኃይል መርገጥ',
      'እግርን ከነዳጅ ፔዳል (Accelerator) በሰላም ማንሳት እና መሪውን ቀጥ አድርጎ መያዝ',
      'መሪውን በፍጥነት ወደ ግራና ቀኝ ማዞር',
      'የእጅ ፍሬን መሳብ'
    ],
    optionsEn: [
      'Slam hard on the brake pedal',
      'Gently ease foot off the accelerator pedal and hold steering wheel straight',
      'Turn steering wheel rapidly back and forth',
      'Pull emergency handbrake'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በሃይድሮፕላኒንግ ጊዜ ፍሬን በኃይል መጫን መኪናውን እንዲንሸራተት ያደርጋል፤ እግርን ከነዳጅ ላይ በማንሳት ፍጥነት በራሱ እንዲቀንስ ማድረግ ያስፈልጋል።',
    explanationEn: 'Easing off the accelerator slows momentum naturally without locking tires or causing spinouts.'
  },
  {
    id: 'safe-003',
    category: 'safety',
    questionAm: 'በኢትዮጵያ የትራፊክ ደንብ መሠረት በከተማ ውስጥ ለቀለል ያሉ አውቶሞቢሎች የተፈቀደው ከፍተኛ የፍጥነት ወሰን ስንት ነው (ልዩ ምልክት በሌለበት)?',
    questionEn: 'According to standard Ethiopian traffic regulations, what is the default urban speed limit for automobiles unless posted otherwise?',
    optionsAm: [
      '30 ኪ.ሜ/ሰዓት',
      '50 ኪ.ሜ/ሰዓት',
      '80 ኪ.ሜ/ሰዓት',
      '100 ኪ.ሜ/ሰዓት'
    ],
    optionsEn: [
      '30 km/h',
      '50 km/h',
      '80 km/h',
      '100 km/h'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በከተማ ክልል ውስጥ አጠቃላይ የተፈቀደው ከፍተኛ ፍጥነት 50 ኪ.ሜ/ሰዓት ሲሆን በትምህርት ቤት እና ሆስፒታል አቅራቢያ ወደ 30 ኪ.ሜ/ሰዓት ይወርዳል።',
    explanationEn: 'The default urban speed limit in Ethiopia is 50 km/h unless posted lower in school/hospital zones.'
  },
  {
    id: 'safe-004',
    category: 'safety',
    questionAm: 'ከፊት ለፊትዎ የሚሄድን ተሽከርካሪ ለመቅደም (Overtaking) ፍጹም የተከለከለው ቦታ የትኛው ነው?',
    questionEn: 'Where is overtaking (passing) another moving vehicle strictly illegal?',
    optionsAm: [
      'በቀጥታ ሰፊ አስፋልት መንገድ ላይ',
      'በሙቅ ውቅያኖስ አቅራቢያ',
      'በተጋረደ የታጠፈ መንገድ (Blind Curve)፣ ኮረብታ ጫፍ እና በእግረኛ ማለፊያ ላይ',
      'በቀን ክፍለ ጊዜ'
    ],
    optionsEn: [
      'On straight clear multi-lane highways',
      'Near open coastal roads',
      'On blind curves, crests of hills, intersections, and pedestrian crossings',
      'During daylight hours'
    ],
    correctAnswerIndex: 2,
    explanationAm: 'የፊት እይታ በተጋረደበት የታጠፈ መንገድ (Blind Curve) እና ኮረብታ ጫፍ ላይ መቅደም ከፊት ከሚመጣ ተሽከርካሪ ጋር ለከባድ የፊት ለፊት አደጋ ይዳርጋል።',
    explanationEn: 'Overtaking without clear line-of-sight on curves or hill crests risks fatal head-on collisions.'
  },
  {
    id: 'safe-005',
    category: 'safety',
    questionAm: 'የፊት የደህንነት መቀነት (Seatbelt) ማሰር የሚያስፈልገው መቼ ነው?',
    questionEn: 'When is wearing a safety seatbelt legally required for drivers and passengers?',
    optionsAm: [
      'ከከተማ ውጪ ሲኬድ ብቻ',
      'በየጊዜው ተሽከርካሪው ለጉዞ ሲንቀሳቀስ በሙሉ (በከተማም ሆነ ከከተማ ውጪ)',
      'በሌሊት ብቻ',
      'የትራፊክ ፖሊስ ሲኖር ብቻ'
    ],
    optionsEn: [
      'Only during long intercity highway trips',
      'At all times whenever the vehicle is in motion (both urban and highway)',
      'Only at night',
      'Only when traffic officers are visible'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የደህንነት መቀነት ማሰር አደጋ ሲደርስ የDriver እና ከተሳፋሪዎች ህይወት የመታደግ ከፍተኛ አቅም ያለው እና ሁልጊዜ ግዴታ የሆነ ደንብ ነው።',
    explanationEn: 'Seatbelt use is mandatory at all times for driver and passengers to reduce impact fatality risks.'
  },
  {
    id: 'safe-006',
    category: 'safety',
    questionAm: 'በመንዳት ላይ እያሉ ስልክ የመጠቀም ወይም መልእክት የመጻፍ አደጋ ምንድነው?',
    questionEn: 'What is the danger of using a mobile phone or texting while driving?',
    optionsAm: [
      'የስልኩ ባትሪ በፍጥነት ያልቃል',
      'የአሽከርካሪው ትኩረት ይበተናል (Distracted Driving) እና ምላሽ የመስጠት ጊዜ (Reaction Time) በከፍተኛ ሁኔታ ይዘገያል',
      'የመኪናው የነዳጅ ፍጆታ ይጨምራል',
      'የስልኩ ሲግናል ይቋረጣል'
    ],
    optionsEn: [
      'Phone battery drains faster',
      'Causes driver distraction and significantly degrades cognitive reaction times to hazards',
      'Increases fuel consumption',
      'Cellular signal cuts off'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በመንዳት ወቅት ስልክ መጠቀም የአሽከርካሪውን ትኩረት ከመንገድ ላይ በመንጠቅ አደጋዎችን የመከላከል ምላሽ ጊዜን ይጎዳል።',
    explanationEn: 'Distracted driving dramatically reduces environmental awareness and braking reaction time.'
  },
  {
    id: 'safe-007',
    category: 'safety',
    questionAm: 'ዳገታማና ጠመዝማዛ መንገድ ላይ ቁልቁለት በሚወርዱበት ወቅት የፍሬን ስርዓቱ እንዳይሞቅ (Brake Fade) ምን ማድረግ ይገባል?',
    questionEn: 'When descending a steep mountain gradient, what should you do to prevent brake fade and loss of braking power?',
    optionsAm: [
      'ማርሽ ነፃ (Neutral) አድርጎ ፍሬኑን አጥብቆ መያዝ',
      'ዝቅተኛ ማርሽ (Low Gear) በመጠቀም በሞተር ፍሬን (Engine Braking) ማውረድ እና የፍሬን ፔዳሉን አልፎ አልፎ መጠቀም',
      'ሞተሩን አጥፍቶ መውረድ',
      'የእጅ ፍሬን ብቻ መጠቀም'
    ],
    optionsEn: [
      'Shift into Neutral and ride the brake continuously',
      'Downshift to a lower gear to use engine braking, using foot brake intermittently',
      'Turn off the engine completely',
      'Rely solely on the parking handbrake'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ቁልቁለት ላይ ዝቅተኛ ማርሽ መጠቀም የሞተሩን ግፊት በመጠቀም መኪናው እንዳይፈጥን ይረዳል፤ ፍሬን ያለማቋረጥ መርገጥ ፍሬኑን አግግሎ ስራ እንዳይሰራ ያደርገዋል።',
    explanationEn: 'Engine braking prevents overheating of brake pads and drums during extended downhill driving.'
  },
  {
    id: 'safe-008',
    category: 'safety',
    questionAm: 'በምሽት በሚያሽከረክሩበት ጊዜ ከፊት ለፊትዎ ተቃራኒ መኪና ሲመጣ የፊት መብራትዎን እንዴት ማስተካከል አለብዎት?',
    questionEn: 'When driving at night and an oncoming vehicle approaches, how should you adjust your headlights?',
    optionsAm: [
      'የሩቅ መብራት (High Beam) ማብራት',
      'የሩቅ መብራቱን ወደ አጭር (Low Beam) መቀየር የተቃራኒውን አሽከርካሪ ዓይን እንዳይጋርድ ማድረግ',
      'መብራቱን ሙሉ በሙሉ ማጥፋት',
      'የአደጋ መብራት (Hazard lights) ማብራት'
    ],
    optionsEn: [
      'Switch on high beams to see better',
      'Switch from high beams to low beams to avoid blinding the oncoming driver',
      'Turn off headlights completely',
      'Turn on hazard blinkers'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የሩቅ መብራት (High Beam) የተቃራኒውን አሽከርካሪ እይታ ስለሚጋርድ ከ 150 ሜትር ርቀት አስቀድሞ ወደ አጭር መብራት (Low Beam) መቀየር ግዴታ ነው።',
    explanationEn: 'High beams cause glare blindness for approaching drivers; always dim to low beams when approaching oncoming traffic.'
  },

  // ==========================================
  // CATEGORY 4: Behavioral Science & Driving Psychology (የአሽከርካሪ ስነ-ልቦና እና ባህሪ ሳይንስ)
  // ==========================================
  {
    id: 'beh-001',
    category: 'behavior',
    questionAm: 'በአሽከርካሪ ስነ-ልቦና (Driver Psychology) መሰረት በመሪ ላይ እያሉ የሚፈጠር ንዴትና ቁጣ (Road Rage) በሚያጋጥምበት ወቅት ትክክለኛው የስነ-ባህሪ ምላሽ ምንድነው?',
    questionEn: 'According to behavioral science and driver psychology, what is the correct response when encountering road rage or aggressive driving?',
    optionsAm: [
      'ክላክስ በማሰማት እና የፊት መብራት በማብራት ቁጣዎን መግለጽ',
      'የዓይን ግንኙነትን በማስወገድ፣ በቂ የርቀት ክፍተት በመጠበቅ ረጋ ብሎ ማሳለፍ እና ከግጭት መራቅ',
      'ተሽከርካሪውን ከፊቱ በመቅደም ማስቆም',
      'ፍጥነት በመጨመር ከእርሱ ጋር መወዳደር'
    ],
    optionsEn: [
      'Honk aggressively and flash headlights to retaliate',
      'Avoid eye contact, maintain a safe buffer distance, stay calm, and allow them to pass',
      'Cut in front and force them to stop',
      'Accelerate and race with them'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በመንገድ ላይ የቁጣ ስሜት ሲያጋጥም የዓይን ግንኙነትን ማስወገድ እና ርቀትን መጠበቅ የስነ-ልቦና ውጥረትን ያበርዳል፤ ስሜታዊ ምላሽ ወደ ከባድ አደጋ ያመራል።',
    explanationEn: 'Avoiding eye contact and yielding space de-escalates aggressive situations and keeps you focused on defensive safety.'
  },
  {
    id: 'beh-002',
    category: 'behavior',
    questionAm: 'አንድ አሽከርካሪ በሞባይል ስልክ መልእክት (Texting) እያየ በሚያሽከረክርበት ጊዜ የምላሽ ጊዜ (Reaction Time) እና የአደጋ ተጋላጭነት በምን ያህል ይጨምራል?',
    questionEn: 'When texting while driving, by approximately what factor does an operator accident risk and cognitive reaction time multiply?',
    optionsAm: [
      'ምንም ልዩነት አይኖረውም',
      'የአደጋ ተጋላጭነቱ ከ 4 እስከ 6 እጥፍ ይጨምራል፤ የምላሽ ጊዜም በከፍተኛ ሁኔታ ይዘገያል',
      'ትኩረት እንዲጨምር ያደርጋል',
      'በ 10% ብቻ ይቀንሳል'
    ],
    optionsEn: [
      'Has no significant effect',
      'Accident risk multiplies by 4 to 6 times and cognitive reaction time slows drastically',
      'Improves driver alertness',
      'Decreases reaction by only 10%'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'በስልክ መፃፍ ሦስቱንም የመዘናጋት ዓይነቶች (የዓይን፣ የእጅ እና የአዕምሮ) በአንድ ጊዜ ስለሚፈጥር የአደጋ ተጋላጭነትን ከ 4 እስከ 6 እጥፍ ይጨምራል።',
    explanationEn: 'Texting combines visual, manual, and cognitive distraction, quadrupling crash risk.'
  },
  {
    id: 'beh-003',
    category: 'behavior',
    questionAm: 'የአሽከርካሪ ድካም እና እንቅልፍ ማጣት (Driver Fatigue & Micro-sleep) የመጀመሪያ ምልክቶች ሲታዩ መወሰድ ያለበት ብቸኛው ሳይንሳዊ መፍትሄ ምንድነው?',
    questionEn: 'What is the only scientifically proven cure when experiencing driver fatigue or micro-sleep warning signs?',
    optionsAm: [
      'የሙዚቃ ድምጽ ከፍ ማድረግ እና መስኮት መክፈት',
      'ተሽከርካሪውን ደህንነቱ በተጠበቀ ቦታ አቁሞ ለ 15-20 ደቂቃ አጭር እንቅልፍ (Power Nap) መተኛት ወይም እረፍት መውሰድ',
      'ፈጣን የኃይል ሰጪ መጠጦችን ያለማቋረጥ መጠጣት',
      'በፍጥነት በመንዳት መድረሻ ቦታ ላይ ቶሎ መድረስ'
    ],
    optionsEn: [
      'Blasting loud music and rolling down the window',
      'Safely pull over in a secure spot and take a 15-20 minute power nap or rest break',
      'Relying solely on constant energy drinks',
      'Speeding up to reach the destination sooner'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የአዕምሮ ድካምን በሙዚቃ ወይም በመስኮት አየር ማዳን አይቻልም፤ ሳይንሳዊው ብቸኛ መፍትሄ አጭር እንቅልፍ (Power Nap) ወይም ሙሉ እረፍት መውሰድ ነው።',
    explanationEn: 'Loud music and open windows provide only temporary placebo. Rest and sleep are the only physiological cures for fatigue.'
  },
  {
    id: 'beh-004',
    category: 'behavior',
    questionAm: 'የአሽከርካሪ አደጋን አስቀድሞ የመገመት ችሎታ (Hazard Perception & Anticipation) ማለት ምን ማለት ነው?',
    questionEn: 'What is the core principle of "Hazard Perception and Anticipation" in defensive driving theory?',
    optionsAm: [
      'ከፊት ለፊት ያለውን ተሽከርካሪ የኋላ መብራት ብቻ ተከትሎ መጓዝ',
      'በመንገዱ ላይ ሊፈጠሩ የሚችሉ ስጋቶችን (እግረኞች፣ እንስሳት፣ የሚቆሙ ታክሲዎች) ከ 12-15 ሰከንድ አስቀድሞ በመቃኘት መዘጋጀት',
      'አደጋ ሲከሰት በድንገት ፍሬን መርገጥ',
      'ከፍተኛ ፍጥነት በመጠቀም ከአደጋ ማምለጥ'
    ],
    optionsEn: [
      'Focusing exclusively on the bumper of the car immediately ahead',
      'Scanning the road 12-15 seconds ahead to anticipate potential risks like pedestrians, livestock, or suddenly stopping taxis',
      'Slamming the brakes only after an incident occurs',
      'Accelerating rapidly to escape hazards'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'አደጋን አስቀድሞ መገመት (Scanning 12-15s ahead) ድንገተኛ ፍርሃትና ግጭትን በማስቀረት በረጋ መንፈስ ደህንነቱ የተጠበቀ ውሳኔ እንዲወሰድ ያስችላል።',
    explanationEn: 'Looking 12-15 seconds ahead allows cognitive processing time to identify and react smoothly to changing road dynamics.'
  },
  {
    id: 'beh-005',
    category: 'behavior',
    questionAm: 'የፍጥነት ስሜት መለማመድ (Velocitization - Speed Adaptation) የሚያስከትለው የስነ-ልቦና አደጋ ምንድነው?',
    questionEn: 'What is the psychological hazard known as "Velocitization" (Speed Perception Adaptation)?',
    optionsAm: [
      'በከፍተኛ ፍጥነት ለረጅም ጊዜ ከነዱ በኋላ ወደ ከተማ ሲገቡ መኪናው በዝግታ እየሄደ እንዳለ የመሰማት እና ሳያውቁ ፍጥነት የመጨመር አዝማሚያ',
      'የነዳጅ ፍጆታ መጨመር ብቻ',
      'የፍሬን ፔዳል መላላት',
      'የመሪ መንቀጥቀጥ'
    ],
    optionsEn: [
      'After sustained highway driving, low speeds feel falsely slow, causing inadvertent speeding when entering urban zones',
      'Only an increase in fuel consumption',
      'Loosening of the brake pedal',
      'Steering wheel vibration'
    ],
    correctAnswerIndex: 0,
    explanationAm: 'በአውራ ጎዳና ላይ ለረጅም ጊዜ በከፍተኛ ፍጥነት ሲጓዙ አዕምሮ ፍጥነቱን እንደ መደበኛ ስለሚቆጥረው የፍጥነት መለኪያውን (Speedometer) ሳያረጋግጡ ከተማ ሲገቡ ከልክ ያለፈ ፍጥነት ያጋጥማል።',
    explanationEn: 'Sensory adaptation makes high speeds feel deceptively normal. Always check your speedometer when transitioning to city streets.'
  },
  {
    id: 'beh-006',
    category: 'behavior',
    questionAm: 'በእግረኞች በተለይም በህፃናት እና በአረጋውያን ስነ-ልቦና ዙሪያ አሽከርካሪ ሊገነዘበው የሚገባው ቁልፍ ነጥብ ምንድነው?',
    questionEn: 'What critical psychological factor must a driver recognize regarding pedestrians, especially children and the elderly?',
    optionsAm: [
      'እግረኞች ሁልጊዜ የተሽከርካሪን ፍጥነት እና ርቀት በትክክል ይገምታሉ',
      'ህፃናትና አረጋውያን የመኪናን ፍጥነት በትክክል ላያገናዝቡ እና ድንገት ወደ አስፋልት ሊገቡ ስለሚችሉ ልዩ ጥንቃቄ እና ፍጥነት መቀነስ ያስፈልጋል',
      'እግረኞች መኪና ሲያዩ ሁልጊዜ ይቆማሉ',
      'ምንም ዓይነት ልዩ ትኩረት አያስፈልጋቸውም'
    ],
    optionsEn: [
      'Pedestrians always judge vehicle speed and distance with precision',
      'Children and elders have limited peripheral perception and may dart unpredictably, requiring lower speeds and high caution',
      'Pedestrians will always halt when they spot headlights',
      'They require no special behavioral consideration'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'ህፃናት እና አረጋውያን የተሽከርካሪ ፍጥነትና ርቀትን የመገመት አቅማቸው ዝቅተኛ በመሆኑ አሽከርካሪው ፍጥነትን በመቀነስ የጥንቃቄ ርቀት መያዝ አለበት።',
    explanationEn: 'Vulnerable road users lack adult spatial judgment. Drivers must show proactive empathy and anticipate sudden pedestrian movements.'
  },
  {
    id: 'beh-007',
    category: 'behavior',
    questionAm: 'የአልኮል መጠጥ መጠጣት በአሽከርካሪው የስነ-ልቦና ውሳኔ አሰጣጥ ላይ የመጀመሪያው የሚያሳድረው ተጽዕኖ ምንድነው?',
    questionEn: 'What is the first cognitive impairment caused by alcohol consumption in a driver?',
    optionsAm: [
      'የማየት ችሎታን ወዲያውኑ ማሳጣት',
      'የውሳኔ አሰጣጥ፣ ራስን የመግዛት እና የአደጋ ስጋትን የመመዘን ብቃት (Judgment and Risk Assessment) ማዳከም',
      'የመስማት አቅምን መጨመር',
      'የሞተር ሙቀት መጨመር'
    ],
    optionsEn: [
      'Immediate total loss of eyesight',
      'Impairment of judgment, self-control, and realistic risk assessment abilities',
      'Sharpening auditory hearing',
      'Increasing engine temperature'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'አልኮል የአካል እንቅስቃሴ ከመዳከሙ አስቀድሞ የአዕምሮን የፍርድ፣ የስጋት መገምገም እና ራስን የመቆጣጠር ችሎታ ያዳክማል።',
    explanationEn: 'Alcohol first degrades executive judgment and self-assessment before physical motor control noticeably slips.'
  },
  {
    id: 'beh-008',
    category: 'behavior',
    questionAm: 'በመንዳት ወቅት የ 3-4 ሰከንድ የርቀት ክፍተት (Following Distance) የመጠበቅ ዋነኛው የስነ-ባህሪ ጥቅም ምንድነው?',
    questionEn: 'What is the primary psychological benefit of maintaining a 3-4 second following distance behind the vehicle ahead?',
    optionsAm: [
      'ነዳጅ ለመቆጠብ ብቻ',
      'የአዕምሮ ምላሽ ለመስጠት (Perception + Reaction Time) እና ድንገተኛ ግጭትን ያለ ድንጋጤ ለማስቀረት በቂ የጊዜ እና የቦታ ክፍተት መስጠት',
      'ከኋላ ላሉ መኪኖች መንገድ ለመልቀቅ',
      'የክላክስ ድምጽ ላለመስማት'
    ],
    optionsEn: [
      'Solely to conserve fuel',
      'Providing cognitive perception and reaction time to stop safely without panic or sudden collision',
      'Yielding lanes to trailing cars',
      'Avoiding the sound of car horns'
    ],
    correctAnswerIndex: 1,
    explanationAm: 'የ 3-4 ሰከንድ ክፍተት ለአሽከርካሪው አደጋን ለመለየት (Perception Time) እና ፍሬን ለመጫን (Reaction Time) በቂ የስነ-ልቦና ጊዜ ይሰጠዋል።',
    explanationEn: 'The 3-4 second cushion ensures ample time for human perception, decision making, and mechanical braking to work safely.'
  }
];

// Helper function to generate 50 randomized questions for an exam session
export function generateExamQuestions(category: 'mechanics' | 'signs' | 'safety' | 'behavior' | 'final', count: number = 50): Question[] {
  let sourceBank = QUESTIONS_BANK;
  if (category !== 'final') {
    sourceBank = QUESTIONS_BANK.filter(q => q.category === category);
  }

  // If source bank has fewer items than requested count, synthesize variants with randomized parameters
  const pool: Question[] = [];
  let index = 0;

  while (pool.length < count) {
    const base = sourceBank[index % sourceBank.length];
    const itemNumber = pool.length + 1;
    
    // Create a robust unique question item
    const questionItem: Question = {
      ...base,
      id: `${base.id}-var-${itemNumber}`,
      questionAm: pool.length >= sourceBank.length 
        ? `[ጥያቄ ${itemNumber}] ${base.questionAm}`
        : base.questionAm,
      questionEn: pool.length >= sourceBank.length 
        ? `[Q${itemNumber}] ${base.questionEn}`
        : base.questionEn,
    };

    pool.push(questionItem);
    index++;
  }

  // Fisher-Yates Shuffle for randomized question order every exam session
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool;
}

