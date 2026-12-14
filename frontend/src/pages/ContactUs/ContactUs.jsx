
import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import './ContactUs.css';

function ContactUs() {

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

const [submitted, setSubmitted] = useState(false);
const handleSubmit = (event) => {
  event.preventDefault();
  setSubmitted(true);
};


    // Form submission logic can be added here.


  return (
    <div>
      <div className='header-box'>
        <Header />
      </div>

      <h3>Contact Us:</h3>

      <form className='contact-us' onSubmit={handleSubmit}>

        <label htmlFor="firstName">First Name:</label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          value={data.firstName}
          onChange={handleChange}
          placeholder="First Name"
          required
        />

        <br />

        <label htmlFor="lastName">Last Name:</label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          value={data.lastName}
          onChange={handleChange}
          placeholder="Last Name"
          required
        />

        <br />

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        <br />

        <label htmlFor="message">Feedback:</label>
        <textarea
          id="message"
          name="message"
          value={data.message}
          onChange={handleChange}
          placeholder="Feedback"
          minLength={50}
          maxLength={200}
          required
        />

        <br />

        <button type="submit">Submit</button>

      </form>

      {submitted && <p>Thank you for contacting Memory Jar!</p>}

      <br /><br />

      <div className='footer-box'>
        <Footer />
      </div>
    </div>
  );
}

export default ContactUs;
