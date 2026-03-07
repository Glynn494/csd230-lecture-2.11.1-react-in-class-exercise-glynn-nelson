// frontend/src/Cpu.jsx
import { useState } from 'react';

function Cpu({ id, warrantyMonths, coreCount, onDelete, onUpdate }) {
    // 1. Local state for "Edit Mode"
    const [isEditing, setIsEditing] = useState(false);
    const [tempCoreCount, setTempCoreCount] = useState(coreCount);
    const [tempWarrantyMonths, setTempWarrantyMonths] = useState(warrantyMonths);

    // 2. Handle Save
    const handleSave = () => {
        const updatedCpu = {
            id,
            coreCount: parseInt(tempCoreCount),
            warrantyMonths: parseInt(tempWarrantyMonths),
        };

        onUpdate(id, updatedCpu);
        setIsEditing(false);
    };

    // 3. Conditional Rendering: EDIT MODE
    if (isEditing) {
        return (
            <div className="cpu-row editing" style={{ border: '2px solid #4444ff', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', gap: '10px', backgroundColor: '#eef' }}>
                <input type="number" value={tempCoreCount} onChange={(e) => setTempCoreCount(e.target.value)} style={{ flex: 1 }} placeholder="Core Count" />
                <input type="number" value={tempWarrantyMonths} onChange={(e) => setTempWarrantyMonths(e.target.value)} style={{ width: '80px' }} placeholder="Warranty (months)" />

                <button onClick={handleSave} style={{ backgroundColor: '#28a745', color: 'white' }}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d', color: 'white' }}>Cancel</button>
            </div>
        );
    }

    // 4. Conditional Rendering: VIEW MODE
    return (
        <div className="cpu-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9' }}>
            <div className="cpu-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>CPU #{id}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Core Count:</strong> {coreCount} | <strong>Warranty:</strong> {warrantyMonths} months
                </p>
            </div>

            <div className="cpu-actions">
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}

export default Cpu;