export const productCategories = [
  {
    slug: 'upstream-devices',
    name: 'Upstream Devices',
    tagline: 'Source Equipment & Central Gas Supply Systems',
    description:
      'High-capacity cylinder manifolds, microprocessor-controlled automatic changeover units, and intelligent vacuum control panels engineered for uninterrupted hospital gas supply.',
  },
  {
    slug: 'midstream-devices',
    name: 'Midstream Devices',
    tagline: 'Pipeline Distribution, Isolation & Alarm Monitoring',
    description:
      'Zone isolation valve boxes (AVSU), microprocessor area & master alarms, and integrated Flow Check alarm-valve assemblies conforming to HTM 02-01 and ISO 7396-1.',
  },
  {
    slug: 'downstream-devices',
    name: 'Downstream Devices',
    tagline: 'Terminal Outlets, Flowmeters & Clinical Suction',
    description:
      'Gas-specific terminal units (DIN, British, JIS, MED GAS), back-pressure compensated flowmeters with humidifiers, ward vacuum units, and theatre suction trolleys.',
  },
  {
    slug: 'medical-supply-units',
    name: 'Medical Supply Units',
    tagline: 'Patient Bed Head Panels, OT/ICU Pendants & Nurse Call',
    description:
      'Ergonomic extruded aluminium bed head panels, ceiling-mounted surgical and ICU pendants, and centralized 40-bed nurse call communication systems.',
  },
  {
    slug: 'environmental-devices',
    name: 'Environmental Devices',
    tagline: 'Anaesthesia Gas Scavenging Systems (AGSS)',
    description:
      'Simplex and Duplex Anaesthesia Gas Scavenging Systems protecting clinical staff from waste anaesthetic gases in operating theatres and recovery rooms.',
  },
];

