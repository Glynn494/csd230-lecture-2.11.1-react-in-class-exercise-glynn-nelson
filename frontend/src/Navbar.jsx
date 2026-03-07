// frontend/src/Navbar.jsx
import { Link } from 'react-router';

function Navbar() {
    return (
        <nav style={{
            padding: '1rem',
            backgroundColor: '#222',
            color: 'white',
            marginBottom: '20px',
            display: 'flex',
            gap: '20px',
            borderRadius: '8px',
            flexWrap: 'wrap',
        }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
            <Link to="/inventory" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📚 View Books</Link>
            <Link to="/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Book</Link>
            <Link to="/magazines" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🗞️ View Magazines</Link>
            <Link to="/add-magazine" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Magazine</Link>
            <Link to="/cpus" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🖥️ View CPUs</Link>
            <Link to="/add-cpu" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add CPU</Link>
            <Link to="/gpus" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🎮 View GPUs</Link>
            <Link to="/add-gpu" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add GPU</Link>
        </nav>
    );
}

export default Navbar;