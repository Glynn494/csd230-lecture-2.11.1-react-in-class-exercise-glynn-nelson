// frontend/src/App.jsx
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './Navbar'
import Home from './Home'
import Book from './Book'
import BookForm from './BookForm'
import Magazine from './Magazine'
import MagazineForm from './MagazineForm'
import Cpu from './Cpu'
import CpuForm from './CpuForm'
import Gpu from './Gpu'
import GpuForm from './GpuForm'
import './App.css'

function App() {
    // --- Books State ---
    const [books, setBooks] = useState([]);
    const [booksLoading, setBooksLoading] = useState(true);

    // --- Magazines State ---
    const [magazines, setMagazines] = useState([]);
    const [magazinesLoading, setMagazinesLoading] = useState(true);

    // --- CPUs State ---
    const [cpus, setCpus] = useState([]);
    const [cpusLoading, setCpusLoading] = useState(true);

    // --- GPUs State ---
    const [gpus, setGpus] = useState([]);
    const [gpusLoading, setGpusLoading] = useState(true);

    // Fetch Books
    useEffect(() => {
        fetch('/api/books')
            .then(res => res.json())
            .then(data => {
                setBooks(data);
                setBooksLoading(false);
            });
    }, []);

    // Fetch Magazines
    useEffect(() => {
        fetch('/api/magazines')
            .then(res => res.json())
            .then(data => {
                setMagazines(data);
                setMagazinesLoading(false);
            });
    }, []);

    // Fetch CPUs
    useEffect(() => {
        fetch('/api/cpus')
            .then(res => res.json())
            .then(data => {
                setCpus(data);
                setCpusLoading(false);
            });
    }, []);

    // Fetch GPUs
    useEffect(() => {
        fetch('/api/gpus')
            .then(res => res.json())
            .then(data => {
                setGpus(data);
                setGpusLoading(false);
            });
    }, []);

    // --- Book Handlers ---
    const handleAddBook = (newBook) => {
        setBooks([...books, newBook]);
    };

    const handleDeleteBook = (id) => {
        if (!window.confirm("Delete this book?")) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setBooks(books.filter(b => b.id !== id));
            });
    };

    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedBook => {
                setBooks(books.map(b => (b.id === id ? savedBook : b)));
            });
    };

    // --- Magazine Handlers ---
    const handleAddMagazine = (newMagazine) => {
        setMagazines([...magazines, newMagazine]);
    };

    const handleDeleteMagazine = (id) => {
        if (!window.confirm("Delete this magazine?")) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setMagazines(magazines.filter(m => m.id !== id));
            });
    };

    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedMagazine => {
                setMagazines(magazines.map(m => (m.id === id ? savedMagazine : m)));
            });
    };

    // --- CPU Handlers ---
    const handleAddCpu = (newCpu) => {
        setCpus([...cpus, newCpu]);
    };

    const handleDeleteCpu = (id) => {
        if (!window.confirm("Delete this CPU?")) return;
        fetch(`/api/cpus/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setCpus(cpus.filter(c => c.id !== id));
            });
    };

    const handleUpdateCpu = (id, updatedData) => {
        fetch(`/api/cpus/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedCpu => {
                setCpus(cpus.map(c => (c.id === id ? savedCpu : c)));
            });
    };

    // --- GPU Handlers ---
    const handleAddGpu = (newGpu) => {
        setGpus([...gpus, newGpu]);
    };

    const handleDeleteGpu = (id) => {
        if (!window.confirm("Delete this GPU?")) return;
        fetch(`/api/gpus/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setGpus(gpus.filter(g => g.id !== id));
            });
    };

    const handleUpdateGpu = (id, updatedData) => {
        fetch(`/api/gpus/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedGpu => {
                setGpus(gpus.map(g => (g.id === id ? savedGpu : g)));
            });
    };

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            {/* The Navbar stays visible on EVERY page */}
            <Navbar />

            {/* The Routes decide which component to render in this spot */}
            <Routes>
                {/* 1. The Home Page */}
                <Route path="/" element={<Home />} />

                {/* 2. Books Inventory */}
                <Route path="/inventory" element={
                    <div className="book-list">
                        <h1>Current Book Inventory</h1>
                        {booksLoading
                            ? <h2>Loading books...</h2>
                            : books.map((b) => (
                                <Book key={b.id} {...b} onDelete={handleDeleteBook} onUpdate={handleUpdateBook} />
                            ))
                        }
                    </div>
                } />

                {/* 3. Add Book */}
                <Route path="/add" element={
                    <div>
                        <h1>Add to Library</h1>
                        <BookForm onBookAdded={handleAddBook} />
                    </div>
                } />

                {/* 4. Magazines List */}
                <Route path="/magazines" element={
                    <div className="magazine-list">
                        <h1>Magazine Inventory</h1>
                        {magazinesLoading
                            ? <h2>Loading magazines...</h2>
                            : magazines.map((m) => (
                                <Magazine key={m.id} {...m} onDelete={handleDeleteMagazine} onUpdate={handleUpdateMagazine} />
                            ))
                        }
                    </div>
                } />

                {/* 5. Add Magazine */}
                <Route path="/add-magazine" element={
                    <div>
                        <h1>Add New Magazine</h1>
                        <MagazineForm onMagazineAdded={handleAddMagazine} />
                    </div>
                } />

                {/* 6. CPUs List */}
                <Route path="/cpus" element={
                    <div className="cpu-list">
                        <h1>CPU Inventory</h1>
                        {cpusLoading
                            ? <h2>Loading CPUs...</h2>
                            : cpus.map((c) => (
                                <Cpu key={c.id} {...c} onDelete={handleDeleteCpu} onUpdate={handleUpdateCpu} />
                            ))
                        }
                    </div>
                } />

                {/* 7. Add CPU */}
                <Route path="/add-cpu" element={
                    <div>
                        <h1>Add New CPU</h1>
                        <CpuForm onCpuAdded={handleAddCpu} />
                    </div>
                } />

                {/* 8. GPUs List */}
                <Route path="/gpus" element={
                    <div className="gpu-list">
                        <h1>GPU Inventory</h1>
                        {gpusLoading
                            ? <h2>Loading GPUs...</h2>
                            : gpus.map((g) => (
                                <Gpu key={g.id} {...g} onDelete={handleDeleteGpu} onUpdate={handleUpdateGpu} />
                            ))
                        }
                    </div>
                } />

                {/* 9. Add GPU */}
                <Route path="/add-gpu" element={
                    <div>
                        <h1>Add New GPU</h1>
                        <GpuForm onGpuAdded={handleAddGpu} />
                    </div>
                } />
            </Routes>
        </div>
    )
}

export default App