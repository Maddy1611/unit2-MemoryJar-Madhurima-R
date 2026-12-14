import React, { useEffect, useState } from 'react'
import './Pictures.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Button from '../../components/Buttons/Button'
import { deleteMemory, getAllMemories, toggleFavorite } from '../../services/memoryDetailsService'
import EditButton from '../../components/Buttons/EditButton';
import { useNavigate } from 'react-router';

function Pictures() {

  const [pictures,setPictures] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchPictures = async () => {
      try {
        const data = await getAllMemories ();
        const pictureMemories = data.filter(
          (memory) => memory.memoryType === 'PICTURE'
        )
        setPictures(pictureMemories);
      } catch (error) {
        console.error('Error Fetching Pictures', error);
      }
    };
    fetchPictures();
  },[]);
  
  const handleFavoriteToggle = async (id) => {
    try {
        const updatedMemory = await toggleFavorite(id);

        setPictures((previousPictures) =>
            previousPictures.map((picture) =>
                picture.id === id ? updatedMemory : picture
            )
        );

    } catch (error) {
        console.error("Error updating favorite:", error);
    }
};
  
  const handleDelete = async (id) =>{
    try {
      await deleteMemory(id);
        setPictures((previousPictures) => 
          previousPictures.filter((picture)=> picture.id !== id));
    } catch (error) {
      console.error('Error Deleting Picture', error);
      }
  };

  return (
    
    <div className='pictures'>
       <div className='header-box'>
            <Header />
        </div>
      <h3>See what you saw then:</h3>

    <div className='pictures-grid'>
      {pictures.length === 0 ?(
          <p>No pictures have been added yet.</p>
        ):(
      pictures.map((picture)=>(
        <div className='picture-card' key={picture.id}>

       <img
    src={`http://localhost:8080${picture.imageUrl}`}
    alt={picture.title}
/>
        <div className='picture-details'>
          <h3>{picture.title}</h3>
          <p>{picture.date}</p>
          <p>{picture.description}</p>
          <p className='pictures.feeling'>
          {picture.emoji}{picture.feeling}
          </p>
          <EditButton onClick={() => navigate(`/edit-memory/${picture.id}`)} />
          <Button onClick={()=>
            handleDelete(picture.id)}>
              Delete
            </Button>
            <button
    onClick={() => handleFavoriteToggle(picture.id)}
    className="favorite-button"
>
    {picture.favorite ? "❤️" : "♡"}
</button>
          </div> 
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

export default Pictures