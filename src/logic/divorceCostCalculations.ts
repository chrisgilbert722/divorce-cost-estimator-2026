export interface DivorceCostInput {
  divorceType: string;
  stateOfFiling: string;
  assetComplexity: string;
  childrenInvolved: string;
  attorneyInvolvement: string;
}

export interface DivorceCostResult {
  totalCostLow: number;
  totalCostHigh: number;
  attorneyCostLow: number;
  attorneyCostHigh: number;
  filingCostLow: number;
  filingCostHigh: number;
  complexityIndicator: string;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const DIVORCE_TYPE_BASE: Record<string, [number, number]> = {
  'uncontested': [1500, 5000],
  'mediated': [5000, 15000],
  'collaborative': [10000, 30000],
  'contested': [15000, 50000],
  'high-conflict': [30000, 100000],
};

const STATE_MULT: Record<string, [number, number]> = {
  'low-cost': [0.7, 0.8],
  'average': [0.9, 1.0],
  'high-cost': [1.1, 1.3],
  'very-high-cost': [1.3, 1.6],
};

const ASSET_COMPLEXITY_MULT: Record<string, [number, number]> = {
  'simple': [0.8, 0.9],
  'moderate': [1.0, 1.2],
  'complex': [1.3, 1.6],
  'very-complex': [1.6, 2.2],
};

const CHILDREN_ADD: Record<string, [number, number]> = {
  'no': [0, 0],
  'yes': [2000, 8000],
};

const ATTORNEY_LEVEL: Record<string, [number, number]> = {
  'none': [0, 500],
  'limited': [1000, 3000],
  'standard': [3000, 10000],
  'full': [8000, 25000],
  'aggressive': [15000, 50000],
};

const FILING_FEES: Record<string, [number, number]> = {
  'low-cost': [150, 250],
  'average': [250, 400],
  'high-cost': [350, 500],
  'very-high-cost': [400, 600],
};

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function calculateDivorceCost(input: DivorceCostInput): DivorceCostResult {
  const base = DIVORCE_TYPE_BASE[input.divorceType] ?? DIVORCE_TYPE_BASE['contested']!;
  const state = STATE_MULT[input.stateOfFiling] ?? STATE_MULT['average']!;
  const complexity = ASSET_COMPLEXITY_MULT[input.assetComplexity] ?? ASSET_COMPLEXITY_MULT['moderate']!;
  const children = CHILDREN_ADD[input.childrenInvolved] ?? CHILDREN_ADD['no']!;
  const attorney = ATTORNEY_LEVEL[input.attorneyInvolvement] ?? ATTORNEY_LEVEL['standard']!;
  const filing = FILING_FEES[input.stateOfFiling] ?? FILING_FEES['average']!;

  const baseCostLow = Math.round(base[0] * state[0] * complexity[0]);
  const baseCostHigh = Math.round(base[1] * state[1] * complexity[1]);

  const attorneyCostLow = Math.round(attorney[0] * state[0]);
  const attorneyCostHigh = Math.round(attorney[1] * state[1]);

  const totalCostLow = baseCostLow + children[0] + attorneyCostLow + filing[0];
  const totalCostHigh = baseCostHigh + children[1] + attorneyCostHigh + filing[1];

  let complexityIndicator = 'Low';
  if (input.assetComplexity === 'complex' || input.assetComplexity === 'very-complex' || input.divorceType === 'high-conflict') {
    complexityIndicator = 'High';
  } else if (input.assetComplexity === 'moderate' || input.divorceType === 'contested') {
    complexityIndicator = 'Medium';
  }

  const breakdown: DivorceCostResult['breakdown'] = [
    { label: 'Base Legal Process', valueLow: fmt(baseCostLow), valueHigh: fmt(baseCostHigh) },
    { label: 'Attorney Fees', valueLow: fmt(attorneyCostLow), valueHigh: fmt(attorneyCostHigh) },
    { label: 'Filing Fees', valueLow: fmt(filing[0]), valueHigh: fmt(filing[1]) },
    { label: 'Child Custody Costs', valueLow: fmt(children[0]), valueHigh: fmt(children[1]) },
    { label: 'Total Estimated Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
    { label: 'Complexity Risk', valueLow: complexityIndicator, valueHigh: complexityIndicator },
  ];

  return { totalCostLow, totalCostHigh, attorneyCostLow, attorneyCostHigh, filingCostLow: filing[0], filingCostHigh: filing[1], complexityIndicator, breakdown };
}
