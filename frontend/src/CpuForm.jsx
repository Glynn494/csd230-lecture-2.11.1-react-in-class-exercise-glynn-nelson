// frontend/src/CpuForm.jsx
import { useState } from 'react';

function CpuForm({ onCpuAdded }) {
    // 1. Define state for each input field
    const [coreCount, setCoreCount] = useState(4);
    const [warrantyMonths, setWarrantyMonths] = useState(12);

    // 2. The Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const newCpu = {
            coreCount: parseInt(coreCount),
            warrantyMonths: parseInt(warrantyMonths),
        };

        // 3. POST to Spring Boot
        fetch('/api/cpus', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCpu),
        })
            .then(response => response.json())
            .then(savedCpu => {
                alert("CPU Saved!");
                onCpuAdded(savedCpu);
                // 4. Clear the form
                setCoreCount(4);
                setWarrantyMonths(12);
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New CPU</h3>
            <input type="number" placeholder="Core Count" value={coreCount} onChange={(e) => setCoreCount(e.target.value)} min="1" required />
            <input type="number" placeholder="Warranty (months)" value={warrantyMonths} onChange={(e) => setWarrantyMonths(e.target.value)} min="0" required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default CpuForm;