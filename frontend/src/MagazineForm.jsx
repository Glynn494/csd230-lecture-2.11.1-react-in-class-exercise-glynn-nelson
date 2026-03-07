// frontend/src/MagazineForm.jsx
import { useState } from 'react';

function MagazineForm({ onMagazineAdded }) {
    // 1. Define state for each input field
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [copies, setCopies] = useState(1);
    const [orderQty, setOrderQty] = useState(1);
    const [currentIssue, setCurrentIssue] = useState('');

    // 2. The Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const newMagazine = {
            title,
            price: parseFloat(price),
            copies: parseInt(copies),
            orderQty: parseInt(orderQty),
            currentIssue: currentIssue ? currentIssue.substring(0, 16) + ':00' : null,
        };

        // 3. POST to Spring Boot
        fetch('/api/magazines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMagazine),
        })
            .then(response => response.json())
            .then(savedMagazine => {
                alert("Magazine Saved!");
                onMagazineAdded(savedMagazine);
                // 4. Clear the form
                setTitle('');
                setPrice(0);
                setCopies(1);
                setOrderQty(1);
                setCurrentIssue('');
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Magazine</h3>
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} step="0.01" min="0" required />
            <input type="number" placeholder="Copies in Stock" value={copies} onChange={(e) => setCopies(e.target.value)} min="0" required />
            <input type="number" placeholder="Order Quantity" value={orderQty} onChange={(e) => setOrderQty(e.target.value)} min="1" required />
            <input type="datetime-local" placeholder="Current Issue Date" value={currentIssue} onChange={(e) => setCurrentIssue(e.target.value)} required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default MagazineForm;