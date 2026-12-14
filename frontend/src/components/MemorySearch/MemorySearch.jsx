import React, {useEffect, useState} from 'react';
import {Link} from 'react-router';
import { getAllMemories } from '../../services/memoryDetailsService';


function MemorySearch() {

    const [memories, setMemories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMemories = async () => {
            try {
                const data = await getAllMemories();
                setMemories(data);
            } catch (error) {
                setError('Unable to load memories.');
            } finally {
                setLoading(false);
            }
        };

        fetchMemories();
    }, []);

    const filteredMemories = memories.filter((memory) => {
        const search = searchTerm.trim().toLowerCase();

        return (
            memory.title?.toLowerCase().includes(search) ||
            memory.description?.toLowerCase().includes(search) ||
            memory.feeling?.toLowerCase().includes(search) ||
            memory.emotion?.toLowerCase().includes(search)
        );
    });

    return (
        <div className="memory-search-container">

            <h2>Find Your Memories 🔍</h2>

            <input
                type="text"
                className="memory-search-input"
                placeholder="Search by title, feeling, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm.trim() !== '' && (
                <div className="search-results">

                    {loading && <p>Loading memories...</p>}

                    {error && <p>{error}</p>}

                    {!loading && !error && filteredMemories.length === 0 && (
                        <p>No memories found. Try another keyword 💕</p>
                    )}

                    {!loading && filteredMemories.map((memory) => (
                        <Link
                            to={`/memory-details/${memory.id}`}
                            className="search-result-card"
                            key={memory.id}
                        >
                            <h3>{memory.title}</h3>
                            <p>{memory.description}</p>
                            <span>{memory.feeling} {memory.emotion}</span>
                        </Link>
                    ))}

                </div>
            )}

        </div>
    );
}

export default MemorySearch;