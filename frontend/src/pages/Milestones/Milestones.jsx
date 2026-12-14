import React, {useState, useEffect} from 'react'
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import "./Milestones.css"
import Button from '../../components/Buttons/Button';
import { getAllMemories, deleteMemory, toggleFavorite } from '../../services/memoryDetailsService'

function Milestones() {
  const [milestones, setMilestones] = useState([]);
useEffect(() => {

    const fetchMilestones = async () => {
        try {
            const memories = await getAllMemories();

            const filteredMilestones = memories.filter(
                (memory) => memory.memoryType === 'MILESTONE'
            );

            setMilestones(filteredMilestones);

        } catch (error) {
            console.error('Error fetching milestones:', error);
        }
    };

    fetchMilestones();

}, []);

 const handleFavoriteToggle = async (id) => {
    try {
        const updatedMemory = await toggleFavorite(id);

        setMilestones((previousMilestones) =>
            previousMilestones.map((milestone) =>
                milestone.id === id ? updatedMemory : milestone
            )
        );

    } catch (error) {
        console.error("Error updating favorite:", error);
    }
};
  

  const handleDelete = async (id) => {
    try {
        await deleteMemory(id);

        setMilestones((previousMilestones) =>
            previousMilestones.filter((milestone) => milestone.id !== id)
        );

    } catch (error) {
        console.error('Error deleting milestone:', error);
    }
};
  return (
    <div className='milestones'>
      <div className='header-box'>
            <Header />
        </div>
      <h3>Look how you have grown:</h3>
      <div className='milestones-grid'>
        {milestones.length === 0 ?(
          <p>No milestone have been added yet.</p>
        ):(
        milestones.map((milestone)=> (
          <div className='milestone-card' key={milestone.id}>
          <h2>{milestone.title}</h2>
          <p>{milestone.date}</p>
          <button className='feeling-button'>
            {milestone.emoji}{milestone.feeling}
          </button>
          <Button onClick={()=>
            handleDelete(milestone.id)}>
              Delete
          </Button>
           <button
    onClick={() => handleFavoriteToggle(milestone.id)}
    className="favorite-button"
>
    {milestone.favorite ? "❤️" : "♡"}
</button>
          </div>
        ))
      )}
      </div>
       <div className='footer-box'>
            <Footer />
        </div>
    </div>
  );
}

export default Milestones