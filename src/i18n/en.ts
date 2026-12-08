import type { TranslationSchema } from './types';

export const en: TranslationSchema = {
  meta: {
    langAttr: 'en',
    title: 'GridGuard™ — Intelligent Power Continuity Platform for Critical Infrastructure',
    description:
      'GridGuard™ is an integrated technological platform ensuring uninterrupted power for Kazakhstan’s intelligent transport systems and critical infrastructure. BAKAD pilot deployment.',
    ogTitle: 'GridGuard™ — National Infrastructure Platform',
    ogDescription:
      '0 ms transfer time, 80–260 V voltage regulation, −40°C to +50°C IP65 climate protection, and centralized SNMP monitoring. BAKAD highway pilot deployment.',
  },
  brand: {
    name: 'GridGuard™',
    subtitle: 'Intelligent Power Continuity Platform',
    country: 'Republic of Kazakhstan',
    presentationDate: 'February 2026',
  },
  nav: {
    overview: 'Overview',
    problem: 'Challenge',
    solution: 'Solution',
    pilot: 'Pilot Project',
    technology: 'Technology',
    vision: 'National Vision',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    skipToContent: 'Skip to main content',
  },
  hero: {
    eyebrow: 'National Infrastructure Platform • Kazakhstan',
    title: 'GridGuard™ — Intelligent Power Continuity Platform for Critical Infrastructure.',
    subtitle:
      'An integrated technological solution engineered to support uninterrupted operation of Kazakhstan’s intelligent transport systems — from expressways to national infrastructure facilities.',
    primaryCta: 'Explore the Project',
    secondaryCta: 'Pilot Project Results',
    imageAlt: 'Modern multi-lane highway in Kazakhstan with an intelligent transport system gantry and matte industrial IP65 roadside power cabinet',
    imageCaption: 'Integrated power continuity infrastructure engineered for intelligent highways',
    imageTag: 'IP65 • 0 ms • SNMP',
    metrics: [
      {
        value: '0 ms',
        label: 'Backup transfer time',
      },
      {
        value: '61',
        label: 'Cabinets at BAKAD pilot site',
      },
      {
        value: '80–260 V',
        label: 'Input voltage range',
      },
      {
        value: '−40°C to +50°C',
        label: 'Declared operating climate range',
      },
    ],
  },
  problem: {
    eyebrow: 'Context & Challenge',
    title: 'Power Continuity Is the Foundation of Critical Infrastructure Operations.',
    lead:
      'Modern intelligent highways depend directly on stable electrical supply. Grid fluctuations, sudden outages, and extreme weather directly compromise roadside digital operations and road safety.',
    dependenciesTitle: 'Four Core Highway Systems Dependent on Stable Power',
    dependencies: [
      {
        title: 'Toll Collection Systems',
        description: 'Continuous transaction processing and vehicle passage recording across toll corridors.',
      },
      {
        title: 'CCTV & Security',
        description: '24/7 video surveillance and continuous situational awareness along the highway.',
      },
      {
        title: 'Network Communications',
        description: 'Uninterrupted transmission of critical operational data to control centers.',
      },
      {
        title: 'Traffic Management',
        description: 'Stable operation of roadside controllers, sensors, and signage equipment.',
      },
    ],
    flowTitle: 'Risk Chain: Challenge → Impact → Need for an Integrated Platform',
    flowSteps: [
      {
        stage: '01 / Challenge',
        title: 'Grid & Environmental Threats',
        items: [
          'Input voltage fluctuations',
          'Emergency utility grid outages',
          'Extreme climatic conditions',
        ],
      },
      {
        stage: '02 / Impact',
        title: 'Operational & Financial Disruption',
        items: [
          'Unplanned equipment reboots',
          'Data loss and operational interruption',
          'Increased maintenance and operational costs',
        ],
      },
      {
        stage: '03 / Imperative',
        title: 'Comprehensive Infrastructure Solution',
        items: [
          'Unified platform instead of fragmented devices',
          'Field-ready climatic and physical protection',
          'Centralized supervision and preventive maintenance',
        ],
      },
    ],
    criticalStatBadge: 'Key Presentation Insight',
    criticalStatValue: '50 ms',
    criticalStatText:
      'Even a brief 50-millisecond power interruption can trigger failures in sensitive systems, leading to operational disruption and compromised security.',
  },
  solution: {
    eyebrow: 'The GridGuard™ Solution',
    title: 'One Intelligent Infrastructure Platform Instead of Fragmented Equipment.',
    lead:
      'GridGuard™ is not a standalone uninterruptible power supply — it is a complete, integrated infrastructure platform engineered for continuous field operation under demanding outdoor conditions.',
    platformNote:
      'Voltage regulation, double-conversion online inverter, battery backup, climate-controlled IP65 enclosures, and centralized SNMP supervision operate as one coordinated system.',
    components: [
      {
        code: '01',
        title: 'Automatic Voltage Regulation',
        metric: '80–260 V',
        description: 'Wide-range stabilization delivering consistent output regardless of utility grid quality.',
      },
      {
        code: '02',
        title: 'Online Inverter',
        metric: 'Double Conversion',
        description: 'True online double-conversion topology eliminating interruptions during grid failures.',
      },
      {
        code: '03',
        title: 'UPS Architecture',
        metric: 'Battery Backup',
        description: 'Battery-backed power continuity designed for deep-discharge operating cycles.',
      },
      {
        code: '04',
        title: 'IP65 Outdoor Cabinets',
        metric: 'Climate-Controlled',
        description: 'Protection against dust, moisture, temperature extremes, and external hazards.',
      },
      {
        code: '05',
        title: 'SNMP Monitoring',
        metric: 'Central Supervision',
        description: 'Centralized oversight of roadside equipment health from a unified control center.',
      },
      {
        code: '06',
        title: 'Smart Maintenance',
        metric: 'Predictive Logic',
        description: 'Operational parameter analysis and predictive maintenance planning.',
      },
    ],
    diagramTitle: 'Platform Component Integration Architecture',
    diagramSubtitle: 'Coordinated power, environmental protection, and digital management layers',
    diagramBadge: 'GridGuard™ Platform Architecture',
    diagramLayers: [
      {
        label: 'Power Continuity Layer',
        items: ['Voltage Regulation (80–260 V)', 'Online Inverter', 'Battery Reserve'],
      },
      {
        label: 'Protection & Climate Layer',
        items: ['Double-Wall IP65 Enclosure', 'Active Cooling & Heating', 'Physical Security'],
      },
      {
        label: 'Digital Supervision Layer',
        items: ['SNMP Telemetry', 'Event & Trend Analytics', 'Preventive Maintenance'],
      },
    ],
  },
  pilot: {
    eyebrow: 'Field Deployment • BAKAD Pilot',
    title: 'Practical Field Operation on Kazakhstan’s Highway Infrastructure.',
    subtitle:
      'Pilot deployment of GridGuard™ on the Big Almaty Ring Road (BAKAD).',
    kazakhstanBadge: 'Real Field Pilot in Kazakhstan',
    presentationNote:
      'The metrics below are presented as pilot operational figures reported in the GridGuard™ project presentation.',
    kpis: [
      {
        value: '61',
        unit: 'cabinets',
        label: 'Installed roadside cabinets',
        detail: '60 active + 1 reserve',
      },
      {
        value: '3.0',
        unit: 'kVA',
        label: 'Power rating per cabinet',
        detail: 'Rated unit capacity',
      },
      {
        value: '1+',
        unit: 'year',
        label: 'Operational duration',
        detail: 'As reported in presentation',
      },
      {
        value: '−60%',
        unit: '',
        label: 'Emergency site visits',
        detail: 'Reported under predictive approach',
      },
    ],
    profileTitle: 'Pilot Project Profile',
    profile: [
      { label: 'Location', value: 'Almaty, Kazakhstan' },
      { label: 'Status', value: 'Operational Pilot Project' },
      { label: 'Facility', value: 'BAKAD Ring Road (24/7 Operations)' },
      { label: 'Environment', value: 'Extreme Continental Climate' },
    ],
    resultsTitle: 'Operational Results Reported in Presentation',
    results: [
      {
        title: 'Output Voltage Stability',
        description: 'Utility grid instability across 80–260 V did not impact connected roadside systems.',
      },
      {
        title: 'Seamless Outage Bridging',
        description: 'Reported 100% power continuity maintained during grid disturbances across the pilot.',
      },
      {
        title: 'Continuous Toll & Security Activity',
        description: 'Toll collection and CCTV security equipment remained operational throughout.',
      },
      {
        title: 'Zero Recorded Downtime',
        description: 'No service interruptions recorded for protected systems during the reported pilot period.',
      },
    ],
    imageAlt: 'Modern toll highway corridor and overhead toll gantry in the Almaty region',
    imageCaption: 'BAKAD highway corridor — 24/7 operation of intelligent road infrastructure',
    schematicTitle: 'Schematic Cabinet Distribution Along the Corridor',
    schematicSubtitle: '60 active roadside nodes + 1 reserve cabinet (3.0 kVA each)',
    schematicDisclaimer:
      'Note: Conceptual engineering schematic for illustration only; not an exact geographic coordinate map.',
    schematicActiveLabel: 'Active Cabinets (60)',
    schematicReserveLabel: 'Reserve Cabinet (1)',
    schematicCorridorLabel: 'BAKAD Highway Corridor',
    schematicPowerSpec: '61 × 3.0 kVA',
  },
  architecture: {
    eyebrow: 'Technical Architecture',
    title: 'Zero-Transfer-Time Online Power Architecture.',
    lead:
      'In a continuous double-conversion online topology, incoming utility power is always conditioned through the inverter. When the grid fails, no mechanical relay switch is required — the battery sustains the inverter instantaneously.',
    modeNormal: 'Normal Grid Mode',
    modeOutage: 'Simulate Grid Outage',
    modeNormalDesc: 'Utility input (80–260 V AC) is stabilized by the regulator and processed via the online inverter to power critical loads while keeping the battery charged.',
    modeOutageDesc: 'External utility grid lost (0 V). With zero mechanical relay switching, the battery bank immediately sustains the inverter — keeping critical load output uninterrupted.',
    gridStatusOnline: 'GRID ONLINE (80–260 V)',
    gridStatusOffline: 'GRID OFFLINE (0 V)',
    outputStatusLabel: 'Critical Load Output',
    outputStatusValue: 'STABILIZED AC • UNINTERRUPTED',
    transferTimeLabel: 'Declared Transfer Time',
    transferTimeValue: '0 ms',
    transferTimeSub: 'In the presented online architecture',
    topologyTag: 'AC → DC → AC Double Conversion',
    nodes: [
      {
        step: '01',
        title: 'Grid Input',
        spec: '80–260 V AC',
        detail: 'Incoming utility electrical power',
      },
      {
        step: '02',
        title: 'Voltage Regulator',
        spec: 'Wide-Range',
        detail: 'Primary input stabilization',
      },
      {
        step: '03',
        title: 'Online Inverter',
        spec: 'Double Conversion',
        detail: 'Continuous AC→DC→AC conversion',
      },
      {
        step: '04',
        title: 'Battery Bank',
        spec: 'Instant Backup',
        detail: 'Direct DC bus support for inverter',
      },
      {
        step: '05',
        title: 'Critical Loads',
        spec: 'Stabilized Output',
        detail: 'Toll, CCTV, comms & traffic controllers',
      },
    ],
    outageScenarioTitle: 'External Grid Outage Scenario',
    outagePoints: [
      'No mechanical relay activation required',
      'No voltage drop on the stabilized output',
      'Battery instantaneously supports the inverter',
      'Connected equipment continues operating without interruption',
    ],
    preventsTitle: 'Disruptions Prevented',
    prevents: [
      'CCTV video frame loss',
      'Network equipment resets',
      'Roadside controller reboots',
      'Toll transaction interruptions',
    ],
  },
  climate: {
    eyebrow: 'Energy Efficiency & Climate Protection',
    title: 'Engineered for Kazakhstan’s Extreme Climate Conditions.',
    lead:
      'Active internal thermal management protects batteries and power electronics from harsh winter freezes and intense summer heat, supporting year-round roadside reliability.',
    rangeLabel: 'Declared Operating Climate Range',
    rangeMin: '−40°C',
    rangeMax: '+50°C',
    rangeNote: 'Year-round outdoor operation with automated thermal control',
    enclosureTitle: 'Climate-Controlled IP65 Outdoor Cabinets',
    enclosureSubtitle: 'Active thermal regulation and environmental sealing for harsh field sites',
    enclosureFeatures: [
      {
        title: 'IP65 Protection Rating',
        description: 'Sealed defense against dust ingress, rain, snow, and harsh outdoor elements.',
      },
      {
        title: 'Double-Wall Construction',
        description: 'Insulated enclosure minimizes heat transfer and stabilizes internal temperatures.',
      },
      {
        title: 'Active Cooling (AC)',
        description: 'Air conditioning activates automatically when internal temperature exceeds safe thresholds.',
      },
      {
        title: 'Automatic Heating',
        description: 'Integrated heating elements prevent battery and electronics freezing during winter.',
      },
      {
        title: 'Temperature Sensors',
        description: 'Continuous internal monitoring with reporting to the central management system.',
      },
    ],
    batteriesTitle: 'Battery Technology Options',
    batteriesSubtitle: 'Comparison of standard and optional energy storage configurations',
    batteryOptions: [
      {
        name: 'Deep-Cycle GEL Batteries',
        badge: 'Standard Configuration',
        description:
          'Standard configuration per presentation. Proven technology offering strong deep-discharge recovery and maintenance-free operation.',
        specs: [
          'Maintenance-free operation',
          'Resilient to frequent deep-discharge cycles',
          'Wide temperature tolerance',
          'Low self-discharge and cost efficiency',
        ],
      },
      {
        name: 'Lithium-Polymer Batteries',
        badge: 'Optional Configuration',
        description:
          'Optional advanced chemistry for deployments requiring higher energy density and faster recharge turnaround.',
        specs: [
          'Higher energy density',
          'Faster charging capability',
          'Reduced weight and compact footprint',
          'Flexible project-specific configuration',
        ],
      },
    ],
  },
  security: {
    eyebrow: 'Physical Security & Civil Engineering',
    title: 'Comprehensive Equipment Protection in Field Environments.',
    lead:
      'Unattended roadside installations require multi-layered mechanical protection, access monitoring, and engineered civil foundations to resist physical threats and environmental wear.',
    illustrationTitle: 'Cabinet & Foundation Cross-Section Diagram',
    illustrationSubtitle: 'Dual-layer enclosure, reinforced concrete base, and underground conduit routing',
    svgLabels: {
      outerShell: 'OUTER STEEL SHELL (OPTIONAL)',
      innerCabinet: 'INNER CABINET • IP65',
      camSensor: 'CAM / SENSOR',
      climateUnit: 'CLIMATE CONTROL (AC + HEATER)',
      powerModuleTop: 'AVR (80–260V) + ONLINE INVERTER',
      powerModuleSub: 'SNMP MODULE • 0 ms TRANSFER',
      batteryShort: 'BAT',
      foundation: 'CONCRETE BASE B40 / M550 + MESH',
      inPower: 'IN POWER',
      outPower: 'OUT POWER',
      cat5: 'CAT5 SNMP',
    },
    layers: [
      {
        tag: 'Layer 1',
        title: 'Inner Technical Cabinet (IP65)',
        description: 'Houses electrical components, battery banks, and climate control within an IP65 enclosure.',
      },
      {
        tag: 'Layer 2 (Optional)',
        title: 'Outer Protective Steel Shell',
        description: 'Reinforced steel barrier adding impact resistance and an extra physical security perimeter.',
      },
      {
        tag: 'Access Control',
        title: 'Door Sensors & Internal Camera',
        description: 'Door open/close switches with instant alerts plus an optional internal verification camera.',
      },
    ],
    threatsTitle: 'Protection Against Physical Threats',
    threats: [
      'Unauthorized access',
      'Vandalism',
      'Theft and sabotage attempts',
      'Accidental physical impacts and vehicle collisions',
    ],
    civilTitle: 'Reinforced Concrete Foundation',
    civilSpecs: [
      { label: 'Concrete Grade', value: 'B40 / M550' },
      { label: 'Reinforcement', value: 'Steel Mesh' },
      { label: 'Waterproofing', value: 'Bitumen Barrier' },
    ],
    conduitsTitle: 'Underground Conduit System',
    conduits: [
      { name: 'Incoming Power', detail: 'Protected underground utility grid connection' },
      { name: 'Outgoing Power', detail: 'Protected distribution to roadside equipment' },
      { name: 'CAT5 Communications', detail: 'Network and SNMP monitoring data conduit' },
    ],
  },
  monitoring: {
    eyebrow: 'Central Monitoring & Smart Maintenance',
    title: 'A Unified Control Center for the Entire Infrastructure.',
    lead:
      'Through the SNMP protocol, all roadside nodes report operational telemetry to a central control center — enabling a shift from reactive repairs to predictive maintenance.',
    demoBanner:
      'Conceptual Interface Demonstration: This dashboard is an illustrative visualization of platform capabilities and does not display live telemetry from BAKAD.',
    snmpTitle: 'Monitored SNMP Parameters',
    snmpParameters: [
      { label: 'Input & Output Voltage', detail: 'Utility quality and output stabilization' },
      { label: 'Load Level', detail: 'Real-time capacity utilization (%)' },
      { label: 'Battery Status & Health', detail: 'Charge level and battery condition' },
      { label: 'Internal Temperature', detail: 'Cabinet climate telemetry' },
      { label: 'Door Status', detail: 'Open / closed detection' },
      { label: 'System Alarms', detail: 'Centralized alerting for all anomalies' },
    ],
    dashboardTitle: 'Control Center Interface (Demo Concept)',
    dashboardSubtitle: 'Illustrative SNMP roadside node supervision console',
    dashboardBadge: 'SNMP • UI CONCEPT',
    nodeSelectorLabel: 'Select Node (Demo)',
    metricsLabels: {
      inputVoltage: 'Input Voltage',
      outputVoltage: 'Output Voltage',
      load: 'Load',
      batteryHealth: 'Battery Health',
      internalTemp: 'Internal Temp',
      doorStatus: 'Door Status',
      status: 'Status',
    },
    eventLogTitle: 'Event History (Demo Log)',
    demoNodes: [
      {
        id: 'GG-04',
        name: 'Node #04 — Toll Gantry',
        zone: 'West Sector (Demo)',
        role: 'Active Cabinet • 3.0 kVA',
        statusText: 'Nominal',
        statusType: 'nominal',
        inputV: '218 V AC',
        outputV: '220 V AC',
        loadPct: '64%',
        batteryPct: '100%',
        tempC: '+21°C',
        door: 'Closed',
        events: [
          { time: '14:20', type: 'info', message: 'Scheduled SNMP poll: all parameters within nominal range' },
          { time: '11:05', type: 'info', message: 'Input dip to 188 V compensated automatically by regulator' },
        ],
      },
      {
        id: 'GG-18',
        name: 'Node #18 — CCTV & Comms',
        zone: 'Central Sector (Demo)',
        role: 'Active Cabinet • 3.0 kVA',
        statusText: 'Nominal',
        statusType: 'nominal',
        inputV: '234 V AC',
        outputV: '220 V AC',
        loadPct: '51%',
        batteryPct: '98%',
        tempC: '+19°C',
        door: 'Closed',
        events: [
          { time: '13:45', type: 'info', message: 'Climate control: internal cabinet temperature stable (+19°C)' },
          { time: '08:12', type: 'info', message: 'Daily battery health diagnostic completed normally' },
        ],
      },
      {
        id: 'GG-42',
        name: 'Node #42 — Traffic Controller',
        zone: 'East Sector (Demo)',
        role: 'Active Cabinet • 3.0 kVA',
        statusText: 'Advisory',
        statusType: 'warning',
        inputV: '164 V AC',
        outputV: '220 V AC',
        loadPct: '72%',
        batteryPct: '96%',
        tempC: '+24°C',
        door: 'Closed',
        events: [
          { time: '14:18', type: 'warn', message: 'Low utility voltage (164 V) — regulator active, output steady at 220 V' },
          { time: '12:30', type: 'info', message: 'Trend analytics: routine preventive inspection scheduled in 14 days' },
        ],
      },
      {
        id: 'GG-61',
        name: 'Node #61 — Reserve Unit',
        zone: 'Service Reserve (Demo)',
        role: 'Reserve Cabinet • 3.0 kVA',
        statusText: 'Standby',
        statusType: 'standby',
        inputV: '222 V AC',
        outputV: '220 V AC',
        loadPct: '12%',
        batteryPct: '100%',
        tempC: '+18°C',
        door: 'Closed',
        events: [
          { time: '09:00', type: 'info', message: 'Reserve unit in ready state, battery charge at 100%' },
          { time: 'Yesterday', type: 'info', message: 'Weekly self-test completed with no faults' },
        ],
      },
    ],
    maintenanceTitle: 'Transition from Reactive to Preventive Maintenance',
    maintenanceShiftFrom: 'Reactive Maintenance (After Failure)',
    maintenanceShiftTo: 'Preventive Maintenance (Before Failure)',
    maintenanceItems: [
      {
        title: 'Event History',
        description: 'Comprehensive event logging for trend analysis and root-cause identification.',
      },
      {
        title: 'Parameter Analysis',
        description: 'Tracking operating hours, battery cycles, and environmental stress conditions.',
      },
      {
        title: 'Maintenance Scheduling',
        description: 'Automated preventive scheduling based on actual field operating profiles.',
      },
      {
        title: 'Trend Analytics & AI Forecasting',
        description: 'AI-assisted analytics forecasting potential component degradation before failures occur.',
      },
    ],
    maintenanceOutcome:
      'Outcome: Fewer emergency site visits, lower operational costs, and higher overall system availability.',
  },
  scalability: {
    eyebrow: 'Solution Scalability',
    title: 'One Unified Architecture Across Multiple Infrastructure Scales.',
    lead:
      'The same proven platform scales seamlessly from compact roadside cabinets to major highway tunnels and national control centers.',
    tiers: [
      {
        badge: 'Roadside & Corridor Nodes',
        title: 'Single-Phase Systems',
        power: '1–10 kW',
        description:
          'Engineered for individual roadside cabinets, toll collection points, and compact monitoring stations.',
        applications: [
          'Roadside infrastructure cabinets',
          'Toll collection points',
          'CCTV and communication nodes',
        ],
      },
      {
        badge: 'Major Transport Infrastructure',
        title: 'Three-Phase Systems',
        power: 'Up to 30 kW',
        description:
          'Designed for high-capacity highway infrastructure including tunnel systems and major control centers.',
        applications: [
          'Tunnel infrastructure',
          'Major control centers',
          'Large-scale infrastructure facilities',
        ],
      },
    ],
    unifiedBannerTitle: 'Consistent Supervision & Support Across Every Scale',
    unifiedBannerText:
      'Single-phase and three-phase deployments share the same SNMP monitoring architecture, maintenance workflows, and technical support model.',
  },
  vision: {
    eyebrow: 'Strategic Value for Kazakhstan',
    title: 'From an Infrastructure Solution to National Technological Capabilities.',
    lead:
      'Beyond supporting road reliability, the GridGuard™ roadmap outlines strategic directions for developing domestic industrial, engineering, and workforce capabilities in Kazakhstan.',
    strategicNote:
      'The pillars below represent strategic development directions for the project.',
    pillars: [
      {
        number: '01',
        title: 'Production Localization',
        description:
          'Developing domestic manufacturing capacity to reduce import dependence and establish resilient local supply chains.',
      },
      {
        number: '02',
        title: 'Engineering & R&D Center',
        description:
          'Building local capabilities in power infrastructure design, product adaptation, and continuous technical improvement.',
      },
      {
        number: '03',
        title: 'Engineering Workforce Training',
        description:
          'Hands-on training for young engineers and structured technology knowledge transfer programs.',
      },
      {
        number: '04',
        title: 'Technological Independence',
        description:
          'Strengthening national expertise for the long-term resilience of critical infrastructure.',
      },
    ],
    modelTitle: 'Implementation Model',
    modelSubtitle: 'End-to-end delivery and lifecycle support framework',
    modelSteps: [
      { step: '01', title: 'Supply', detail: 'Equipment & components' },
      { step: '02', title: 'Installation', detail: 'Professional deployment' },
      { step: '03', title: 'Monitoring', detail: 'Centralized supervision' },
      { step: '04', title: 'Analytics', detail: 'Performance insights' },
      { step: '05', title: 'Maintenance', detail: 'Ongoing lifecycle support' },
    ],
    perspectiveTitle: 'Perspective for National Transport Infrastructure',
    perspectiveText:
      'Field experience from the BAKAD pilot establishes a technical foundation for considering broader deployment across Kazakhstan’s national highways and intelligent transport corridors.',
  },
  cta: {
    eyebrow: 'Institutional Dialogue & Technical Briefing',
    title: 'Reliable Infrastructure Begins with Power Continuity.',
    subtitle:
      'GridGuard™ — a technological platform for the resilient operation of Kazakhstan’s intelligent transport infrastructure.',
    primaryButton: 'Discuss the Project',
    secondaryButton: 'Request Technical Information',
    whatsappMessage: 'Hello! I would like to discuss the GridGuard™ project.',
    contactsPlaceholderTitle: 'Official Project Contact Details',
    contactsPlaceholderItems: [
      { label: 'Project Office', value: 'Residential complex «Saryarka», 1st microdistrict, 68/4, Almaty, Kazakhstan' },
      { label: 'Email', value: 'burak.kirnapci@inpar.kz', href: 'mailto:burak.kirnapci@inpar.kz' },
      { label: 'Telephone / WhatsApp', value: '+7 (701) 995 42 17', href: 'https://wa.me/77019954217' },
    ],
  },
  modals: {
    close: 'Close',
    discussTitle: 'Project Discussion Inquiry',
    discussSubtitle:
      'Arrange a technical briefing or institutional presentation for government agencies, transport operators, and strategic partners.',
    discussDisclaimer:
      'Note: This presentation site operates without an external form backend. Official contact channels will be connected upon publication.',
    fieldOrg: 'Organization / Agency',
    fieldOrgPlaceholder: 'Enter organization or ministry name',
    fieldName: 'Full Name & Title',
    fieldNamePlaceholder: 'e.g., A. S. Suleimenov, Infrastructure Directorate',
    fieldContact: 'Contact Details',
    fieldContactPlaceholder: 'Official email or phone number',
    fieldMessage: 'Area of Interest',
    fieldMessagePlaceholder: 'e.g., BAKAD pilot results, technical architecture, deployment scope',
    submitButton: 'Submit Inquiry (Demo)',
    submittedTitle: 'Inquiry Prepared',
    submittedText:
      'Thank you. Once official project contact channels are connected, inquiries submitted here will be routed directly to the GridGuard™ team.',
    specsTitle: 'GridGuard™ Technical Specification Summary',
    specsSubtitle: 'Core platform parameters presented in the project documentation',
    specsDisclaimer:
      'All listed parameters correspond to the GridGuard™ presentation materials.',
    printButton: 'Print / Save PDF',
    specsRows: [
      { parameter: 'Input Voltage Range', value: '80–260 V AC' },
      { parameter: 'Transfer Time (Double Conversion)', value: '0 ms' },
      { parameter: 'Declared Operating Climate Range', value: '−40°C to +50°C' },
      { parameter: 'Outdoor Enclosure', value: 'IP65, double-wall insulated, active cooling & heating' },
      { parameter: 'Single-Phase Systems', value: '1–10 kW' },
      { parameter: 'Three-Phase Systems', value: 'Up to 30 kW' },
      { parameter: 'Battery Technologies', value: 'Deep-Cycle GEL (Standard) / Lithium-Polymer (Optional)' },
      { parameter: 'Foundation & Conduits', value: 'B40 / M550 concrete, steel mesh, bitumen, underground conduits (CAT5)' },
      { parameter: 'Monitoring & Maintenance', value: 'SNMP protocol, event history, trend analytics & AI forecasting' },
      { parameter: 'BAKAD Pilot Deployment', value: '61 cabinets (60 active + 1 reserve), 3.0 kVA, 1+ year operation' },
    ],
  },
  footer: {
    navigationTitle: 'Navigation',
    languageTitle: 'Language',
    contactsTitle: 'Contact Information',
    contactsNote: 'Official contact details will be published in the next release.',
    copyright: '© 2026 GridGuard™. All rights reserved.',
    disclaimer:
      'Official presentation platform. Pilot deployment metrics reflect figures reported in the GridGuard™ project presentation.',
  },
};
