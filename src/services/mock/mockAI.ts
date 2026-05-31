// ========================================
// AGREON — Mock AI Analysis Data
// ========================================
import type { AIScan } from '@/types';
import { apiClient } from '../apiClient';

export const mockScans: AIScan[] = [
  {
    id: 's1',
    fieldId: 'f4',
    fieldName: 'West Citrus Orchard',
    imageUrl: '/mock/scan-citrus.jpg',
    status: 'completed',
    disease: {
      name: 'Citrus Greening (HLB)',
      confidence: 94.7,
      severity: 'critical',
      description: 'Huanglongbing (HLB) is a devastating citrus disease caused by Candidatus Liberibacter bacteria. Infected trees produce misshapen, bitter fruits and eventually die.',
      treatments: [
        {
          id: 't1',
          name: 'Insecticide Application',
          type: 'chemical',
          description: 'Apply systemic insecticide targeting Asian citrus psyllid vectors.',
          applicationMethod: 'Foliar spray at 14-day intervals',
          frequency: 'Every 2 weeks during active season',
          estimatedCost: 350,
        },
        {
          id: 't2',
          name: 'Nutritional Therapy',
          type: 'biological',
          description: 'Enhanced micronutrient foliar program to sustain tree health.',
          applicationMethod: 'Foliar spray with zinc, manganese, and boron',
          frequency: 'Monthly',
          estimatedCost: 180,
        },
        {
          id: 't3',
          name: 'Infected Tree Removal',
          type: 'cultural',
          description: 'Remove severely infected trees to prevent spread.',
          applicationMethod: 'Physical removal and proper disposal',
          frequency: 'As needed',
          estimatedCost: 500,
        },
      ],
      affectedArea: 35,
    },
    scannedAt: '2026-05-29T06:45:00Z',
  },
  {
    id: 's2',
    fieldId: 'f1',
    fieldName: 'North Wheat Field',
    imageUrl: '/mock/scan-wheat.jpg',
    status: 'completed',
    disease: undefined,
    scannedAt: '2026-05-29T08:30:00Z',
  },
  {
    id: 's3',
    fieldId: 'f6',
    fieldName: 'Vineyard Slope',
    imageUrl: '/mock/scan-grape.jpg',
    status: 'completed',
    disease: {
      name: 'Powdery Mildew',
      confidence: 87.2,
      severity: 'medium',
      description: 'Fungal disease causing white powdery coating on leaves and fruit. Reduces photosynthesis and grape quality.',
      treatments: [
        {
          id: 't4',
          name: 'Sulfur Spray',
          type: 'chemical',
          description: 'Apply wettable sulfur fungicide to affected areas.',
          applicationMethod: 'Foliar spray in early morning or evening',
          frequency: 'Weekly during outbreak',
          estimatedCost: 120,
        },
        {
          id: 't5',
          name: 'Canopy Management',
          type: 'cultural',
          description: 'Improve air circulation by pruning excess foliage.',
          applicationMethod: 'Manual pruning of inner canopy',
          frequency: 'Once per season',
          estimatedCost: 200,
        },
      ],
      affectedArea: 18,
    },
    scannedAt: '2026-05-28T16:30:00Z',
  },
  {
    id: 's4',
    fieldId: 'f2',
    fieldName: 'East Olive Grove',
    imageUrl: '/mock/scan-olive.jpg',
    status: 'completed',
    disease: {
      name: 'Olive Leaf Spot',
      confidence: 72.5,
      severity: 'low',
      description: 'Fungal infection causing circular dark spots on olive leaves. Typically manageable with proper treatment.',
      treatments: [
        {
          id: 't6',
          name: 'Copper Fungicide',
          type: 'chemical',
          description: 'Apply copper-based fungicide as preventive treatment.',
          applicationMethod: 'Foliar spray after rain periods',
          frequency: 'Every 3-4 weeks',
          estimatedCost: 95,
        },
      ],
      affectedArea: 8,
    },
    scannedAt: '2026-05-27T11:00:00Z',
  },
  {
    id: 's5',
    fieldId: 'f3',
    fieldName: 'South Tomato Greenhouse',
    imageUrl: '/mock/scan-tomato.jpg',
    status: 'completed',
    disease: undefined,
    scannedAt: '2026-05-26T14:20:00Z',
  },
];

export const aiService = {
  getScans: () => apiClient.get(mockScans, 600),
  analyzeImage: (file: any, fieldId: string) => apiClient.post(null, {
    ...mockScans[0],
    id: `scan-${Date.now()}`,
    fieldId,
    scannedAt: new Date().toISOString()
  }, 2500)
};
