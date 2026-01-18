import React, { useState } from 'react';
import Swal from 'sweetalert2';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/contact-us`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setLoading(false);
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Message Sent Successfully!',
        });
      } else {
        setLoading(false);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to send message',
        });
      }
    } catch (error) {
      setLoading(false);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to send message',
      });
    }
  };

  return (
    <div>
      <div className="relative w-full h-16 bg-black bg-cover bg-center">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative text-center text-white z-10">
          <h1 className="text-4xl font-bold pt-3">Contact Us</h1>
        </div>
      </div>

      <div className="container mx-auto mt-16 p-8 flex flex-col justify-between items-center">
        <div className="w-full">
          <h2 className="text-xl text-emerald-700 font-semibold uppercase">Contact Us</h2>
          <h3 className="text-4xl font-bold mb-8">Contact For Any Queries</h3>
        </div>

        <div className="w-full bg-gray-100 p-8 rounded-lg shadow-lg">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md"
                placeholder="Your Name"
              />
            </div>

            <div className="mb-4">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md"
                placeholder="Your Email"
              />
            </div>

            <div className="mb-4">
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md"
                placeholder="Subject"
              />
            </div>

            <div className="mb-4">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-md"
                placeholder="Message"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-700 text-white p-3 rounded-md hover:bg-green-800 transition-colors flex items-center justify-center"
            >
              {loading ? (
                <div className="loader border-t-4 border-white border-solid rounded-full w-6 h-6 animate-spin"></div> // Loader
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>
      <footer className="bg-black py-4 text-center text-white mt-16">
        <p>© All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default ContactUs;
