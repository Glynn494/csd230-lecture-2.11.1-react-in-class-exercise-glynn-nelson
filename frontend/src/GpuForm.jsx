// frontend/src/GpuForm.jsx
import { useState } from 'react';

function GpuForm({ onGpuAdded }) {
    // 1. Define state for each input field
    const [vramGb, setVramGb] = useState(8);
    const [warrantyMonths, setWarrantyMonths] = useState(12);

    // 2. The Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const newGpu = {
            vramGb: parseInt(vramGb),
            warrantyMonths: parseInt(warrantyMonths),
        };

        // 3. POST to Spring Boot
        fetch('/api/gpus', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newGpu),
        })
            .then(response => response.json())
            .then(savedGpu => {
                alert("GPU Saved!");
                onGpuAdded(savedGpu);
                // 4. Clear the form
                setVramGb(8);
                setWarrantyMonths(12);
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New GPU</h3>
            <input type="number" placeholder="VRAM (GB)" value={vramGb} onChange={(e) => setVramGb(e.target.value)} min="1" required />
            <input type="number" placeholder="Warranty (months)" value={warrantyMonths} onChange={(e) => setWarrantyMonths(e.target.value)} min="0" required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default GpuForm;