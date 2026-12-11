
import React, { useState, useEffect } from "react";
import "./RecentMemory.css";
import { getAllMemories } from "../../services/memoryDetailsService";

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

    const recentMemories = memories.slice(0, 4);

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
                                src={memory.imageUrl}
                                alt={memory.title}
                            />
                        )}

                        <h3>{memory.title}</h3>

                        <p>{memory.description}</p>

                        <div className="memory-feeling">
                            {memory.emotion} {memory.feeling}
                        </div>

                        <p>{memory.date}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default RecentMemory;
