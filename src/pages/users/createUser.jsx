import { useState } from 'react';
import axios from 'axios';
import NavBar from '../../components/navbar'; // Adjust the import path if necessary
import SideBar from '../../components/sideBar'; // Adjust the import path if necessary
import Swal from 'sweetalert2'; 
import { useParams, useNavigate } from 'react-router-dom';
const Loader = () => (
  <div className="flex justify-center items-center h-full">
    <div className="border-t-4 border-blue-500 border-solid rounded-full w-16 h-16 border-t-transparent animate-spin"></div>
  </div>
);

const CreateUser = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    contact: '',
    avatar: null,
  });
  const navigate = useNavigate();
  const token = localStorage.getItem('token')
  const [errors, setErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      setPreviewImage(URL.createObjectURL(files[0]));
      setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
    } else {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const validate = () => {
    const errors = {};
  
    // Check for required fields
    if (!formData.username) errors.username = 'Username is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.password) errors.password = 'Password is required';
  
    // Check password confirmation
    if (formData.password && formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
  
    // Check password length
    if (formData.password && formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long';
    }
  
    // Check confirm password length
    if (formData.confirmPassword && formData.confirmPassword.length < 8) {
      errors.confirmPassword = 'Confirm Password must be at least 8 characters long';
    }
  
    return errors;
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length === 0) {
      const data = new FormData();
      data.append('username', formData.username);
      data.append('email', formData.email);
      data.append('password', formData.password);
      data.append('type', 'user');
      data.append('confirmPassword', formData.confirmPassword);
      if (formData.avatar) data.append('file', formData.avatar);
  
      setIsSubmitting(true);
      setLoading(true);
  
      try {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/user`, data, {
          headers: {
            Authorization:token,
            'Content-Type': 'multipart/form-data',
          },
    
        });
  
        if (response.status === 200) {
          Swal.fire({
            title: 'Success!',
            text: 'User created successfully!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/users');
          });
          setFormData({
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
            contact: '',
            avatar: null,
          }); // Reset form
        } else {
          // Handle error if response status is not 200
          Swal.fire({
            title: 'Error!',
            text: response.data.message || 'Failed to create user',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      } catch (error) {
        console.error('Error:', error);
        
        // Check if error response exists and handle it
        const errorMessage = error.response?.data?.error || 'An error occurred while creating the user';
  
        Swal.fire({
          title: 'Error!',
          text: errorMessage,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      } finally {
        setIsSubmitting(false);
        setLoading(false);
      }
    }
  };
  

  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar />
      <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-x-auto">
        <div className="bg-white border border-gray-300 rounded-lg shadow-sm max-w-10xl mx-auto p-6 mt-6 relative">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Create User</h1>
          {loading && (
              <Loader />
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-5">
              <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder='Enter user name'
                value={formData.username}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
                required
              />
              {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder='Enter user email'
                value={formData.email}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
                required
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div className="mb-5">
  <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Password</label>
  <input
    type="password"
    id="password"
    name="password"
    placeholder='Enter user password'
    value={formData.password}
    onChange={handleChange}
    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
    required
    minLength={8}  // Ensure password is at least 8 characters long
  />
  {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
</div>

<div className="mb-5">
  <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Confirm Password</label>
  <input
    type="password"
    placeholder='Confirm user password'
    id="confirmPassword"
    name="confirmPassword"
    value={formData.confirmPassword}
    onChange={handleChange}
    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
    required
    minLength={8}  // Ensure confirm password is at least 8 characters long
  />
  {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
</div>
            <div className="mb-4">
            <label htmlFor="avatar" className="block text-gray-700">Avatar</label>
            {/* Hidden file input */}
            <input
              type="file"
              id="avatar"
              name="avatar"
              onChange={handleChange}
              className="hidden"
            />
            {/* Button to trigger file input */}
            <button
              type="button"
              onClick={() => document.getElementById('avatar').click()}
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5 w-full"
            >
              Choose File
            </button>
            {previewImage && (
            <div className="mt-4">
              <img
                src={previewImage}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-full"
              />
            </div>
          )}
          </div>


            <button
              type="submit"
              disabled={isSubmitting}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 dark-disable:bg-blue-600 dark-disable:hover:bg-blue-700 dark-disable:focus:ring-blue-800 inline-flex items-center"
            >
              {isSubmitting && (
                <>
                  <svg
                    aria-hidden="true"
                    role="status"
                    className="inline w-4 h-4 me-3 text-white animate-spin"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="#E5E7EB"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentColor"
                    />
                  </svg>
                  Loading...
                </>
              )}
              {!isSubmitting && 'Create User'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CreateUser;
