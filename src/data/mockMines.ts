import type { Mine, Resource } from '@/types/mine';

export const VANADIUM_MINES: Mine[] = [
  {
    id: 'avl-gabanintha',
    name: 'Gabanintha',
    projectName: 'Australian Vanadium Project',
    companyName: 'Australian Vanadium Limited',
    asxTicker: 'AVL',
    resourceType: 'vanadium',
    state: 'WA',
    location: {
      region: 'Meekatharra',
      coordinates: { latitude: -26.9423, longitude: 118.6317 },
    },
    resource: {
      totalMt: 395.4,
      gradePercent: 0.77,
      gradeUnit: 'V₂O₅',
      classification: { measured: 62.0, indicated: 149.0, inferred: 184.4 },
      reportDate: '2022-04-01',
    },
    costCurve: {
      aiscPerTonne: 5800,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 395.4, aiscPerTonne: 5800 },
        { year: 2026, resourceMt: 395.4, aiscPerTonne: 5600 },
        { year: 2027, resourceMt: 395.4, aiscPerTonne: 5500 },
      ],
    },
    progressScores: {
      overall: 7.2,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 6,
          shortDescription: 'BFS completed, seeking project finance',
          detailText:
            'Bankable Feasibility Study completed April 2022 demonstrating strong project economics. Currently in discussions with multiple financiers and strategic partners for project debt and equity funding. Korean MOU partner announced for potential offtake and investment.',
          lastUpdated: '2025-11-15',
          sources: ['ASX Announcements', 'Company Website'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 9,
          shortDescription: 'Well-defined JORC resource, high-grade zone identified',
          detailText:
            'Total resource of 395.4Mt at 0.77% V₂O₅. Includes a high-grade zone of 87.9Mt at 1.07% V₂O₅. Measured + Indicated represents 53% of total resource, providing high confidence for mine planning. Multiple drilling campaigns completed since 2017.',
          lastUpdated: '2025-10-01',
          sources: ['JORC Report 2022', 'ASX Technical Reports'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 7,
          shortDescription: 'EPA assessment underway, baseline studies complete',
          detailText:
            'Environmental review submitted to WA EPA. Comprehensive baseline flora, fauna, and groundwater studies completed. Heritage surveys conducted with Traditional Owners. Environmental Management Plan in development.',
          lastUpdated: '2025-09-20',
          sources: ['WA EPA Register', 'ASX Announcements'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 7,
          shortDescription: 'Mining lease granted, native title agreement in progress',
          detailText:
            'Mining lease M51/883 granted by WA DMIRS. Native title negotiations progressing with Yugunga-Nya people. Listed on Australian Critical Minerals list, eligible for government support programs.',
          lastUpdated: '2025-08-10',
          sources: ['DMIRS WA', 'Federal Critical Minerals List'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 5,
          shortDescription: 'Pre-construction, detailed engineering underway',
          detailText:
            'Detailed engineering and procurement planning in progress. Processing plant design finalized for 12,500 tpa V₂O₅ production. Infrastructure corridor identified. Water supply and power solutions being finalized.',
          lastUpdated: '2025-11-01',
          sources: ['ASX Quarterly Report', 'Company Presentations'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-11-15T08:30:00Z',
    hasRecentChange: true,
    recentChangeDescription: 'New financing MOU announced with Korean partner',
  },
  {
    id: 'tvn-mount-peake',
    name: 'Mount Peake',
    projectName: 'Mount Peake Vanadium-Titanium-Iron Project',
    companyName: 'Tivan Ltd',
    asxTicker: 'TVN',
    resourceType: 'vanadium',
    state: 'NT',
    location: {
      region: 'Barrow Creek',
      coordinates: { latitude: -22.0667, longitude: 134.0833 },
    },
    resource: {
      totalMt: 160,
      gradePercent: 0.28,
      gradeUnit: 'V₂O₅',
      classification: { measured: 0, indicated: 107.0, inferred: 53.0 },
      reportDate: '2021-06-01',
    },
    costCurve: {
      aiscPerTonne: 7200,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 160, aiscPerTonne: 7200 },
        { year: 2026, resourceMt: 160, aiscPerTonne: 7000 },
        { year: 2027, resourceMt: 160, aiscPerTonne: 6800 },
      ],
    },
    progressScores: {
      overall: 5.8,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 5,
          shortDescription: 'DFS completed, seeking offtake agreements',
          detailText:
            'Definitive Feasibility Study completed. Actively seeking offtake agreements for vanadium, titanium, and iron products. Funding structure under development with multiple parties.',
          lastUpdated: '2025-10-15',
          sources: ['ASX Announcements'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 7,
          shortDescription: 'JORC resource established, multi-commodity deposit',
          detailText:
            'Total resource of 160Mt at 0.28% V₂O₅, 3.15% TiO₂, and 23% Fe. Polymetallic deposit with three revenue streams. Indicated resource provides reasonable confidence for planning.',
          lastUpdated: '2025-06-01',
          sources: ['JORC Report'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 6,
          shortDescription: 'EIS approved by NT EPA',
          detailText:
            'Environmental Impact Statement approved by NT EPA. Ongoing compliance with environmental conditions. Monitoring programs in place for local flora and fauna.',
          lastUpdated: '2025-07-20',
          sources: ['NT EPA'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 6,
          shortDescription: 'Mining Management Plan submitted',
          detailText:
            'Mining Management Plan submitted to NT DPIR. Mining lease granted. Strong NT government support for the project as a significant employer and economic driver.',
          lastUpdated: '2025-08-01',
          sources: ['NT DPIR'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 4,
          shortDescription: 'Pre-construction phase',
          detailText:
            'Detailed engineering progressing. TIVAN processing technology pilot tested. Site preparation planning underway. Targeting FID decision pending financing.',
          lastUpdated: '2025-09-01',
          sources: ['ASX Quarterly Report'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-10-20T14:00:00Z',
    hasRecentChange: false,
    recentChangeDescription: null,
  },
  {
    id: 'atv-windimurra',
    name: 'Windimurra',
    projectName: 'Windimurra Vanadium Project',
    companyName: 'Atlantic Vanadium',
    asxTicker: 'ATV',
    resourceType: 'vanadium',
    state: 'WA',
    location: {
      region: 'Mt Magnet',
      coordinates: { latitude: -28.45, longitude: 118.65 },
    },
    resource: {
      totalMt: 235,
      gradePercent: 0.49,
      gradeUnit: 'V₂O₅',
      classification: { measured: 30.0, indicated: 105.0, inferred: 100.0 },
      reportDate: '2023-03-01',
    },
    costCurve: {
      aiscPerTonne: 6500,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 235, aiscPerTonne: 6500 },
        { year: 2026, resourceMt: 235, aiscPerTonne: 6300 },
        { year: 2027, resourceMt: 235, aiscPerTonne: 6100 },
      ],
    },
    progressScores: {
      overall: 4.6,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 3,
          shortDescription: 'Early-stage funding discussions',
          detailText:
            'Early-stage funding discussions with potential investors. Scoping study economics being refined. Previous Windimurra operations provide historical cost data.',
          lastUpdated: '2025-09-01',
          sources: ['Company Reports'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 6,
          shortDescription: 'Historical resource, updated JORC pending',
          detailText:
            'Historical resource of ~235Mt at 0.49% V₂O₅ from previous operations. Updated JORC resource estimate drilling underway. Brownfield site with existing infrastructure knowledge.',
          lastUpdated: '2025-03-01',
          sources: ['JORC Report', 'Historical Records'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 4,
          shortDescription: 'Environmental scoping commenced',
          detailText:
            'Environmental scoping for new operations commenced. Previous mine site rehabilitation assessment underway. Baseline environmental surveys being updated.',
          lastUpdated: '2025-06-15',
          sources: ['WA EPA'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 5,
          shortDescription: 'Exploration license active, mining lease application planned',
          detailText:
            'Exploration licenses active over the Windimurra complex. Mining lease application planned once updated feasibility study is complete.',
          lastUpdated: '2025-07-01',
          sources: ['DMIRS WA'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 3,
          shortDescription: 'Conceptual study phase',
          detailText:
            'Conceptual study phase. Evaluating potential to refurbish existing infrastructure from previous operations. Processing route being optimized.',
          lastUpdated: '2025-05-01',
          sources: ['Company Website'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-09-05T10:00:00Z',
    hasRecentChange: false,
    recentChangeDescription: null,
  },
  {
    id: 'qem-julia-creek',
    name: 'Julia Creek',
    projectName: 'Julia Creek Vanadium Project',
    companyName: 'QEM Ltd',
    asxTicker: 'QEM',
    resourceType: 'vanadium',
    state: 'QLD',
    location: {
      region: 'Julia Creek',
      coordinates: { latitude: -20.6586, longitude: 141.7433 },
    },
    resource: {
      totalMt: 2867,
      gradePercent: 0.31,
      gradeUnit: 'V₂O₅',
      classification: { measured: 0, indicated: 800.0, inferred: 2067.0 },
      reportDate: '2023-09-01',
    },
    costCurve: {
      aiscPerTonne: 8100,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 2867, aiscPerTonne: 8100 },
        { year: 2026, resourceMt: 2867, aiscPerTonne: 7800 },
        { year: 2027, resourceMt: 2867, aiscPerTonne: 7500 },
      ],
    },
    progressScores: {
      overall: 4.0,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 3,
          shortDescription: 'Seed funding, exploring strategic partners',
          detailText:
            'Seed-level funding secured. Actively exploring strategic partnerships and offtake agreements. Scoping study funded and underway.',
          lastUpdated: '2025-10-01',
          sources: ['ASX Announcements'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 6,
          shortDescription: 'Large-scale JORC resource defined',
          detailText:
            'Massive resource of 2,867Mt at 0.31% V₂O₅ in oil shale hosted deposits. Largest vanadium resource in Australia by tonnage. Largely inferred classification — further drilling needed to upgrade.',
          lastUpdated: '2025-09-01',
          sources: ['JORC Report'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 3,
          shortDescription: 'Early-stage environmental baseline studies',
          detailText:
            'Early-stage environmental baseline studies commenced. Oil shale processing will require careful environmental management. EIS preparation not yet started.',
          lastUpdated: '2025-07-01',
          sources: ['QLD DES'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 4,
          shortDescription: 'Exploration permits active',
          detailText:
            'Exploration permits active over the Julia Creek area. Engaging with QLD government on critical minerals strategy alignment.',
          lastUpdated: '2025-08-15',
          sources: ['QLD Resources'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 2,
          shortDescription: 'Scoping study phase',
          detailText:
            'Scoping study in progress. Processing technology testing for oil shale vanadium extraction. Long lead time to production expected.',
          lastUpdated: '2025-06-01',
          sources: ['Company Presentations'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-10-10T09:00:00Z',
    hasRecentChange: true,
    recentChangeDescription: 'Updated scoping study results released',
  },
  {
    id: 'cmg-lindfield',
    name: 'Lindfield',
    projectName: 'Lindfield Vanadium Project',
    companyName: 'Critical Minerals Group',
    asxTicker: 'CMG',
    resourceType: 'vanadium',
    state: 'QLD',
    location: {
      region: 'Richmond',
      coordinates: { latitude: -20.732, longitude: 143.143 },
    },
    resource: {
      totalMt: 713,
      gradePercent: 0.32,
      gradeUnit: 'V₂O₅',
      classification: { measured: 0, indicated: 200.0, inferred: 513.0 },
      reportDate: '2024-01-15',
    },
    costCurve: {
      aiscPerTonne: 7800,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 713, aiscPerTonne: 7800 },
        { year: 2026, resourceMt: 713, aiscPerTonne: 7500 },
        { year: 2027, resourceMt: 713, aiscPerTonne: 7200 },
      ],
    },
    progressScores: {
      overall: 3.8,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 3,
          shortDescription: 'Early exploration funding',
          detailText:
            'Early exploration funding in place. Seeking strategic partners for advancement. Capital requirements being scoped.',
          lastUpdated: '2025-09-15',
          sources: ['ASX Announcements'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 5,
          shortDescription: 'Initial JORC resource, further drilling planned',
          detailText:
            'Initial JORC resource of 713Mt at 0.32% V₂O₅. Largely inferred — significant drilling campaign planned to upgrade resource confidence.',
          lastUpdated: '2024-01-15',
          sources: ['JORC Report'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 3,
          shortDescription: 'No formal environmental submission yet',
          detailText:
            'No formal environmental submission yet. Early-stage desktop environmental review completed. Baseline studies planned.',
          lastUpdated: '2025-06-01',
          sources: ['QLD DES'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 4,
          shortDescription: 'Exploration permits granted',
          detailText:
            'Exploration permits granted by QLD government. Engaging with local councils and Traditional Owner groups.',
          lastUpdated: '2025-07-20',
          sources: ['QLD Resources'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 2,
          shortDescription: 'Pre-scoping, conceptual only',
          detailText:
            'Pre-scoping phase. Conceptual processing routes being evaluated. No engineering studies commenced.',
          lastUpdated: '2025-05-01',
          sources: ['Company Reports'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-09-20T12:00:00Z',
    hasRecentChange: false,
    recentChangeDescription: null,
  },
  {
    id: 'rva-richmond',
    name: 'Richmond-Julia Creek',
    projectName: 'Richmond-Julia Creek Vanadium Project',
    companyName: 'Richmond Vanadium Technology',
    asxTicker: 'RVT',
    resourceType: 'vanadium',
    state: 'QLD',
    location: {
      region: 'Richmond',
      coordinates: { latitude: -20.7282, longitude: 143.1444 },
    },
    resource: {
      totalMt: 1838,
      gradePercent: 0.36,
      gradeUnit: 'V₂O₅',
      classification: { measured: 0, indicated: 500.0, inferred: 1338.0 },
      reportDate: '2023-11-01',
    },
    costCurve: {
      aiscPerTonne: 7500,
      marketPricePerTonne: 11800,
      projections: [
        { year: 2025, resourceMt: 1838, aiscPerTonne: 7500 },
        { year: 2026, resourceMt: 1838, aiscPerTonne: 7200 },
        { year: 2027, resourceMt: 1838, aiscPerTonne: 7000 },
      ],
    },
    progressScores: {
      overall: 5.0,
      categories: {
        financing: {
          key: 'financing',
          label: 'Financing',
          score: 4,
          shortDescription: 'PFS in progress, government co-funding received',
          detailText:
            'Pre-Feasibility Study in progress. Queensland government co-funding received through critical minerals program. Actively engaging with potential offtake partners.',
          lastUpdated: '2025-10-30',
          sources: ['ASX Announcements', 'QLD Government'],
        },
        deposit: {
          key: 'deposit',
          label: 'Deposit / Resource Definition',
          score: 7,
          shortDescription: 'Large JORC resource, infill drilling planned',
          detailText:
            'Large JORC resource of 1,838Mt at 0.36% V₂O₅. Infill drilling campaign planned to upgrade inferred resource to indicated. Resource has significant upside potential.',
          lastUpdated: '2023-11-01',
          sources: ['JORC Report'],
        },
        environmental: {
          key: 'environmental',
          label: 'Environmental Approvals',
          score: 4,
          shortDescription: 'Baseline environmental studies commenced',
          detailText:
            'Baseline environmental studies commenced including flora, fauna, and water studies. Environmental consultant engaged. EIS timeline being planned.',
          lastUpdated: '2025-08-15',
          sources: ['QLD DES'],
        },
        government: {
          key: 'government',
          label: 'Government / Regulatory',
          score: 5,
          shortDescription: 'State government support, critical mineral designation',
          detailText:
            'Strong QLD state government support. Listed as critical mineral project. Exploration permits active. Federal critical minerals strategy alignment.',
          lastUpdated: '2025-09-01',
          sources: ['QLD Resources', 'Federal Critical Minerals'],
        },
        construction: {
          key: 'construction',
          label: 'Construction / Development',
          score: 3,
          shortDescription: 'PFS stage, conceptual plant design',
          detailText:
            'Pre-Feasibility Study stage. Conceptual processing plant design in progress. Evaluating processing options for vanadium recovery from oil shale.',
          lastUpdated: '2025-10-01',
          sources: ['Company Presentations'],
        },
      },
    },
    llmSummary: null,
    lastUpdated: '2025-11-01T16:00:00Z',
    hasRecentChange: true,
    recentChangeDescription: 'Queensland government critical minerals co-funding announced',
  },
];

export const VANADIUM_RESOURCE: Resource = {
  slug: 'vanadium',
  name: 'Vanadium',
  chemicalFormula: 'V₂O₅',
  unit: 'USD/lb',
  currentPrice: 5.35,
  priceHistory: [
    { date: '2024-01-01', price: 7.1 },
    { date: '2024-04-01', price: 6.8 },
    { date: '2024-07-01', price: 6.2 },
    { date: '2024-10-01', price: 5.9 },
    { date: '2025-01-01', price: 5.5 },
    { date: '2025-04-01', price: 5.45 },
    { date: '2025-07-01', price: 5.3 },
    { date: '2025-10-01', price: 5.35 },
  ],
  mines: VANADIUM_MINES,
};
