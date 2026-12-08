export type Language = 'kz' | 'ru' | 'en';

export interface TranslationSchema {
  meta: {
    langAttr: string;
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  brand: {
    name: string;
    subtitle: string;
    country: string;
    presentationDate: string;
  };
  nav: {
    overview: string;
    problem: string;
    solution: string;
    pilot: string;
    technology: string;
    vision: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageCaption: string;
    imageTag: string;
    metrics: {
      value: string;
      label: string;
      note?: string;
    }[];
  };
  problem: {
    eyebrow: string;
    title: string;
    lead: string;
    dependenciesTitle: string;
    dependencies: {
      title: string;
      description: string;
    }[];
    flowTitle: string;
    flowSteps: {
      stage: string;
      title: string;
      items: string[];
    }[];
    criticalStatBadge: string;
    criticalStatValue: string;
    criticalStatText: string;
  };
  solution: {
    eyebrow: string;
    title: string;
    lead: string;
    platformNote: string;
    components: {
      code: string;
      title: string;
      metric: string;
      description: string;
    }[];
    diagramTitle: string;
    diagramSubtitle: string;
    diagramBadge: string;
    diagramLayers: {
      label: string;
      items: string[];
    }[];
  };
  pilot: {
    eyebrow: string;
    title: string;
    subtitle: string;
    kazakhstanBadge: string;
    presentationNote: string;
    kpis: {
      value: string;
      unit: string;
      label: string;
      detail: string;
    }[];
    profileTitle: string;
    profile: {
      label: string;
      value: string;
    }[];
    resultsTitle: string;
    results: {
      title: string;
      description: string;
    }[];
    imageAlt: string;
    imageCaption: string;
    schematicTitle: string;
    schematicSubtitle: string;
    schematicDisclaimer: string;
    schematicActiveLabel: string;
    schematicReserveLabel: string;
    schematicCorridorLabel: string;
    schematicPowerSpec: string;
  };
  architecture: {
    eyebrow: string;
    title: string;
    lead: string;
    modeNormal: string;
    modeOutage: string;
    modeNormalDesc: string;
    modeOutageDesc: string;
    gridStatusOnline: string;
    gridStatusOffline: string;
    outputStatusLabel: string;
    outputStatusValue: string;
    transferTimeLabel: string;
    transferTimeValue: string;
    transferTimeSub: string;
    topologyTag: string;
    nodes: {
      step: string;
      title: string;
      spec: string;
      detail: string;
    }[];
    outageScenarioTitle: string;
    outagePoints: string[];
    preventsTitle: string;
    prevents: string[];
  };
  climate: {
    eyebrow: string;
    title: string;
    lead: string;
    rangeLabel: string;
    rangeMin: string;
    rangeMax: string;
    rangeNote: string;
    enclosureTitle: string;
    enclosureSubtitle: string;
    enclosureFeatures: {
      title: string;
      description: string;
    }[];
    batteriesTitle: string;
    batteriesSubtitle: string;
    batteryOptions: {
      name: string;
      badge: string;
      description: string;
      specs: string[];
    }[];
  };
  security: {
    eyebrow: string;
    title: string;
    lead: string;
    illustrationTitle: string;
    illustrationSubtitle: string;
    svgLabels: {
      outerShell: string;
      innerCabinet: string;
      camSensor: string;
      climateUnit: string;
      powerModuleTop: string;
      powerModuleSub: string;
      batteryShort: string;
      foundation: string;
      inPower: string;
      outPower: string;
      cat5: string;
    };
    layers: {
      tag: string;
      title: string;
      description: string;
    }[];
    threatsTitle: string;
    threats: string[];
    civilTitle: string;
    civilSpecs: {
      label: string;
      value: string;
    }[];
    conduitsTitle: string;
    conduits: {
      name: string;
      detail: string;
    }[];
  };
  monitoring: {
    eyebrow: string;
    title: string;
    lead: string;
    demoBanner: string;
    snmpTitle: string;
    snmpParameters: {
      label: string;
      detail: string;
    }[];
    dashboardTitle: string;
    dashboardSubtitle: string;
    dashboardBadge: string;
    nodeSelectorLabel: string;
    metricsLabels: {
      inputVoltage: string;
      outputVoltage: string;
      load: string;
      batteryHealth: string;
      internalTemp: string;
      doorStatus: string;
      status: string;
    };
    eventLogTitle: string;
    demoNodes: {
      id: string;
      name: string;
      zone: string;
      role: string;
      statusText: string;
      statusType: 'nominal' | 'warning' | 'standby';
      inputV: string;
      outputV: string;
      loadPct: string;
      batteryPct: string;
      tempC: string;
      door: string;
      events: {
        time: string;
        type: 'info' | 'warn';
        message: string;
      }[];
    }[];
    maintenanceTitle: string;
    maintenanceShiftFrom: string;
    maintenanceShiftTo: string;
    maintenanceItems: {
      title: string;
      description: string;
    }[];
    maintenanceOutcome: string;
  };
  scalability: {
    eyebrow: string;
    title: string;
    lead: string;
    tiers: {
      badge: string;
      title: string;
      power: string;
      description: string;
      applications: string[];
    }[];
    unifiedBannerTitle: string;
    unifiedBannerText: string;
  };
  vision: {
    eyebrow: string;
    title: string;
    lead: string;
    strategicNote: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
    modelTitle: string;
    modelSubtitle: string;
    modelSteps: {
      step: string;
      title: string;
      detail: string;
    }[];
    perspectiveTitle: string;
    perspectiveText: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    whatsappMessage: string;
    contactsPlaceholderTitle: string;
    contactsPlaceholderItems: {
      label: string;
      value: string;
      href?: string;
    }[];
  };
  modals: {
    close: string;
    discussTitle: string;
    discussSubtitle: string;
    discussDisclaimer: string;
    fieldOrg: string;
    fieldOrgPlaceholder: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldContact: string;
    fieldContactPlaceholder: string;
    fieldMessage: string;
    fieldMessagePlaceholder: string;
    submitButton: string;
    submittedTitle: string;
    submittedText: string;
    specsTitle: string;
    specsSubtitle: string;
    specsDisclaimer: string;
    printButton: string;
    specsRows: {
      parameter: string;
      value: string;
    }[];
  };
  footer: {
    navigationTitle: string;
    languageTitle: string;
    contactsTitle: string;
    contactsNote: string;
    copyright: string;
    disclaimer: string;
  };
}
