import { useState, useEffect} from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router'
import './App.css'
import Homepage from './pages/Homepage/Homepage'
import AddMemory from './pages/AddMemory/AddMemory'
import picturesData from './mock-data/mockPictures'
import AddPictures from './pages/AddPictures/AddPictures'
import thoughtsData from './mock-data/mockThoughts'
import AddThoughts from './pages/AddThoughts/AddThoughts'
import milestonesData from './mock-data/mockMilestone'
import AddMilestones from './pages/AddMilestones/AddMilestones'
import Pictures from './pages/Pictures/Pictures'
import Thoughts from './pages/Thoughts/Thoughts'
import Milestones from './pages/Milestones/Milestones'
import AboutUs from './pages/AboutUs/AboutUs'
import ContactUs from './pages/ContactUs/ContactUs'
import Favorites from './pages/Favorites/Favorites';
import MemoryDetails from './pages/MemoryDetails/MemoryDetails';
import Register from './pages/Auth/Register'
import Login from './pages/Auth/Login'

function App() {
  const navigate = useNavigate();
  const[pictures, setPictures] = useState(picturesData);
  const[thoughts, setThoughts] = useState(thoughtsData);
  const[milestones, setMilestones] = useState(milestonesData);
  const [user, setUser] = useState(null);
const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  fetch("http://localhost:8080/api/auth/me", {
    credentials: "include"
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Not logged in");
      }
      return response.json();
    })
    .then((data) => {
      setUser(data);
    })
    .catch(() => {
      setUser(null);
    })
    .finally(() => {
      setAuthLoading(false);
    });
}, []);

const handleLogout = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/auth/logout", {
      method: "POST",
      credentials: "include"
    });

    if (!response.ok) {
      throw new Error("Logout failed");
    }

    // Clear authentication
    setUser(null);

    // Clear existing frontend memory data
    setPictures([]);
    setThoughts([]);
    setMilestones([]);

    // Redirect to login
    navigate("/login", { replace: true });

  } catch (error) {
    console.error("Logout failed:", error);
  }
};

  const addPicture = (newPicture) => {
    setPictures((prevPictures)=>[
      ...prevPictures,
      newPicture
    ]);
  };
  const addThought = (newThought)=>{
    setThoughts((prevThoughts)=>[
    ...prevThoughts,
    newThought
  ]);
  };
  const addMilestones = (newMilestone)=>{
    setMilestones((prevMilestones)=>[
      ...prevMilestones,
      newMilestone
    ]);
  };


  return (
    <Routes>
    <Route path="/register" element={<Register />} />
    <Route path="/login" element={<Login onLogin={setUser} />} />
    <Route path="/" element={ <Homepage isAuthenticated={!!user} onLogout={handleLogout}/>}/>
    <Route path="add-memory" element={<AddMemory/>}/>
    <Route path="add-pictures" element={<AddPictures addPicture={addPicture}/>}/>
    <Route path="add-thoughts" element={<AddThoughts addThought={addThought}/>}/>
    <Route path="add-milestones" element={<AddMilestones addMilestone={addMilestones}/>}/>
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
