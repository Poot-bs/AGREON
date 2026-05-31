// ========================================
// AGREON — AI Analysis Page Data
// ========================================

export const aiAnalysisSummary = {
  headline: 'Computer vision engine actively monitoring crop health across all fields.',
  bullets: [
    'Trained on 100,000+ disease patterns across 40+ crop types.',
    'West Citrus Orchard flagged with critical Citrus Greening detection.',
    'Average model confidence of 86.2% across recent scans.',
  ],
  modelAccuracy: 94.2,
  patternsIndexed: '100K+',
};

export const aiModelCapabilities = [
  { id: 'disease', label: 'Disease Detection', count: '120+', desc: 'Fungal, bacterial, viral pathogens' },
  { id: 'pest', label: 'Pest Identification', count: '85+', desc: 'Insects, mites, nematodes' },
  { id: 'nutrient', label: 'Nutrient Deficiency', count: '45+', desc: 'NPK, micronutrient stress' },
  { id: 'weed', label: 'Weed Classification', count: '60+', desc: 'Common agricultural weeds' },
];

export const aiAnalysisInsights = [
  {
    id: 'ai-page-1',
    title: 'Critical: Citrus Greening in Zone D',
    description: '94.7% confidence HLB detection. Immediate insecticide and tree removal protocol recommended.',
    confidence: 94,
    type: 'critical' as const,
  },
  {
    id: 'ai-page-2',
    title: 'Powdery mildew risk rising',
    description: 'Vineyard Slope scan shows 87% confidence. Weekly sulfur spray recommended before spread.',
    confidence: 87,
    type: 'warning' as const,
  },
  {
    id: 'ai-page-3',
    title: 'North Wheat Field clear',
    description: 'Latest scan found no pathogens. Continue current monitoring schedule.',
    confidence: 96,
    type: 'positive' as const,
  },
];
