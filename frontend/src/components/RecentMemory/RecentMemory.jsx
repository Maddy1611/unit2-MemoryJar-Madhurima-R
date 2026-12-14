
import React, { useState, useEffect } from "react";
import "./RecentMemory.css";
import { getAllMemories, toggleFavorite } from "../../services/memoryDetailsService";

function RecentMemory() {
    const [memories, setMemories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMemories = async () => {
            try {
                const data = await getAllMemories();
                setMemories(data);
            } catch (error) {
                setError("Unable to load memories.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchMemories();
    }, []);

    const handleFavoriteToggle = async (id) => {
    try {
        const updatedMemory = await toggleFavorite(id);

        setMemories((previousMemories) =>
            previousMemories.map((memory) =>
                memory.id === id ? updatedMemory : memory
            )
        );

    } catch (error) {
        console.error("Error updating favorite:", error);
    }
};

    const recentMemories = [...memories]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

    if (loading) {
        return <p>Loading memories...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (memories.length === 0) {
        return <p>No memories added yet. Start filling your Memory Jar! 💕</p>;
    }

    const memoryClasses = [
        "first-memory",
        "second-memory",
        "third-memory",
        "fourth-memory"
    ];

    return (
        <div className="memory-cards">
            {recentMemories.map((memory, index) => (
                <div className={memoryClasses[index]} key={memory.id}>
                    <div className="memory-card">
                        {memory.imageUrl && (
                            <img
                                src={`http://localhost:8080${memory.imageUrl}`}
                                alt={memory.title}
                            />
                        )}

                        <h3>{memory.title}</h3>

                        <p>{memory.description}</p>

                        <div className="memory-feeling">
                            {memory.emotion} {memory.feeling}
                        </div>

                        <p>{memory.date}</p>

                          <button
    onClick={() => handleFavoriteToggle(memory.id)}
    className="favorite-button"
>
    {memory.favorite ? "❤️" : "♡"}
</button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default RecentMemory;
