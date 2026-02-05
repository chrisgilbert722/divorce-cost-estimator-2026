import { DivorceCostInput } from '../logic/divorceCostCalculations';

interface InputCardProps { inputs: DivorceCostInput; setInputs: React.Dispatch<React.SetStateAction<DivorceCostInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Divorce Type</label>
                    <select value={inputs.divorceType} onChange={e => setInputs(prev => ({ ...prev, divorceType: e.target.value }))}>
                        <option value="uncontested">Uncontested</option>
                        <option value="mediated">Mediated</option>
                        <option value="collaborative">Collaborative</option>
                        <option value="contested">Contested</option>
                        <option value="high-conflict">High-Conflict</option>
                    </select>
                </div>
                <div className="input-group"><label>State Cost Tier</label>
                    <select value={inputs.stateOfFiling} onChange={e => setInputs(prev => ({ ...prev, stateOfFiling: e.target.value }))}>
                        <option value="low-cost">Low Cost State</option>
                        <option value="average">Average Cost State</option>
                        <option value="high-cost">High Cost State</option>
                        <option value="very-high-cost">Very High Cost State (CA, NY, etc.)</option>
                    </select>
                </div>
                <div className="input-group"><label>Asset Complexity</label>
                    <select value={inputs.assetComplexity} onChange={e => setInputs(prev => ({ ...prev, assetComplexity: e.target.value }))}>
                        <option value="simple">Simple (few shared assets)</option>
                        <option value="moderate">Moderate</option>
                        <option value="complex">Complex (business, real estate)</option>
                        <option value="very-complex">Very Complex (multiple properties, investments)</option>
                    </select>
                </div>
                <div className="input-group"><label>Children Involved</label>
                    <select value={inputs.childrenInvolved} onChange={e => setInputs(prev => ({ ...prev, childrenInvolved: e.target.value }))}>
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                    </select>
                </div>
                <div className="input-group"><label>Attorney Involvement</label>
                    <select value={inputs.attorneyInvolvement} onChange={e => setInputs(prev => ({ ...prev, attorneyInvolvement: e.target.value }))}>
                        <option value="none">None (Pro Se)</option>
                        <option value="limited">Limited Scope</option>
                        <option value="standard">Standard Representation</option>
                        <option value="full">Full Representation</option>
                        <option value="aggressive">Aggressive Litigation</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
