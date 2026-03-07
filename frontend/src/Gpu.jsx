// frontend/src/Gpu.jsx
import { useState } from 'react';

function Gpu({ id, warrantyMonths, vramGb, onDelete, onUpdate }) {
    // 1. Local state for "Edit Mode"
    const [isEditing, setIsEditing] = useState(false);
    const [tempVramGb, setTempVramGb] = useState(vramGb);
    const [tempWarrantyMonths, setTempWarrantyMonths] = useState(warrantyMonths);

    // 2. Handle Save
    const handleSave = () => {
        const updatedGpu = {
            id,
            vramGb: parseInt(tempVramGb),
            warrantyMonths: parseInt(tempWarrantyMonths),
        };

        onUpdate(id, updatedGpu);
        setIsEditing(false);
    };

    // 3. Conditional Rendering: EDIT MODE
    if (isEditing) {
        return (
            <div className="gpu-row editing" style={{ border: '2px solid #4444ff', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', gap: '10px', backgroundColor: '#eef' }}>
                <input type="number" value={tempVramGb} onChange={(e) => setTempVramGb(e.target.value)} style={{ flex: 1 }} placeholder="VRAM (GB)" />
                <input type="number" value={tempWarrantyMonths} onChange={(e) => setTempWarrantyMonths(e.target.value)} style={{ width: '80px' }} placeholder="Warranty (months)" />

                <button onClick={handleSave} style={{ backgroundColor: '#28a745', color: 'white' }}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d', color: 'white' }}>Cancel</button>
            </div>
        );
    }

    // 4. Conditional Rendering: VIEW MODE
    return (
        <div className="gpu-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9' }}>
            <div className="gpu-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>GPU #{id}</h3>
                <p style={{ margin: '0' }}>
                    <strong>VRAM:</strong> {vramGb} GB | <strong>Warranty:</strong> {warrantyMonths} months
                </p>
            </div>

            <div className="gpu-actions">
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}

export default Gpu;