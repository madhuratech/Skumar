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
    href: '#solutions',
    widthClass: 'w-64',
    items: [
      { label: 'Medical Gas Systems', href: '#solutions' },
      { label: 'Laboratory Gas Systems', href: '#solutions' },
      { label: 'Vacuum Systems', href: '#solutions' },
      { label: 'Gas Distribution Systems', href: '#solutions' },
    ],
  },
  {
    label: 'Services',
    href: '#why-us',
    widthClass: 'w-60',
    items: [
      { label: 'Preventive Maintenance', href: '#why-us' },
      { label: 'Global Field Engineering', href: '#global' },
    ],
  },
];

export const mobileNavLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#/products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#why-us' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export const heroSlides = [
  {
    eyebrow: '01 / Clinical Infrastructure',
    title: 'Welcome to Our Company',
    description:
      'Delivering innovative medical gas and laboratory solutions with outstanding quality and reliability.',
    ctaLabel: 'Explore Our Products',
    ctaHref: '#products',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrD854FjzLl8BetTivMrZLIm944nR7KPFGcKxDc-5psVYEkzDw-kHgX-rlZy1mK4hX87aZ6rwv_0P6trjqYVj1SVu3H448uyHOoLhpM76zFeKZEBXDf-nfNbRMvbsPcKFchjQtYES7B_iqkZkIyG_tv48ozVQxBursdtyJ56c1D9sIQewvsseE6TswHwpkirZ_RMkyrXnZHBEI9REzdzrHnRfe29st8CYHVUiCKUEC9TG5ahv-3w',
    imageAlt: 'Modern medical gas equipment installation in a clinical facility',
  },
  {
    eyebrow: '02 / Hospital Pipelines',
    title: 'Advanced Medical Gas Systems',
    description:
      'Providing reliable medical gas pipeline systems and advanced healthcare infrastructure solutions.',
    ctaLabel: 'Discover Solutions',
    ctaHref: '#solutions',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQHrFdEAdUVmJa4f5UzYGWTDmjU56AwBF81OqAs_JonizFtp3DuLDIUZDhm_qMY0ewxL6p02En99nWhKfoR38q_2X0P9CASvt3lEUaa3vJchDddqOSN7AGOqAAtWPRd_R0ZHY8YkCbVsoAP2KsFIE2EEk8OGOuS8fzaRsoeBLYBazP38rE8BpEfiVkKBmhNE6LXOIjSdDqw6Au8jEXPpy93aKuLBi43u9NJUOUZnBUADevSXLL',
    imageAlt: 'Hospital medical gas pipeline equipment with precision gauges',
  },
  {
    eyebrow: '03 / Precision Manufacturing',
    title: 'Quality You Can Trust',
    description:
      'Our commitment to engineering excellence ensures safety, performance, and dependable service.',
    ctaLabel: 'Learn More',
    ctaHref: '#about',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrC2-9qHvgppfizzLNt9TgC-SP_ioEFe6E5X_2ZfIrFbFhZcm0elOjUWjoCPti8GD6vvjPozD_FQ0_vIqtpOZpwMYI84DV9Z_6WnvcfWe8C8ch4nGuVZbBizAVIpwF1ydjV77K-lh_hk253X6ktkTfKAgQ41TXDGM6LMrKjM9hHcZzlruqveNXJ8cGqiIzQSLBsWnxPXK7N6Hw2W9Az3bOzjCh6P5OO_hDAcHVSfFMOCMqyOENoF',
    imageAlt: 'Precision industrial medical equipment manufacturing facility',
  },
  {
    eyebrow: '04 / Worldwide Support',
    title: 'Global Service Excellence',
    description:
      'Delivering professional support, technical expertise, and dependable solutions worldwide.',
    ctaLabel: 'Contact Us',
    ctaHref: '#contact',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpiMEgSBvTZOjT4-xAbkxme_zkAu3qP38pj6BynKmwBOts2fAX_ryD4uV1wHqiH-H-IejOi1lDZT0BqlSscRzaoo6mQA4kWjQ25OF2hNV3uGWuRY-5T-F2HBCLLtgY0tuuy9z_ZQVFVDN846rU0KrHy_I4HiMDo4maOH6aSPrWyfOk1E6Qm1bWOY5oYklY8-u52-fEXPegJDwZ1k8pY1_PoG4ZTDO6nlpCy0hYl2_TtRN4s_MC',
    imageAlt: 'Professional engineering and service team inspecting clinical systems',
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
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrDL12meYi5cv90C1YPaWnhjx0JO45jxLY-gqWUAOdTBsKl5FiYM8ZRvsNgxVovIL3lEgLLlBkCTz_O6RPfucokCQJn0UOl41FWvAUzxsX1LUEa09b_4O_OmyVA2aSDmR_cdvZ8bK_WNPgJ1OoCMb_N-9bMQGe5NfivcMWXVQXQiugvFcbbV4Oib6QAiqh5wVm1hEAqLFZLjRam4p6Qw9qlGLG9ugFR1wHkq_R118T8_c8DqydYaLdw0gCxS3d7X',
    imageAlt: 'Hospital intensive care medical gas system',
  },
  {
    title: 'Laboratory Gas Systems',
    description:
      'Ultra-high-purity specialty gas distribution for research, pharmaceutical, and pathology labs.',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBWoAO2Ftpee-tT3OQ0Oh72WKWNdyUytFrOLPgdPo8n2RYEQDP0yZII80waVsLN-oOEtEHiBjs1w_eTo6sCRVVFdkPvXVLUiBwFbhPyr3J43PrUIm_SZW5oMm5RgObE0E4ivAI0trUCirM8bh2-MTodO0VUZDHLAqg1NN3wjN_UeTh7vwshERyZqEICq6n_-ckuJZ1qeIznvs5ilzWS6QV7OeWlYQfpDrDZ3SwNK_oVJdbOF0uSZl5Hiw',
    imageAlt: 'Analytical laboratory gas distribution bench',
  },
  {
    title: 'Vacuum Systems',
    description:
      'Redundant surgical suction and bacterial filtration plants built for zero-downtime reliability.',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzDoF5wyKqmMri-wTjTn30iiGup-A6kSBDX8Y0YTiiZRe8OhWrKQzY5gaiY3aTxL1nnKhZps_biwPkTdaFVa1CrAy9WasXu61YaT63S3uRJRFXr6_zkN0YAd4-K2zjmbxIu86n5FqyxPm1qrPkCLb8yn7I0mp22dofGXCoKJPKCvDvf7zIm5x6u35LibMxLUUKNiKX8-rVuo-5adep9PkMiv6i7JjoJS11ZiOEwDamhw2Qnv3TeG1r',
    imageAlt: 'Central hospital medical vacuum plant room',
  },
  {
    title: 'Gas Distribution Systems',
    description:
      'Zone isolation valves, master alarm panels, and pressure-regulated pipeline networks.',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAPncTKvqo9-xeLWssYNQ2lfUIoZNPoYzzz3-twB2eyEn6bgGNx2DywZ-8XLkIz91v0xLJyEK402hR98kMbEMo1wJ2oW8oHuLxtoEBqyAUXsQSsGwGAKx46KebnYNqJlkz-n6FA4jSxVsRqEXZIpyVefxWc6FArw6WuWLqWwV2sbbUO8gupqjcFJg181QOXS196UW1pHxtTB0e8wop-DdPFw0PfAuePpQ-h1IGEYLUT5wUcbUwYQ4MoQ_aNCIHC',
    imageAlt: 'Hospital corridor medical gas zone valve box and alarm panel',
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
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrDLJZJC42duGxy0mEkgXC6tUpCv9lpbOrZe_tcdBXk0o_ArBO4737gPCB4PX-hjQV2P0XPEzLaS5MgBPYdftWytGQMlxy6lrmGHgLMUiGtyGkTMPPO95Gl852KWK6Z1y7Le0CB0hJ58RgbruMScsFAGqFHej7JNvXQdEmZp_ENrFYNknTwDAGn6-UjRemWJg30hyTGwKEs34JBIgT6hINgq1tVnI3oBD6TOKZlGwBU',
    imageAlt: 'European Healthcare Engineering Summit',
  },
  {
    date: 'October 28, 2026',
    title: 'ISO 7396-1 Compliance Guide for New Surgical Wing Builds',
    description:
      'Technical whitepaper detailing redundant vacuum sizing and zone isolation best practices.',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAh6QBBJmIfynVW-EN596-bY_ljWgOVBM9q_KL4puHvx_XBSk0tlSKX1Qk6LMujhm7WQCuI8dQ-NMMK8OD5DSD2q4qW8_wtHua9FsD8VVviXxbu6dvIFLnpIiJw_CJBxBYTUedl0K74j6WBjddV7Gv-IVtILnStM86fxSDzybhNJI74PGG9x5Om18vhBqgCIR149HAs5bSaIgF1craOwaMiY1SKZ9pGEEpgXE7s01lL',
    imageAlt: 'Cleanroom calibration of medical gas regulators',
  },
  {
    date: 'October 09, 2026',
    title: 'Regional Medical Center Completes Zero-Downtime Plant Upgrade',
    description:
      'How a 900-bed acute care facility modernized its central medical air plant without interrupting ICU care.',
    imageSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_5QvtDArqIHTIeRAFiCT4lwjivPgEbsRVnBm2SQg-lEg92DNKR-gyCpbN_3xKvbMv2bHoqrwPo3ZipnDr2o_7NHZiS2T3tmP27piJiBKvx3dfiF5QU5Y4x92-ZcJoYmss7E3bsLFMnfOLB5fzx19nM1I3VLta9ULghHpWAnvS5UR8REKSoP7d1z1sVfIRk8sEkh0yD0FFgo7z50V5RW7JQ8jcVNQPQeFsxrYIWjEY',
    imageAlt: 'Hospital facility director reviewing gas pipeline telemetry',
  },
];

export const footerQuickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export const footerProductLinks = [
  { label: 'Upstream Devices', href: '#/category/upstream-devices' },
  { label: 'Midstream Devices', href: '#/category/midstream-devices' },
  { label: 'Downstream Devices', href: '#/category/downstream-devices' },
  { label: 'Medical Supply Units', href: '#/category/medical-supply-units' },
  { label: 'Environmental Devices', href: '#/category/environmental-devices' },
];
