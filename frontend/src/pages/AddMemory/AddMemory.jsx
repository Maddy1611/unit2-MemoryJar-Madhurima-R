
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { addMemory, addMemoryWithImage, getMemoryById, updateMemory } from "../../services/memoryDetailsService.js";
import FeelingsButton from '../../components/Buttons/FeelingsButton';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './AddMemory.css';

function AddMemory() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEditing = Boolean(id);
    const [memoryType, setMemoryType] = useState('PICTURE');
    const [feeling, setFeeling] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [errors, setErrors] = useState({});
    const [data, setData] = useState({
        title: '',
        date: '',
        description: '',
        imageUrl: '',
        image: null
    });

    const [imagePreview, setImagePreview] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setData((prevData) => ({
            ...prevData,
            [name]: value
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: ''
        }));
    };

    const handleImageChange = (event) => {
        const file = event.target.files[0];

        if (file) {
            setData((prevData) => ({
                ...prevData,
                image: file
            }));

            setErrors((prevErrors) => ({
                ...prevErrors,
                image: ''
            }));
        }
    };

    const handleFeelingChange = (selectedFeeling) => {
        setFeeling(selectedFeeling);

        setErrors((prevErrors) => ({
            ...prevErrors,
            feeling: ''
        }));
    };

    useEffect(() => {
        if (id) {
            const fetchMemory = async () => {
                try {
                    const memory = await getMemoryById(id);

                    setMemoryType(memory.memoryType);
                    setFeeling(memory.feeling);

                    setData({
                        title: memory.title,
                        date: memory.date,
                        description: memory.description,
                        imageUrl: memory.imageUrl || '',
                        image: null
                    });

                } catch (error) {
                    console.error('Error fetching memory:', error);
                }
            };

            fetchMemory();
        }
    }, [id]);

    useEffect(() => {
        if (!data.image) {
            setImagePreview('');
            return;
        }

        const imageUrl = URL.createObjectURL(data.image);
        setImagePreview(imageUrl);
        return () => URL.revokeObjectURL(imageUrl);
    }, [data.image]);

    const validateForm = () => {
        const newErrors = {};

        if (!data.title.trim()) {
            newErrors.title = "Please enter a memory title.";
        }

        if (!data.date) {
            newErrors.date = "Please select a date.";
        }

        if (!data.description.trim()) {
            newErrors.description = "Please enter a description.";
        }

        if (memoryType === 'PICTURE' && !isEditing && !data.image) {
            newErrors.image = "Please upload a picture.";
        }

        if (!feeling) {
            newErrors.feeling = "Please select how you are feeling.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage('');
        setMessageType('');
        setErrors({});

        if (!validateForm()) {
            return;
        }

        const emotions = {
            Happy: '😊',
            Sad: '😢',
            Excited: '🤩',
            Proud: '💪'
        };

        const updatedMemory = {
            title: data.title,
            date: data.date,
            description: data.description,
            imageUrl: data.imageUrl,
            feeling: feeling,
            emotion: emotions[feeling],
            memoryType: memoryType
        };

        try {
            if (isEditing) {
                await updateMemory(id, updatedMemory, data.image);
                navigate('/pictures');

            } else {
                if (memoryType === 'PICTURE') {
                    await addMemoryWithImage(updatedMemory, data.image);
                } else {
                    await addMemory(updatedMemory);
                }

                setMessage('Memory saved successfully! 💕');
                setMessageType('success');

                setData({
                    title: '',
                    date: '',
                    description: '',
                    imageUrl: '',
                    image: null
                });

                setFeeling('');
            }

        } catch (error) {
            console.error('Error saving memory:', error);

            setMessage('Unable to save memory. Please try again.');
            setMessageType('error');
        }
    };

    return (
        <div className="add-memory-page">
            <div className="header-box">
                <Header />
            </div>

            <div className="add-memory-main">
                <h2><em>
                    {isEditing
                        ? 'Edit your memory 💕'
                        : 'Preserve a memory that matters 💕'}
                </em></h2>


                {message && (
                    <p className={`form-message ${messageType}`}>
                        {message}
                    </p>
                )}
                <form className="add-memory-form" onSubmit={handleSubmit} noValidate>

                    <label htmlFor="memoryType">
                        What type of memory would you like to add?
                    </label>

                    <select
                        id="memoryType"
                        value={memoryType}
                        onChange={(event) => {
                            setMemoryType(event.target.value);
                            setData({
                                title: '',
                                date: '',
                                description: '',
                                imageUrl: '',
                                image: null
                            });

                            setFeeling('');
                            setErrors({});
                        }}
                    >
                        <option value="PICTURE">📸 Picture</option>
                        <option value="THOUGHT">💭 Thought</option>
                        <option value="MILESTONE">🌱 Milestone</option>
                    </select> <br /> <br />

                    <label htmlFor="title">Title:</label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        value={data.title}
                        onChange={handleChange}
                        aria-invalid={!!errors.title}
                        aria-describedby="title-error"
                    />

                    {errors.title && (
                        <p id="title-error" className="error-message" role="alert">
                            {errors.title}
                        </p>
                    )}<br /> <br />

                    <label htmlFor="date">Date:</label>
                    <input
                        id="date"
                        name="date"
                        type="date"
                        value={data.date}
                        onChange={handleChange}
                        aria-invalid={!!errors.date}
                        aria-describedby="date-error"
                    />

                    {errors.date && (
                        <p id="date-error" className="error-message" role="alert">
                            {errors.date}
                        </p>
                    )}
                    <br /><br />

                    {memoryType === 'PICTURE' && (
                        <>
                            <label htmlFor="image">Add a picture:</label>

                            <input
                                id="image"
                                name="image"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                required={!isEditing}
                            />

                            {errors.image && (
                                <p className="error-message" role="alert">
                                    {errors.image}
                                </p>
                            )}

                            {(imagePreview || data.imageUrl) && (
                                <div className="image-preview">
                                    <p>{imagePreview ? 'New picture preview:' : 'Current picture:'}</p>

                                    <img
                                        src={
                                            imagePreview ||
                                            `http://localhost:8080${data.imageUrl}`
                                        }
                                        alt="Memory preview"
                                        width="200"
                                    />
                                </div>
                            )}
                        </>
                    )}
                    <br /><br />

                    <label htmlFor="description">
                        {memoryType === 'PICTURE'
                            ? 'Description: '
                            : memoryType === 'THOUGHT'
                                ? 'Write your thoughts:'
                                : 'Describe your milestone:'}
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        value={data.description}
                        onChange={handleChange}
                        placeholder={
                            memoryType === 'THOUGHT'
                                ? 'Write your thoughts here...'
                                : 'Tell us about this special memory...'
                        }
                        required
                    /> <br />

                    <h3>How are you feeling?</h3>

                    <div className="feelings-button">
                        <FeelingsButton
                            feeling="Happy"
                            emoji="😊"
                            selectedFeeling={feeling}
                            setSelectedFeeling={handleFeelingChange}
                        />

                        <FeelingsButton
                            feeling="Sad"
                            emoji="😢"
                            selectedFeeling={feeling}
                            setSelectedFeeling={handleFeelingChange}
                        />

                        <FeelingsButton
                            feeling="Excited"
                            emoji="🤩"
                            selectedFeeling={feeling}
                            setSelectedFeeling={handleFeelingChange}
                        />

                        <FeelingsButton
                            feeling="Proud"
                            emoji="💪"
                            selectedFeeling={feeling}
                            setSelectedFeeling={handleFeelingChange}
                        />

                        {errors.feeling && (
                            <p className="error-message" role="alert">
                                {errors.feeling}
                            </p>
                        )}
                    </div><br />

                    <button type="submit">
                        {isEditing ? 'Update Memory 💗' : 'Save Memory 💗'}
                    </button>

                </form>
            </div>

            <div className="footer-box">
                <Footer />
            </div>
        </div>
    );
}
export default AddMemory;