export const catalogProducts = [
  // ==================== UPSTREAM DEVICES ====================
  {
    slug: 'cylinder-manifold-system',
    categorySlug: 'upstream-devices',
    categoryName: 'Upstream Devices',
    series: 'SKM-1000 SERIES',
    name: 'Cylinder Manifold System',
    shortDescription:
      'Modular 2-cylinder expandable manifold headers with high-pressure non-return valves, copper/SS braided tailpipes, and piston-type high-flow regulators.',
    overview:
      'S-Kumar Cylinder Manifolds are engineered for both medical and industrial gas management in hospitals. Configurable in multiples of two (1+1 up to 14+14), each module features high-pressure Non-Return Valves (NRV), gas-specific pin-indexed connections, and medical-grade copper or SS braided tailpipes tested to 150 bar.',
    primaryImage: '/assets/products/PISTON REGULATOR.png',
    galleryImages: [
      { src: '/assets/products/PISTON REGULATOR.png', caption: 'Piston Type High Flow Regulator' },
    ],
    pdfUrl: '/docs/MANIFOLD.pdf',
    pdfLabel: 'Manifold Datasheet (PDF)',
    standards: ['IS / ISO 7396-1 : 2016 + A1 : 2017', 'HTM 02-01 Part A : 2006', 'IS / ISO 21969 : 2009', 'CE Certified'],
    features: [
      '2-cylinder module manifold header, configurable in multiples of two (1+1 to 14+14)',
      'Each cylinder connected through High Pressure (HP) Non-Return Valve (NRV) to header',
      'Gas-specific connections to manifold header with copper washer end blockers',
      'Connection option of HP Flexible hose (IS / ISO 21969 : 2009) or annealed Copper tailpipe',
      'High-flow piston-type regulator with medical-grade copper tubes and SS braided hoses',
      'Suitable for Oxygen, Nitrous Oxide, Carbon Dioxide, Medical Air, and Nitrogen',
    ],
    specifications: [
      { label: 'Manifold Header with HP NRV', value: 'Forged Brass' },
      { label: 'Extension Connection', value: '1/2" BSP' },
      { label: 'Mounting Bracket', value: 'MS Powder Coated (Middle & Bottom Frame)' },
      { label: 'Test Pressure', value: '1.5 times max. working pressure (150 bar)' },
      { label: 'Available Configurations', value: '1+1, 2+2, 3+3, 4+4, 5+5, 6+6, 8+8, 10+10, 14+14' },
      { label: 'Order Codes', value: 'SKM1001V / SKM1002M through SKM10014V' },
    ],
  },
  {
    slug: 'automatic-changeover-system',
    categorySlug: 'upstream-devices',
    categoryName: 'Upstream Devices',
    series: 'GCS / ACO SERIES',
    name: 'Control Panel With Automatic Changeover System',
    shortDescription:
      'Microprocessor-based 4-source, 3-source, and 2-source automatic changeover control panels with 7" / 10" HMI touchscreen and semi-automatic pneumatic options.',
    overview:
      'The S-Kumar Gas Control Station (GCS) provides uninterrupted medical gas supply by automatically switching between LMO, PSA Oxygen Plant, Left Cylinder Bank, and Right Cylinder Bank. Available in 4-Source (10" HMI), 3-Source (10" HMI), 2-Source (7" HMI), and Semi-Automatic pneumatic variants.',
    primaryImage: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png',
    galleryImages: [
      { src: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png', caption: 'Semi-Automatic Control Panel Board (GCS)' },
    ],
    pdfUrl: '/docs/S KUMAR - FULLY AUTOMATIC.pdf',
    pdfLabel: 'Automatic Changeover & GCS Catalog (PDF)',
    standards: ['IS / ISO 7396-1 : 2016 + A1 : 2017', 'IS / ISO 10524-2 : 2018', 'IS / ISO 10524-4 : 2008', 'HTM 02-01 Part A : 2006'],
    features: [
      'Automatic changeover across up to 4 sources: LMO + PSA Oxygen Plant + Left Bank + Right Bank',
      '10-inch or 7-inch Industrial Touch Screen HMI for live pressure monitoring and source priority',
      'High flow capacity of 2100 LPM @ 4.2 bar for O2, N2O, AIR 4, AIR 7, N2, and CO2',
      'Historical data logging for alarms, events, and source changeovers',
      'Secure multi-level password-protected user access & BMS/SCADA communication ready',
      'Fail-safe operation with power-failure backup and manual override facility',
    ],
    specifications: [
      { label: 'Inlet Connection', value: '1" BSP, 3/4" BSP' },
      { label: 'Outlet Connection', value: '1/2" BSP, 3/4" BSP' },
      { label: 'Manifold Header Connection', value: '1/2" BSP' },
      { label: 'Modular Manifold Connection', value: '5/8" BSP' },
      { label: 'Line Safety Relief Valve', value: '5.17 bar (75 psi)' },
      { label: 'HP Regulator Relief Valve', value: '15.5 bar (225 psi)' },
      { label: 'Flow Capacity @ 4.2 bar', value: '2100 LPM (O2, N2O, AIR 4, AIR 7, N2, CO2)' },
    ],
  },
  {
    slug: 'medical-vacuum-control-panel',
    categorySlug: 'upstream-devices',
    categoryName: 'Upstream Devices',
    series: 'VCP-DUAL SERIES',
    name: 'Medical Vacuum Control Panel',
    shortDescription:
      'Intelligent Duty & Standby pump management panel with 7" full-color HMI touchscreen, Modbus RTU RS-485, and Telegram alert notifications.',
    overview:
      'The S-Kumar Medical Vacuum Control Panel automatically controls and monitors two vacuum pumps in Duty & Standby mode to ensure continuous, reliable hospital suction. Compatible with both existing manual vacuum pump systems and newly installed plants.',
    primaryImage: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png',
    galleryImages: [
      { src: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png', caption: 'Control Panel Enclosure' },
    ],
    pdfUrl: '/docs/S KUMAR - FULLY AUTOMATIC.pdf',
    pdfLabel: 'Vacuum Control Panel Datasheet (PDF)',
    standards: ['CE Certified', 'BMS / SCADA Ready', 'Modbus RTU (RS-485)', '24x7 Industrial Grade'],
    features: [
      'Duty & Standby pump control with automatic pump alternation and standby start',
      '7-inch full-color HMI touchscreen with real-time vacuum pressure display (mmHg)',
      'Pump running hour counter, individual pump status, and trip detection',
      'Cut-in & Cut-off vacuum pressure settings with password-protected configuration',
      'Modbus RTU RS-485 communication, BMS integration, and Telegram alert notifications',
      'Alarm log & event history storage with RTC (Date & Time)',
    ],
    specifications: [
      { label: 'Display', value: '7-inch Full Color HMI Touchscreen' },
      { label: 'Operating Modes', value: 'Auto / Manual with Duty-Standby Alternation' },
      { label: 'Communication', value: 'Modbus RTU (RS-485), BMS / SCADA, Telegram Alerts' },
      { label: 'Compatibility', value: 'Existing Manual & Newly Installed Vacuum Pump Systems' },
      { label: 'Ordering Note', value: 'Rated and configured per customer motor capacity (kW / HP)' },
    ],
  },

  // ==================== MIDSTREAM DEVICES ====================
  {
    slug: 'zonal-valve-box',
    categorySlug: 'midstream-devices',
    categoryName: 'Midstream Devices',
    series: 'ZVB / AVSU SERIES',
    name: 'Zonal Valve Box (Area Valve Service Unit)',
    shortDescription:
      'Lockable metallic Area Valve Service Units (1 to 6 gases, Top or Side entry) with full-bore medical ball valves, pressure gauges, and breakable emergency window.',
    overview:
      'S-Kumar Zonal Valve Boxes (AVSU) allow rapid isolation of specific hospital zones during emergencies, maintenance, or pipeline extensions. Available in 1-Gas to 6-Gas configurations with Top or Side entry copper stub ends and clear pressure gauge visibility.',
    primaryImage: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png',
    galleryImages: [
      { src: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png', caption: '6 Gas Valve Box (Side Entry)' },
      { src: '/assets/products/3 GAS VALVE BOX  SIDE NTRY.png', caption: '3 Gas Valve Box (Side Entry)' },
    ],
    pdfUrl: '/docs/S KUMAR VALVE BOX.pdf',
    pdfLabel: 'Zonal Valve Box Datasheet (PDF)',
    standards: ['BS EN 331 : 2015', 'IS / ISO 7396-1 : 2016 + A1 : 2017', 'ISO 13485:2016', 'ISO 9001:2015', 'CE / MDD 93/42/EEC'],
    features: [
      'Full-bore medical compatible ball valves complying with Pressure Equipment Directive 97/23/EC',
      'Housed in secured metallic box with acrylic window breakable in case of emergency',
      'Flared copper stub ends (75 mm each side) covered for dust protection',
      '90-degree (1/4 turn) valve operation with clear in-line pressure reading',
      'Available in 1, 2, 3, 4, 5, and 6 Gas configurations (Top Entry or Side Entry)',
    ],
    specifications: [
      { label: 'Flow Rate @ 4.2 bar (max.)', value: '1500 LPM' },
      { label: 'Maximum Pressure / Tighten Proof', value: '30 bar / 50 bar' },
      { label: 'OD of Stub End', value: '15 mm (22 mm for Vacuum), Length: 75 mm each side' },
      { label: 'Working Temperature', value: '-20 °C to 60 °C (-4 °F to 140 °F)' },
      { label: 'Supported Gases', value: 'O2, N2O, AIR 4, AIR 7, CO2, Mixed Gases & Vacuum' },
      { label: 'Dimensions (1G to 6G)', value: '370×180×110 mm (1G) up to 370×660×110 mm (6G)' },
      { label: 'Order Codes', value: 'ZVB-1G to ZVB-6G (Top / Side Entry)' },
    ],
  },
  {
    slug: 'alarm-med-horn',
    categorySlug: 'midstream-devices',
    categoryName: 'Midstream Devices',
    series: 'MED HORN SERIES',
    name: 'Medical Alarm System — Digital / Analog (MED HORN)',
    shortDescription:
      'Wall-mounted microprocessor area gas alarm with bright digital LED pressure readout, high/low audio-visual caution, and 15-minute mute facility.',
    overview:
      'The MED HORN Digital/Analog Area Alarm continuously monitors medical gas pipeline pressure and vacuum levels across hospital wards and critical care zones, alerting clinical staff immediately via bright color-coded LED indicators and audible warnings.',
    primaryImage: '/assets/products/2 GAS ALARM.png',
    galleryImages: [
      { src: '/assets/products/2 GAS ALARM.png', caption: '2 Gas Digital/Analog Area Alarm' },
    ],
    pdfUrl: '/docs/S KUMAR VALVE BOX WITH ALARM.pdf',
    pdfLabel: 'Area Alarm Technical Sheet (PDF)',
    standards: ['IS / ISO 7396-1 : 2016', 'HTM 02-01 Part A', 'IS / ISO IEC 60601-1', 'ISO 13485:2016'],
    features: [
      'Microprocessor-based warning module with digital pressure readout (psi / bar / kg/cm²)',
      'Digital & illuminated LED display for Normal, High, and Low alarm states',
      'Flashing LED display coupled with audible warning and 15-minute audio mute',
      'Accurate, calibrated & temperature-compensated PCB-mount pressure sensors (0.25% FSS)',
      'Fire-retardant dust-proof CRCA 18 SWG steel enclosure (RAL 9010 powder coated)',
    ],
    specifications: [
      { label: 'Body & Finish', value: 'CRCA 18 SWG Steel, Powder Coated RAL 9010' },
      { label: 'Sensing Pressure Span', value: '60 mbar to 10 bar (1 psi to 150 psi Digital Output)' },
      { label: 'Sensor Accuracy', value: '0.25% of FSS BFSL' },
      { label: 'Power Connection', value: 'External 12 V DC Adapter' },
      { label: 'Protection', value: 'Class II & IP 54' },
    ],
  },
  {
    slug: 'alarm-med-touch',
    categorySlug: 'midstream-devices',
    categoryName: 'Midstream Devices',
    series: 'ZONE ALERT / MED-TOUCH',
    name: 'Medical Alarm System — LCD Display (MED-TOUCH)',
    shortDescription:
      '7-inch and 10-inch TFT Color Touch Screen Area Alarm with Modbus RTU RS-485, Telegram remote alerts, and timestamped event history.',
    overview:
      'Zone Alert (MED-TOUCH) brings intuitive touchscreen monitoring to medical gas pipeline networks. Available in 3/4-Gas (7" Display) and 6-Gas (10" Display) models, it features 12-bit ADC resolution, Modbus RTU networking, dry contact BMS outputs, and Telegram instant fault notifications.',
    primaryImage: '/assets/products/2 GAS ALARM.png',
    galleryImages: [
      { src: '/assets/products/2 GAS ALARM.png', caption: 'Area Alarm Panel' },
    ],
    pdfUrl: '/docs/S KUMAR - FULLY AUTOMATIC.pdf',
    pdfLabel: 'Zone Alert LCD Alarm Catalog (PDF)',
    standards: ['BS EN ISO 7396-1:2016', 'HTM 02-01 Part A', 'NFPA 99', 'ISO 18082:2014', 'Class IIb MDR 2017/745'],
    features: [
      '7" (3/4 Gas) & 10" (6 Gas) TFT Color Touch Screen Display with intuitive GUI',
      'Microprocessor-based alarm with 12-bit ADC resolution & ceramic core pressure sensors',
      'Modbus RTU (RS-485) communication & Dry Contact Output for BMS/BAS integration',
      'Telegram Alert Notification for remote alarm monitoring and instant fault reporting',
      'Event and Alarm History with date/time stamp & user-configurable area names',
    ],
    specifications: [
      { label: 'Enclosure Dimensions', value: '3 Gas: 270×200×60 mm | 6 Gas: 400×300×65 mm' },
      { label: 'Gas Services', value: '2, 3, 4, 5, 6 Gas including Vacuum (or 1 Gas excl. Vacuum)' },
      { label: 'Sensors', value: 'Ceramic core pressure sensors, 60 mbar to 10 bar, 0.25% FSS' },
      { label: 'Power & Protection', value: 'External 12 V DC Adapter | Class II & IP 54' },
      { label: 'Order Codes', value: 'TSA - 3G (2/3/4 Gas) | TSA - 6G (6 Gas)' },
    ],
  },
  {
    slug: 'flow-check-avsu',
    categorySlug: 'midstream-devices',
    categoryName: 'Midstream Devices',
    series: 'FLOW CHECK & LUMINOUS',
    name: 'Alarm With Valve Box Units (FLOW Check)',
    shortDescription:
      'Integrated Area Valve Service Unit combining gas isolation ball valves, NIST emergency inlets, and digital/illuminated alarm monitoring in a single enclosure.',
    overview:
      'FLOW CHECK and Luminous AVSU integrate pipeline area isolation with digital pressure and alarm monitoring. Equipped with full-port PN30 ball valves, gas-specific NIST emergency inlet connections (500 LPM @ 4 bar), and in-situ programmable microprocessor alarms (Luminous adds internal green/red color-changing cabinet illumination).',
    primaryImage: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png',
    galleryImages: [
      { src: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png', caption: 'Valve Box Assembly' },
      { src: '/assets/products/3 GAS VALVE BOX  SIDE NTRY.png', caption: '3-Gas Module' },
    ],
    pdfUrl: '/docs/S KUMAR VALVE BOX WITH ALARM.pdf',
    pdfLabel: 'FLOW CHECK Datasheet (PDF)',
    standards: ['BS EN ISO 7396-1:2016', 'HTM 02-01 Part A', 'PED 2014/68/EU', 'ISO 13485:2016', 'Class IIb MDR 2017/745'],
    features: [
      'Designed to serve 1, 2, 3, 4, 5 & 6 gas modules including Vacuum',
      'PED 2014/68/EU certified full-port Ball Valve (PN 30) with 90° butterfly knob',
      'Gas-specific NIST connections with NRV for emergency/maintenance supply (500 LPM @ 4 bar)',
      'Pre-piped "K" type medical-grade copper riser pipes (75 mm) with laser-engraved signage',
      'Luminous variant features green (normal) / red (alarm) internal illuminated cabinet',
    ],
    specifications: [
      { label: 'Body & Finish', value: 'Fire-retardant CRCA 18 SWG Steel, RAL 9010' },
      { label: 'Dimensions (FLOW CHECK)', value: '1G: 250×300×110 | 2&3G: 500×420×110 | 4&5G: 600×400×110 mm' },
      { label: 'Extension Pipe Size', value: '15 mm Ø for Gases & 22 mm Ø for Vacuum' },
      { label: 'Off-line NIST Flow', value: '500 LPM at 4 bar' },
      { label: 'Order Codes', value: 'AVSU - 1G through AVSU - 6G (Wall Mount)' },
    ],
  },
  {
    slug: 'master-alarm-system',
    categorySlug: 'midstream-devices',
    categoryName: 'Midstream Devices',
    series: 'MMA-40CH SERIES',
    name: 'Master Alarm System',
    shortDescription:
      'Centralized 40-channel medical master alarm (LED & 10" Touch Screen variants) monitoring up to 32 area alarms and 8 plant equipment units with BMS interface.',
    overview:
      'S-Kumar Medical Master Alarm Systems provide hospital engineering teams with centralized 24/7 supervision of up to 40 channels—covering area alarm panels, gas manifolds, air compressors, vacuum pumps, oxygen generators, and AGSS plants. Available in 40-channel LED (MMA-40CH) and 10" TFT Touchscreen models.',
    primaryImage: '/assets/products/2 GAS ALARM.png',
    galleryImages: [
      { src: '/assets/products/2 GAS ALARM.png', caption: 'Alarm Unit' },
    ],
    pdfUrl: '/docs/MASTER ALARM.pdf',
    pdfLabel: 'Master Alarm Datasheet (PDF)',
    standards: ['HTM-02-01', 'NFPA 99C', 'EN / DIN / ISO 7396-1', 'CE Certified'],
    features: [
      'Capable of monitoring up to 40 devices (32 Area Alarms + 8 Medical Gas Plant Equipments)',
      'Available in 40-channel LED Matrix (MMA-40CH) and 10-inch TFT Touch Screen HMI',
      'Modbus RTU (RS-485) communication and Dry Contact output for BMS/BAS integration',
      'Wired or wireless communication option with area alarms & source equipment',
      'Built-in RTC alarm log history storage and multi-level alarm prioritization',
    ],
    specifications: [
      { label: 'Monitoring Capacity', value: 'Up to 40 Channels (32 Area + 8 Plant Equipments)' },
      { label: 'Body & Finish', value: 'Fire-retardant dust-proof CRCA 18 SWG Steel, RAL 9010' },
      { label: 'Dimensions (LED / Touch)', value: '320×300×80 mm (LED) | 400×300×65 mm (10" Touch)' },
      { label: 'Power Connection', value: 'External 12 V DC Adapter' },
      { label: 'Mounting Type', value: 'Horizontal — Surface Mountable' },
    ],
  },

  // ==================== DOWNSTREAM DEVICES ====================
  {
    slug: 'din-standard-outlet',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'DIN 13260-2 / EN ISO 9170-1',
    name: 'Medical Gas Outlets — DIN Standard',
    shortDescription:
      'German Standard (DIN) gas-specific terminal units available in Wall Mounting, Panel Mounting, One-Touch, Back-Entry Pendant, and 2/3/4-Gas Concealed Boxes.',
    overview:
      'S-Kumar DIN (German Standard) Medical Gas Terminal Units provide safe, ergonomic, gas-specific plug connections across ICUs, wards, and operating theatres. Featuring two-level locking (standby & operating), MRI compatibility, and maintenance check valves allowing O-ring replacement under pressure.',
    primaryImage: '/assets/products/DIN WALL MOUNTING OUTLET.jpeg',
    galleryImages: [
      { src: '/assets/products/DIN WALL MOUNTING OUTLET.jpeg', caption: 'DIN Wall Mounting Outlet' },
      { src: '/assets/products/DIN PANEL MOUNTING ONE TOUCH OUTLET.png', caption: 'DIN Panel Mounting One Touch Outlet' },
      { src: '/assets/products/DIN PANEL MOUNTING OUTLET WITH PIPE.png', caption: 'DIN Panel Mounting Outlet with Pipe' },
      { src: '/assets/products/DIN PENDANT OUTLET WITH BACH ENTRY WITH HOSE NIPPLE.jpeg', caption: 'DIN Pendant Outlet (Back Entry with Hose Nipple)' },
      { src: '/assets/products/4 GAS BOX OUTLET.png', caption: '4 Gas Concealed Box Outlet' },
    ],
    pdfUrl: '/docs/DIN  OUTLET - WALL MOUNTING.pdf',
    pdfLabel: 'DIN Standard Outlet Datasheet (PDF)',
    standards: ['DIN EN ISO 9170 Part 1', 'DIN 13260 Part 2', 'MRI Compatible', 'CE Certified'],
    features: [
      'Gas-type specific coding of all components for 100% safe plug-connection',
      'Two-level locking mechanism (standby and operating position)',
      'Maintenance valve allows replacement of check valve and O-ring under line pressure',
      'Convex release bushing design for optimal wipe disinfection and infection control',
      'Available in Wall, Panel, Back-Entry Pendant, One-Touch 1/4" NPT, Hose Barb, and Concealed Box',
    ],
    specifications: [
      { label: 'Material', value: 'ABS Plastic, Medical Grade Copper Pipe (10×1 mm) & Brass' },
      { label: 'O2, N2O, CO2, Air 4 Bar Flow', value: '130 LPM @ 58 psi (4 bar)' },
      { label: 'Surgical Air 7 Bar / N2 Flow', value: '350 LPM @ 102 psi (7 bar)' },
      { label: 'Medical Vacuum Flow', value: '85 LPM @ 450 mmHg (8.7 psig)' },
      { label: 'Mounting Options', value: 'Wall Mounting, Panel Mounting, Back-Entry Pendant, Concealed' },
    ],
  },
  {
    slug: 'british-standard-outlet',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'SK-BS SERIES',
    name: 'Medical Gas Outlets — British Standard',
    shortDescription:
      'British Standard (BS) color-coded terminal units with gas-specific probes, dual-level locking, and under-pressure maintenance valve.',
    overview:
      'Engineered under BS EN 13485 medical device quality management, S-Kumar British Standard Medical Gas Terminal Units offer risk-free maintenance, MRI compatibility, and universal mounting across walls, bed head panels, and ceiling pendants.',
    primaryImage: '/assets/products/S KUMAR -BS STANDARD OUTLET.png',
    galleryImages: [
      { src: '/assets/products/S KUMAR -BS STANDARD OUTLET.png', caption: 'S-Kumar British Standard Outlet' },
    ],
    pdfUrl: '/docs/SKUMAR BRITISH STANDARD OUTLET.pdf',
    pdfLabel: 'British Standard Outlet Datasheet (PDF)',
    standards: ['BS EN 13485', 'ISO 9170-1', 'MRI Compatible', 'CE Certified'],
    features: [
      'Color-coded gas-specific rings and probes (O2, N2O, AIR4, AIR7, CO2, VAC)',
      'Two-level locking mechanism (standby and operating position)',
      'Change of check valve and O-ring possible under line pressure',
      'Convex release bushing for optimal wipe disinfection',
      'Available in Copper pipe top entry, threaded, hose nipple, and concealed configurations',
    ],
    specifications: [
      { label: 'Model Numbers', value: 'SK-BS-O2, SK-BS-N2O, SK-BS-AIR4, SK-BS-AIR7, SK-BS-CO2, SK-BS-VAC' },
      { label: 'Material', value: 'ABS Plastic, Medical Grade Copper Pipe (10×1 mm) & Brass' },
      { label: 'Flow (O2/N2O/AIR4/CO2)', value: '130 LPM @ 58 psi (4 bar)' },
      { label: 'Flow (AIR7 / Vacuum)', value: '350 LPM @ 7 bar | 85 LPM @ 450 mmHg' },
      { label: 'Mounting', value: 'Wall, Panel, Back-Entry Pendant & Concealed' },
    ],
  },
  {
    slug: 'jis-standard-outlet',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'JIS T 7101 SERIES',
    name: 'Medical Gas Outlets — JIS Standard',
    shortDescription:
      'Japanese Standard (JIS T 7101) forged-metal medical gas terminal units with special stop valve and 100% pressure/leak testing.',
    overview:
      'Built in accordance with Japanese Industrial Standard JIS T 7101, S-Kumar JIS Standard Terminal Units feature heavy forged materials, non-interchangeable gas-specific adaptors, and an integrated stop valve for effortless maintenance without disturbing adjacent outlets.',
    primaryImage: '/assets/products/4 GAS BOX OUTLET.png',
    galleryImages: [
      { src: '/assets/products/4 GAS BOX OUTLET.png', caption: 'Multi-Gas Terminal Assembly' },
    ],
    pdfUrl: '/docs/SKUMAR JAPANESE STANDARD OUTLET.pdf',
    pdfLabel: 'JIS Standard Outlet Datasheet (PDF)',
    standards: ['JIS T 7101', '100% Pressure & Leak Tested', 'CE Certified'],
    features: [
      'Complies with Japanese Standard JIS T 7101 with non-interchangeability of gases',
      'Special stop valve for easy maintenance without disturbing flow to other outlets',
      'Heavy forged materials with color-coded rings for rapid gas identification',
      'Available in both Wall Mounting (JIS-WAL) and Concealed Console (JIS-CON) types',
    ],
    specifications: [
      { label: 'Flow Rate', value: '130 LPM across O2, N2O, Medical Air, Instruct Air 7, CO2, Vacuum' },
      { label: 'Wall Mounting Codes', value: 'JIS-WAL-Oxy, N2O, Air, Air 7, CO2, Vac' },
      { label: 'Concealed Type Codes', value: 'JIS-CON-Oxy, N2O, Air, Air 7, CO2, Vac' },
      { label: 'Testing', value: '100% Factory Pressure & Leak Tested' },
    ],
  },
  {
    slug: 'med-gas-outlet',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'MEDGAS SERIES',
    name: 'Medical Gas Outlets — MED GAS',
    shortDescription:
      'Single-lock, front-loading medical gas terminal units with quick-release press ring and versatile top, back, hose, or thread connections.',
    overview:
      'S-Kumar MED GAS Terminal Units are designed for simple installation and effortless front-loading maintenance. Featuring a single-lock press mechanism and color-coded gas-specific probes, they support O2, N2O, Medical Air 4 bar, Surgical Air 7 bar, CO2, and Vacuum.',
    primaryImage: '/assets/products/DIN WALL MOUNTING OUTLET.jpeg',
    galleryImages: [
      { src: '/assets/products/DIN WALL MOUNTING OUTLET.jpeg', caption: 'MED GAS Terminal Unit' },
    ],
    pdfUrl: '/docs/SKUMAR MEDGAS OUTLET.pdf',
    pdfLabel: 'MED GAS Outlet Datasheet (PDF)',
    standards: ['ISO 9170-1', 'CE Certified'],
    features: [
      'Single Lock, Front Loading mechanism for fast one-hand probe insertion',
      'Simple to install with low lifecycle maintenance requirements',
      'Available in all mounting types: Top Pipe, Back Entry, Hose Connection, and Thread Connection',
      'Color-coded gas-specific connector probes (O2, N2O, AIR-4, CO2, VAC)',
    ],
    specifications: [
      { label: 'Locking Mechanism', value: 'Single Lock, Front Loading' },
      { label: 'Supported Gases', value: 'Oxygen, N2O, Medical Air 4 bar, Air 7 bar, CO2, Vacuum' },
      { label: 'Connection Options', value: 'Top Entry, Back Entry Hose Connection, Thread Connection' },
    ],
  },
  {
    slug: 'bpc-flowmeter-humidifier',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'SKFM SERIES',
    name: 'BPC Flowmeter With Humidifier',
    shortDescription:
      'Back-pressure compensated Thorpe-tube flowmeters (Adult 0-15, Pediatric 0-5, Infant 0-3 LPM) with autoclavable polycarbonate humidifier bottles, Twin Y-connector, and FA valves.',
    overview:
      'S-Kumar Medical Gas Flowmeters are calibrated for Adult (0–15 LPM), Pediatric (0–5 LPM), and Infant (0–3 LPM) oxygen therapy as well as Medical Air. Constructed with chromium-plated brass bodies, sintered brass filters, and shatter-resistant autoclavable polycarbonate humidifiers.',
    primaryImage: '/assets/products/ADULT FLOWMETER.jpeg',
    galleryImages: [
      { src: '/assets/products/ADULT FLOWMETER.jpeg', caption: 'Adult BPC Flowmeter with Humidifier' },
      { src: '/assets/products/O2 FLOWMETER ONLY.png', caption: 'O2 Flowmeter Only' },
      { src: '/assets/products/PEDIATRIC FLOWMETER ONLY (0 To 5 Lpm).png', caption: 'Pediatric Flowmeter Only (0–5 LPM)' },
      { src: '/assets/products/PEDIATRIC FLOWMETER WITH HUMIDIFIER (0 TO 3 LPM).png', caption: 'Infant/Pediatric Flowmeter with Humidifier (0–3 LPM)' },
      { src: '/assets/products/TWIN FLOWMETER WITH Y CONNECTOR.png', caption: 'Twin Flowmeter with Y Connector' },
      { src: '/assets/products/FA VALVE WITH HUMIDIFIER.png', caption: 'FA Valve with Humidifier' },
      { src: '/assets/products/HUMIDIFIER ONLY.jpeg', caption: 'Autoclavable Humidifier Bottle Only' },
    ],
    pdfUrl: '/docs/SKumar-FLOWMETER.pdf',
    pdfLabel: 'Flowmeter & Humidifier Catalog (PDF)',
    standards: ['IS / ISO 15002 : 2008', 'IS / ISO 7396-1 : 2016 + A1 : 2017', 'HTM 02-01', 'CE Certified'],
    features: [
      'Back-pressure compensated Thorpe-style design for accurate flow across the entire scale',
      '3 calibrated variants: Infant (0–3 LPM), Pediatric (0–5 LPM), and Adult (0–15 LPM)',
      'Chromium-plated brass or anodized aluminium body with sintered brass filter',
      'Autoclavable polycarbonate humidifier bottle (121 °C for 5 min) with over-pressure safety valve',
      'Adaptable to DIN, BS, JIS quick-connect probes, DISS, Nut & Nipple, Twin Y-Connector, or MOX Regulator',
    ],
    specifications: [
      { label: 'Order Codes', value: 'SKFMO-A1 (Adult 0–15) | SKFM-P05 (Ped 0–5) | SKFM-P03 (Infant 0–3) | SKFMA-A15 (Air)' },
      { label: 'Calibrated Accuracy', value: '61 psig (4.2 bar) at 21 °C, ±10% of scale or 0.2 L/min' },
      { label: 'Inlet / Outlet Connection', value: '3/8" BSP RH or 1/8" BSPT | 6 mm ID tapered hose barb' },
      { label: 'Humidifier Jar Capacity', value: '250 ml total (100 ml max water level), shatter-resistant PC' },
    ],
  },
  {
    slug: 'medical-suction-units',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'WARD VACUUM SERIES',
    name: 'Medical Suction Units (Ward Vacuum)',
    shortDescription:
      'Centralized ward vacuum regulators with hydrophobic anti-bacterial filter and autoclavable collection jars (200ml, 600ml, 1000ml, 2000ml, 5000ml).',
    overview:
      'S-Kumar Ward Vacuum Units provide precision stepless suction control for nasal, gastrointestinal, tracheal, oral, and pharyngeal procedures. Equipped with two-stage contamination protection via an overflow trap and easily replaceable hydrophobic microbiological filter.',
    primaryImage: '/assets/products/600 MLWARD VACUUM UNIT.jpeg',
    galleryImages: [
      { src: '/assets/products/600 MLWARD VACUUM UNIT.jpeg', caption: '600 ml Ward Vacuum Unit' },
      { src: '/assets/products/200 ML WARD VACUUM UNIT.jpeg', caption: '200 ml Ward Vacuum Unit' },
      { src: '/assets/products/2000 ML JAR WITH LID.png', caption: '2000 ml Collection Jar with Lid' },
    ],
    pdfUrl: '/docs/SKUMAR WARD VACUUM.pdf',
    pdfLabel: 'Ward Vacuum Datasheet (PDF)',
    standards: ['ISO 10079-3', 'CE Certified', 'DIN / BS / JIS / American Probe Compatible'],
    features: [
      'Precision stepless vacuum control with quick ON/OFF switch',
      'Two-stage contamination protection: series vacuum trap + hydrophobic anti-bacterial filter',
      'Mountable directly on medical gas terminal units or bed head rail systems',
      'Available with 200 ml, 600 ml, 1000 ml, 2000 ml (Clip Type), and 5000 ml jars',
      'Compatible with BS, DIN, JIS, and American vacuum outlets',
    ],
    specifications: [
      { label: 'Line Pressure', value: 'Centralized MGPS Vacuum at (-) 600 mmHg ((-) 2000 mbar)' },
      { label: 'Body Material', value: 'ABS Virgin Plastic with Medical Grade Vacuum Gauge' },
      { label: 'Jar Capacities', value: '200 ml, 600 ml, 1000 ml, 2000 ml (Clip Type), 5000 ml' },
      { label: 'Applications', value: 'Nasal, Gastro-intestinal, Tracheal, Oral & Pharyngeal suction' },
    ],
  },
  {
    slug: 'theatre-suction-units',
    categorySlug: 'downstream-devices',
    categoryName: 'Downstream Devices',
    series: 'TVU-2000 SERIES',
    name: 'Theatre Suction Units (Spider & Trolley Models)',
    shortDescription:
      'Mobile surgical suction trolleys with dual 2000 ml autoclavable polycarbonate jars, RIGHT/LEFT/OFF selector switch, and hydrophobic bacterial filter trap.',
    overview:
      'Designed for operating theatres, S-Kumar Theatre Suction Units are available in 5-castor Spider and compact Trolley models. Each unit connects directly to the centralized vacuum network and includes a step-less 0–760 mmHg regulator, dual 2000 ml overflow-protected jars, and hydrophobic bacterial filters.',
    primaryImage: '/assets/products/THEATRE SUCTION UNIT - SPIDER MODEL.jpeg',
    galleryImages: [
      { src: '/assets/products/THEATRE SUCTION UNIT - SPIDER MODEL.jpeg', caption: 'Theatre Suction Unit — Spider Model' },
      { src: '/assets/products/THEATRE SUCTION UNIT - TROLLY MODEL.jpeg', caption: 'Theatre Suction Unit — Trolley Model' },
      { src: '/assets/products/THEATER SUTION UNIT WITH TRAP DEVICE.png', caption: 'Theatre Suction Unit with Trap Device' },
    ],
    pdfUrl: '/docs/SKUMAR TV UNIT.pdf',
    pdfLabel: 'Theatre Suction Unit Datasheet (PDF)',
    standards: ['IS / ISO 10079-3 : 2014', 'ISO 13485:2016', 'ISO 9001:2015', 'CE Certified'],
    features: [
      'Available in Spider Model (5-castor base with safety trap) and Trolley Model',
      'Dual 2000 ml autoclavable polycarbonate collection jars (121 °C for 15 min) with overflow trap',
      'Selector switch with ON-OFF and RIGHT-LEFT jar selection',
      'Step-less vacuum regulation (0–760 mmHg) with counterclockwise gauge',
      'Vacuum trap with disposable hydrophobic bacterial filter in series to protect pipeline',
    ],
    specifications: [
      { label: 'Free Flow Suction', value: '60 LPM @ 300 mmHg (40 kPa) below atmospheric pressure' },
      { label: 'Vacuum Gauge Scale', value: '0–760 mmHg in 20 mmHg increments (±5% full scale)' },
      { label: 'Collection Jars', value: '2 × 2000 ml + 2 Catheter Jars (Autoclavable @ 121 °C)' },
      { label: 'Optional Pediatric Range', value: 'Controllable vacuum range from 0–100 mmHg' },
    ],
  },

  // ==================== MEDICAL SUPPLY UNITS ====================
  {
    slug: 'bed-head-panel',
    categorySlug: 'medical-supply-units',
    categoryName: 'Medical Supply Units',
    series: 'BHP SERIES',
    name: 'Bed Head Panel (Horizontal / Vertical / Compartment)',
    shortDescription:
      'Extruded aluminium alloy bed head panels in Double Rail, Double Compartment, Smooth Curve, Wooden/Anodized, and Vertical ICU configurations.',
    overview:
      'S-Kumar Bed Head Panels integrate medical gas terminal outlets, AC electrical sockets, RJ45/RJ11 data ports, nurse call cutouts, and medical equipment rails into a single cleanroom-grade extruded aluminium profile (2.5 mm thickness) finished in textured epoxy RAL coating or wooden/anodized finishes.',
    primaryImage: '/assets/products/BHP RAIL CLAMP.jpeg',
    galleryImages: [
      { src: '/assets/products/BHP RAIL CLAMP.jpeg', caption: 'Bed Head Panel Rail Clamp & Accessory Mount' },
      { src: '/assets/products/MONITOR ARM - HAND TYPE.jpeg', caption: 'Monitor Arm — Hand Type' },
      { src: '/assets/products/MONITOR ARM - SLIDING TYPE.jpeg', caption: 'Monitor Arm — Sliding Type' },
    ],
    pdfUrl: '/docs/SKumar-BHP.pdf',
    pdfLabel: 'Bed Head Panel Catalog (PDF)',
    standards: ['IS / ISO 11197 : 2019', 'IS / ISO IEC 60601-1:2015', 'IS / ISO 7396-1 : 2016', 'IS / ISO 19054 (Medical Rail)', 'IP54 & Class II'],
    features: [
      'Configurations: Double Rail, Double Compartment, Smooth Curve, Row, Continues, Wooden/Anodized, Vertical ICU',
      'Extruded Aluminium Alloy Profile (T = 2.5 mm) with textured epoxy powder coating',
      'Provisions for DIN outlets as standard (BS, JIS, MEDGAS & GENTEC on request)',
      'Compatible with 5/6/10/13A AC power sockets, RJ45 data, RJ11 phone, USB & SEEB earthing',
      'Optional Nurse Call cutout and full range of rail-mounted accessories (IV stand, monitor arm, basket)',
    ],
    specifications: [
      { label: 'Body Material', value: 'Extruded Aluminium Alloy Profile (T = 2.5 mm)' },
      { label: 'Dimensions (Double Rail)', value: 'Custom × 100 × 310 mm' },
      { label: 'Dimensions (Round / Vertical)', value: 'Custom × 90 × 250 mm (Round) | 350 × 80 × Custom mm (Vertical)' },
      { label: 'Utility Connections', value: 'Concealed / Copper stub pipe 12 mm with flared riser' },
      { label: 'Protection Class', value: 'Class II & IP54' },
    ],
  },
  {
    slug: 'pendants-ot-icu',
    categorySlug: 'medical-supply-units',
    categoryName: 'Medical Supply Units',
    series: 'CSU / PENDANT SERIES',
    name: 'Pendants (OT / ICU Ceiling Supply Units)',
    shortDescription:
      'Ceiling-mounted Single Arm, Double Arm, ICU Rigid, Endoscopic, OT Rigid, Pneumatic Brake, Motorized, and Bridge Pendants with 330° rotation.',
    overview:
      'S-Kumar Ceiling Supply Units (Pendants) provide ergonomic horizontal and vertical positioning of medical gases, electrical power, data ports, and surgical monitors in Operating Theatres, ICUs, Neonatology, and Recovery Rooms. Built from high-strength aluminium extrusion with up to 120 kg load capacity.',
    primaryImage: '/assets/products/SINGLE ARM ANESTHESIA PENDANT.jpeg',
    galleryImages: [
      { src: '/assets/products/SINGLE ARM ANESTHESIA PENDANT.jpeg', caption: 'Single Arm Anesthesia Pendant' },
      { src: '/assets/products/PENDANT NIST.jpeg', caption: 'Pendant NIST Gas Connection' },
      { src: '/assets/products/MONITOR ARM - HAND TYPE.jpeg', caption: 'Monitor Arm — Hand Type' },
      { src: '/assets/products/MONITOR ARM - SLIDING TYPE.jpeg', caption: 'Monitor Arm — Sliding Type' },
    ],
    pdfUrl: '/docs/S KUMAR PENDENT.pdf',
    pdfLabel: 'Ceiling Supply Unit / Pendant Catalog (PDF)',
    standards: ['IS / ISO 11197 : 2019', 'IS / ISO IEC 60601-1:2015', 'IS / ISO 7396-1 : 2016', 'IS / ISO 19054 : 2005', 'CE Certified'],
    features: [
      'Variants: Single Arm, Double Arm, ICU Rigid, Endoscopic, OT Rigid, Pneumatic Brake, Motorized & Bridge',
      '5–8 gas & vacuum outlet connections with color-coded H.P. hoses (NIST optional)',
      '5–8 Nos. of 5/15A electrical sockets with RJ45 Data Port and protective earth wiring',
      '0–330° arm rotation with 80 kg to 120 kg load-carrying capacity',
      'Add-on accessories: Tray, Tray with Drawer, Wired Basket, Monitor Arm, Monitor Tray, IV Stand',
    ],
    specifications: [
      { label: 'Material & Finish', value: 'High Strength Aluminium Extrusion, Epoxy Coated RAL 7035' },
      { label: 'Console Size', value: '300 × 200 mm (L×W), Height: 600–1000 mm' },
      { label: 'Arm Lengths', value: '500 mm, 750 mm, 1000 mm and combinations (8 mm thickness)' },
      { label: 'Rotation', value: '0° – 330°' },
      { label: 'Load Capacity', value: 'Max 80 kg (Adult) | Max 120 kg (Pediatric) | Max 100 kg (Infant)' },
    ],
  },
  {
    slug: 'nurse-call-system',
    categorySlug: 'medical-supply-units',
    categoryName: 'Medical Supply Units',
    series: 'NCS-40 SERIES',
    name: 'Nurse Call System',
    shortDescription:
      '10-inch TFT Touch Screen Nurse Station Display Unit supporting up to 40 patient beds with voice annunciation, bedside Call/Clear modules, and event history.',
    overview:
      'Designed for hospitals and nursing homes, the S-Kumar Nurse Call System eliminates patient call delays with an intuitive 10-inch TFT touchscreen Nurse Station supporting up to 40 beds, paired with bedside Call/Clear modules and customizable voice annunciation.',
    primaryImage: '/assets/products/2 GAS ALARM.png',
    galleryImages: [
      { src: '/assets/products/2 GAS ALARM.png', caption: 'Centralized Display Console' },
    ],
    pdfUrl: '/docs/S KUMAR - FULLY AUTOMATIC.pdf',
    pdfLabel: 'Nurse Call System Catalog (PDF)',
    standards: ['CE Certified', '24/7 Continuous Operation'],
    features: [
      '10-inch TFT Touch Screen Display supporting up to 40 patient beds',
      'Bedside module with simple Call and Clear buttons plus LED status indicators',
      'Built-in voice annunciation ("Attention Please, Patient Calling") & audio-visual alerts',
      'Event history storage with date/time stamping and user-configurable room/bed names',
      'Fire-retardant dust-proof CRCA 18 SWG steel enclosure (RAL 9010)',
    ],
    specifications: [
      { label: 'Capacity', value: 'Up to 40 Patient Beds' },
      { label: 'Enclosure Dimensions', value: '400 × 300 × 65 mm (L × H × D)' },
      { label: 'Power Connection', value: 'External 12 V DC Adapter' },
      { label: 'Mounting', value: 'Horizontal — Surface Mountable' },
    ],
  },

  // ==================== ENVIRONMENTAL DEVICES ====================
  {
    slug: 'agss-system',
    categorySlug: 'environmental-devices',
    categoryName: 'Environmental Devices',
    series: 'AGSS SIMPLEX / DUPLEX',
    name: 'Anaesthesia Gas Scavenging System (Simplex / Duplex)',
    shortDescription:
      'Centralized Simplex and Duplex AGSS blower plants engineered to safely extract waste anaesthetic gases from operating theatres.',
    overview:
      'S-Kumar Anaesthesia Gas Scavenging Systems (AGSS) protect surgical teams from chronic exposure to waste anaesthetic gases such as nitrous oxide and volatile agents. Available in Simplex and Duplex redundant configurations with dedicated wall/pendant terminal units and remote start/stop control.',
    primaryImage: '/assets/products/PENDANT NIST.jpeg',
    galleryImages: [
      { src: '/assets/products/PENDANT NIST.jpeg', caption: 'AGSS & Pendant Terminal Interface' },
    ],
    pdfUrl: '/docs/SKumar-PDFCatalog.pdf',
    pdfLabel: 'Full S-Kumar Product Catalog (PDF)',
    standards: ['IS / ISO 7396-2', 'HTM 02-01', 'CE Certified'],
    features: [
      'Available in Simplex (single blower) and Duplex (duty + standby) configurations',
      'High-efficiency side-channel regenerative blowers for continuous silent operation',
      'Remote ON/OFF control switches at operating theatre nurse/anaesthesia stations',
      'Dedicated AGSS terminal outlets with air-break receiving system compatibility',
      'Integrated thermal overload protection and BMS fault monitoring contacts',
    ],
    specifications: [
      { label: 'Configurations', value: 'Simplex & Duplex (Automatic Duty / Standby)' },
      { label: 'Compliance', value: 'IS / ISO 7396-2 & HTM 02-01' },
      { label: 'Application', value: 'Operating Theatres, Recovery Rooms & Anaesthesia Induction' },
      { label: 'Monitoring', value: 'Local Status Indicators + Remote Control & BMS Output' },
    ],
  },
];

export function getProductBySlug(slug) {
  return catalogProducts.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug) {
  return productCategories.find((c) => c.slug === slug);
}

export function getProductsByCategory(categorySlug) {
  return catalogProducts.filter((p) => p.categorySlug === categorySlug);
}
