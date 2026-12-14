import React, { useState, useEffect } from 'react'
import { getAllMemories, deleteMemory, toggleFavorite } from '../../services/memoryDetailsService'
import "./Thoughts.css"
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Button from '../../components/Buttons/Button'
import EditButton from '../../components/Buttons/EditButton';
import { useNavigate } from 'react-router';


function Thoughts() {
  const [thoughts, setThoughts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {

    const fetchThoughts = async () => {
        try {
            const memories = await getAllMemories();
            const filteredThoughts = memories.filter(
                (memory) => memory.memoryType === 'THOUGHT'
            );
            setThoughts(filteredThoughts);
        } catch (error) {
            console.error('Error fetching thoughts:', error);
        }
    };

    fetchThoughts();

}, []);

    const handleFavoriteToggle = async (id) => {
        try {
            const updatedMemory = await toggleFavorite(id);
    
            setThoughts((previousThoughts) =>
                previousThoughts.map((thought) =>
                    thought.id === id ? updatedMemory : thought
                )
            );
    
        } catch (error) {
            console.error("Error updating favorite:", error);
        }
    };

    const handleDelete = async (id) => {
    try {
        await deleteMemory(id);
        setThoughts((previousThoughts) =>
            previousThoughts.filter((thought) => thought.id !== id)
        );
    } catch (error) {
        console.error('Error deleting thought:', error);
    }
};
  return (
    <div className='thoughts'>
      <div className='header-box'>
            <Header />
        </div>
      <h3>Feel how you felt then-</h3>

    <div className='thoughts-grid'>
      {thoughts.length === 0 ?(
          <p>No thoughts have been added yet.</p>
        ):(
      thoughts.map((thought) =>(
        <div className='thoughts-card' key={thought.id}>
          <h3>{thought.title}</h3>
          <p>{thought.date}</p>
          <p>{thought.description}</p>
         <p className='thoughts-feeling'>
          {thought.emotion} {thought.feeling}</p>``
         <button
    type="button"
    onClick={() => navigate(`/edit-memory/${thought.id}`)}>
    Edit</button>
          <Button onClick={()=>
            handleDelete(thought.id)}>
              Delete
          </Button>
           <button
    onClick={() => handleFavoriteToggle(thought.id)}
    className="favorite-button"
>
    {thought.favorite ? "❤️" : "♡"}
</button>
          </div>
      ))
    )}
    </div>
     <div className='footer-box'>
            <Footer />
        </div>
    </div>
  )
}

export default Thoughts