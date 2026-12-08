export const navDropdowns = [
  {
    label: 'Products',
    href: '#/products',
    widthClass: 'w-64',
    items: [
      {
        label: 'Upstream Devices',
        href: '#/category/upstream-devices',
        subitem: [
          { label: 'Cylinder Manifold System', href: '#/product/cylinder-manifold-system' },
          {
            label: 'Control Panel With Automatic Change over System',
            href: '#/product/automatic-changeover-system',
          },
          { label: 'Medical Vacuum Control Panel', href: '#/product/medical-vacuum-control-panel' },
        ],
      },
      {
        label: 'Midstream Devices',
        href: '#/category/midstream-devices',
        subitem: [
          { label: 'Zonal Valve Box', href: '#/product/zonal-valve-box' },
          {
            label: 'Medical Alarm Systems',
            href: '#/category/midstream-devices',
            inneritem: [
              { label: 'Digital/Analog (MED HORN)', href: '#/product/alarm-med-horn' },
              { label: 'LCD Display (MED-TOUCH)', href: '#/product/alarm-med-touch' },
            ],
          },
          { label: 'Alarm with Valve box units (FLOW Check)', href: '#/product/flow-check-avsu' },
          { label: 'Master Alarm System', href: '#/product/master-alarm-system' },
        ],
      },
      {
        label: 'Downstream Devices',
        href: '#/category/downstream-devices',
        subitem: [
          {
            label: 'Medical Gas outlets',
            href: '#/product/din-standard-outlet',
            inneritem: [
              { label: 'Din Standard', href: '#/product/din-standard-outlet' },
              { label: 'British standard', href: '#/product/british-standard-outlet' },
              { label: 'JIS Standard', href: '#/product/jis-standard-outlet' },
              { label: 'MED Gas', href: '#/product/med-gas-outlet' },
            ],
          },
          { label: 'BPC Flowmeter With Humidifier', href: '#/product/bpc-flowmeter-humidifier' },
          { label: 'Medical Suction Units', href: '#/product/medical-suction-units' },
          { label: 'Theatre Suction Units', href: '#/product/theatre-suction-units' },
        ],
      },
      {
        label: 'Medical Supply Units',
        href: '#/category/medical-supply-units',
        subitem: [
          { label: 'Bed Head Panel', href: '#/product/bed-head-panel' },
          { label: 'Pendents (OT/ICU)', href: '#/product/pendants-ot-icu' },
          { label: 'Nurse Call System', href: '#/product/nurse-call-system' },
        ],
      },
      {
        label: 'Environmental Devices',
        href: '#/category/environmental-devices',
        subitem: [
          {
            label: 'Anaesthesia Gas Scavenging System (Simplex/Duplex)',
            href: '#/product/agss-system',
          },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    href: '#/solutions',
    widthClass: 'w-64',
    items: [
      { label: 'Medical Gas Systems', href: '#/solutions' },
      { label: 'Laboratory Gas Systems', href: '#/solutions' },
      { label: 'Vacuum Systems', href: '#/solutions' },
      { label: 'Gas Distribution Systems', href: '#/solutions' },
    ],
  },
  {
    label: 'Services',
    href: '#/services',
    widthClass: 'w-60',
    items: [
      { label: 'Preventive Maintenance', href: '#/services' },
      { label: 'Global Field Engineering', href: '#/services' },
    ],
  },
];

export const mobileNavLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#/about' },
  { label: 'Products', href: '#/products' },
  { label: 'Solutions', href: '#/solutions' },
  { label: 'Services', href: '#/services' },
  { label: 'Resources', href: '#/resources' },
  { label: 'Contact', href: '#/contact' },
];

export const heroSlides = [
  {
    eyebrow: '01 / Clinical Infrastructure',
    title: 'Welcome to S-Kumar Medical',
    description:
      'Delivering ISO 7396-1 & HTM 02-01 certified medical gas pipeline systems with outstanding quality and reliability since 1988.',
    ctaLabel: 'Explore Our Products',
    ctaHref: '#/products',
    imageSrc: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png',
    imageAlt: 'S-Kumar Medical Gas Control Panel Board',
  },
  {
    eyebrow: '02 / Hospital Pipelines',
    title: 'Advanced Medical Gas Systems',
    description:
      'Providing reliable zonal valve boxes, microprocessor area alarms, and advanced healthcare pipeline infrastructure.',
    ctaLabel: 'Discover Solutions',
    ctaHref: '#/solutions',
    imageSrc: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png',
    imageAlt: 'S-Kumar 6 Gas Zonal Valve Box Side Entry',
  },
  {
    eyebrow: '03 / OT & ICU Engineering',
    title: 'Ceiling Supply & Bed Head Units',
    description:
      'Ergonomic surgical pendants and extruded aluminium bed head panels built for critical care environments.',
    ctaLabel: 'About Us',
    ctaHref: '#/about',
    imageSrc: '/assets/products/SINGLE ARM ANESTHESIA PENDANT.jpeg',
    imageAlt: 'S-Kumar Single Arm Anesthesia Pendant',
  },
  {
    eyebrow: '04 / Terminal & Suction Hardware',
    title: 'Precision Clinical Hardware',
    description:
      'DIN, British, and JIS medical gas outlets, BPC flowmeters, and surgical suction units trusted across hospitals.',
    ctaLabel: 'Contact Us',
    ctaHref: '#/contact',
    imageSrc: '/assets/products/THEATRE SUCTION UNIT - SPIDER MODEL.jpeg',
    imageAlt: 'S-Kumar Theatre Suction Unit Spider Model',
  },
];

export const aboutStats = [
  { value: '1988', label: 'Quality Since' },
  { value: '13485', label: 'ISO Medical QMS' },
  { value: 'ISO', label: '7396-1 Certified' },
];

export const products = [
  {
    series: 'GCS / ACO SERIES',
    title: 'Automatic Changeover & Manifold Systems',
    description:
      '4-Source, 3-Source, and 2-Source HMI touchscreen changeover units paired with modular high-pressure cylinder manifolds.',
    imageSrc: '/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png',
    imageAlt: 'S-Kumar Medical Gas Control Panel Board',
    href: '#/product/automatic-changeover-system',
  },
  {
    series: 'ZVB / FLOW CHECK',
    title: 'Zonal Valve Boxes & Area Alarms',
    description:
      '1 to 6 gas Area Valve Service Units (AVSU), FLOW CHECK alarm-valve panels, and Zone Alert touchscreen alarms.',
    imageSrc: '/assets/products/6 GAS VALVE BOX  SIDE ENTRY.png',
    imageAlt: 'S-Kumar 6 Gas Zonal Valve Box Side Entry',
    href: '#/product/zonal-valve-box',
  },
  {
    series: 'DIN / BS / JIS / MEDGAS',
    title: 'Medical Gas Terminal Units & Flowmeters',
    description:
      'Gas-specific indexed wall, panel, and pendant outlets alongside back-pressure compensated BPC flowmeters and suction units.',
    imageSrc: '/assets/products/DIN WALL MOUNTING OUTLET.jpeg',
    imageAlt: 'S-Kumar DIN Standard Wall Mounting Medical Gas Outlet',
    href: '#/product/din-standard-outlet',
  },
];

export const solutions = [
  {
    title: 'Medical Gas Systems',
    description:
      'Complete oxygen, nitrous oxide, and medical air supply architectures for acute care facilities.',
    imageSrc: '/assets/products/DIN PANEL MOUNTING ONE TOUCH OUTLET.png',
    imageAlt: 'Hospital intensive care medical gas terminal system',
  },
  {
    title: 'Laboratory Gas Systems',
    description:
      'Ultra-high-purity specialty gas distribution and piston regulators for research and pathology labs.',
    imageSrc: '/assets/products/PISTON REGULATOR.png',
    imageAlt: 'High flow piston gas regulator for laboratory distribution',
  },
  {
    title: 'Vacuum Systems',
    description:
      'Redundant surgical suction and bacterial filtration units built for zero-downtime clinical reliability.',
    imageSrc: '/assets/products/THEATER SUTION UNIT WITH TRAP DEVICE.png',
    imageAlt: 'Hospital surgical theatre suction unit with trap device',
  },
  {
    title: 'Gas Distribution Systems',
    description:
      'Zone isolation valves, microprocessor area alarms, and pressure-regulated pipeline networks.',
    imageSrc: '/assets/products/3 GAS VALVE BOX  SIDE NTRY.png',
    imageAlt: 'Medical gas 3 gas zonal valve box',
  },
];

export const whyChooseUsItems = [
  {
    icon: 'verified_user',
    title: 'Quality and Reliability',
    description:
      'Every manifold, valve, and alarm undergoes 100% factory pressure and purity testing before dispatch.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Engineering Excellence',
    description:
      'Dedicated pipeline designers collaborate with hospital architects on BIM-ready, code-compliant layouts.',
  },
  {
    icon: 'public',
    title: 'Global Support',
    description:
      'Regional service centers and certified field engineers ensure rapid spare parts and commissioning support.',
  },
  {
    icon: 'support_agent',
    title: 'Customer Satisfaction',
    description:
      'Long-term preventive maintenance partnerships trusted by over 4,200 acute care hospitals worldwide.',
  },
];

export const newsArticles = [
  {
    date: 'November 14, 2026',
    title: 'S-Kumar Presents Next-Gen 10" HMI Changeover & Master Alarms',
    description:
      'Showcasing real-time medical gas pressure, Modbus RTU telemetry, and Telegram fault alerts for hospital networks.',
    imageSrc: '/assets/products/2 GAS ALARM.png',
    imageAlt: 'S-Kumar Medical Gas Area Alarm',
  },
  {
    date: 'October 28, 2026',
    title: 'ISO 7396-1 Compliance Guide for New Surgical Wing Builds',
    description:
      'Technical whitepaper detailing redundant vacuum sizing and zone isolation best practices.',
    imageSrc: '/assets/products/S KUMAR -BS STANDARD OUTLET.png',
    imageAlt: 'S-Kumar British Standard Medical Gas Outlet',
  },
  {
    date: 'October 09, 2026',
    title: 'Regional Medical Center Completes Zero-Downtime Plant Upgrade',
    description:
      'How a 900-bed acute care facility modernized its central medical air plant without interrupting ICU care.',
    imageSrc: '/assets/products/TWIN FLOWMETER WITH Y CONNECTOR.png',
    imageAlt: 'S-Kumar Twin Flowmeter with Y Connector',
  },
];

export const footerQuickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#/about' },
  { label: 'Solutions', href: '#/solutions' },
  { label: 'Services', href: '#/services' },
  { label: 'Resources', href: '#/resources' },
  { label: 'Contact', href: '#/contact' },
];

export const footerProductLinks = [
  { label: 'Upstream Devices', href: '#/category/upstream-devices' },
  { label: 'Midstream Devices', href: '#/category/midstream-devices' },
  { label: 'Downstream Devices', href: '#/category/downstream-devices' },
  { label: 'Medical Supply Units', href: '#/category/medical-supply-units' },
  { label: 'Environmental Devices', href: '#/category/environmental-devices' },
];
