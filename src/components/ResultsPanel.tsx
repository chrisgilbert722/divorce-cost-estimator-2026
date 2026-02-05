import { DivorceCostResult } from '../logic/divorceCostCalculations';
interface ResultsPanelProps { result: DivorceCostResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Total Divorce Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total estimated divorce cost range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.attorneyCostLow)} – {fmt(result.attorneyCostHigh)}</div><div className="stat-label">Attorney Fees</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.filingCostLow)} – {fmt(result.filingCostHigh)}</div><div className="stat-label">Filing Fees</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.complexityIndicator}</div><div className="stat-label">Complexity Risk</div></div>
            </div>
        </div>
    );
}
