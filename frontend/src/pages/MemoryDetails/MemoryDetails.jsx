import React, {useEffect, useState} from 'react';
import {useParams, useNavigate} from 'react-router';
import { getAllMemories, deleteMemory} from '../../services/memoryDetailsService';
import './MemoryDetails.css';

function MemoryDetails () {
const {id} = useParams();
const navigate = useNavigate();

const [memory, setMemory] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect (() => {
    const fetchMemory = async () => {
        try {
            const data = await getAllMemories();
            const selectedMemory = data.find(
            (item) => item.id === Number(id)
            );
             if (selectedMemory) {
                    setMemory(selectedMemory);
                } else {
                    setError('Memory not found.');}
        } catch (error) {
              setError('Cannot load memory.');
              console.error(error);
        } finally {
              setLoading(false);
        }
    }
         fetchMemory();
    }, [id]);
 const handleDelete = async () => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this memory?'
        );

        if (!confirmDelete) return;

        try {
            await deleteMemory(memory.id);
            navigate('/');
        } catch (error) {
            console.error('Error deleting memory:', error);
            setError('Unable to delete memory.');
        }
    };

    if (loading) {
        return <p>Loading memory...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!memory) {
        return <p>Memory not found.</p>;
    }

    return (
        <div className="memory-details-container">

            <button
                className="back-button"
                onClick={() => navigate(-1)}
            >
                ← Go Back
            </button>

            <div className="memory-details-card">

                {memory.imageUrl && (
                    <img
                        className="memory-details-image"
                        src={`http://localhost:8080${memory.imageUrl}`}
                        alt={memory.title}
                    />
                )}

                <div className="memory-details-content">

                    <h1>{memory.title}</h1>

                    <p className="memory-details-date">
                        {memory.date}
                    </p>

                    <p className="memory-details-description">
                        {memory.description}
                    </p>

                    <div className="memory-details-feeling">
                        {memory.emotion} {memory.feeling}
                    </div>

                    <div className="memory-details-actions">

                        <button
                            className="edit-memory-button"
                            onClick={() => navigate(`/edit-memory/${memory.id}`)}
                        >
                            Edit Memory
                        </button>

                        <button
                            className="delete-memory-button"
                            onClick={handleDelete}
                        >
                            Delete Memory
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default MemoryDetails;
