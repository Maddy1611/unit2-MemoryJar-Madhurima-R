import { useState } from 'react'
import { Routes, Route } from 'react-router'
import './App.css'
import Homepage from './pages/Homepage/Homepage'
import AddMemory from './pages/AddMemory/AddMemory'
import picturesData from './mock-data/mockPictures'
import thoughtsData from './mock-data/mockThoughts'
import milestonesData from './mock-data/mockMilestone'
import Pictures from './pages/Pictures/Pictures'
import Thoughts from './pages/Thoughts/Thoughts'
import Milestones from './pages/Milestones/Milestones'
import AboutUs from './pages/AboutUs/AboutUs'
import ContactUs from './pages/ContactUs/ContactUs'
import Favorites from './pages/Favorites/Favorites';
import MemoryDetails from './pages/MemoryDetails/MemoryDetails';

function App() {
  const[pictures, setPictures] = useState(picturesData);
  const[thoughts, setThoughts] = useState(thoughtsData);
  const[milestones, setMilestones] = useState(milestonesData);
  
  return (
    <Routes>
    <Route path="/" element={<Homepage/>}/>
    <Route path="add-memory" element={<AddMemory/>}/>
    <Route path="/pictures" element={<Pictures pictures={pictures} setPictures={setPictures}/>}/>
    <Route path="/thoughts" element={<Thoughts thoughts={thoughts} setThoughts={setThoughts}/>}/>
    <Route path="/milestones" element={<Milestones milestones={milestones} setMilestones={setMilestones}/>}/>
    <Route path="/aboutus" element={<AboutUs />}/>
    <Route path="/contactus" element={<ContactUs />}/>
    <Route path="/favorites" element={<Favorites />} />
    <Route path="/memory-details/:id" element={<MemoryDetails />}/>
    <Route path="/edit-memory/:id" element={<AddMemory />} />
    </Routes>
  )
}

export default App
