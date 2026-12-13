
import React, { useState, useEffect } from 'react';
import { getAllMemories, toggleFavorite } from '../../services/memoryDetailsService';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './Favorites.css';

function Favorites() {

    const [favorites, setFavorites] = useState([]);

    // Fetch all memories and display only favorites
    useEffect(() => {

        const fetchFavorites = async () => {
            try {
                const memories = await getAllMemories();

                const favoriteMemories = memories.filter(
                    (memory) => memory.idFavorite === true
                );

                setFavorites(favoriteMemories);

            } catch (error) {
                console.error("Error fetching favorites:", error);
            }
        };

        fetchFavorites();

    }, []);

    // Remove a memory from favorites
    const handleFavoriteToggle = async (id) => {
        try {
            await toggleFavorite(id);

            setFavorites((previousFavorites) =>
                previousFavorites.filter(
                    (memory) => memory.id !== id
                )
            );

        } catch (error) {
            console.error("Error updating favorite:", error);
        }
    };

    return (
        <>
            <Header />

            <div className="favorites-page">

                <h1>My Favorite Memories ❤️</h1>

                {favorites.length === 0 ? (

                    <p>You haven't added any favorite memories yet.</p>

                ) : (

                    <div className="memory-container">

                        {favorites.map((memory) => (

                            <div className="memory-card" key={memory.id}>

                                <h3>{memory.title}</h3>

                                {memory.imageUrl && (
                                    <img
                                        src={`http://localhost:8080${memory.imageUrl}`}
                                        alt={memory.title}
                                    />
                                )}

                                <p>{memory.description}</p>

                                <p>{memory.date}</p>

                                <button
                                    onClick={(handleClick) => handleFavoriteToggle(memory.id)}
                                    className="favorite-button"
                                >
                                    ❤️
                                </button>

                            </div>

                        ))
                    }
                    </div>

                )
            }
            </div>

            <Footer />
        </>
    
        )};

export default Favorites