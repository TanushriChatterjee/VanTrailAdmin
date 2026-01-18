import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Import SweetAlert2
import { useUser } from '../context/userContex'; // Adjust the path as needed
import logo from '../assets/logo.png'

const Login = () => {
  const navigate = useNavigate();
  const { user, updateUser, setUser } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false); 

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleRememberMeChange = (event) => {
    setRememberMe(event.target.checked);
  };
  const loginRequest = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }), // Use email instead of username
      });

      if (!response.ok) {
        throw new Error('Login failed. Please check your credentials.');
      }

      const data = await response.json();
      if (data.data.existingUser.type === 'user') {
        Swal.fire({
          title: 'Access Denied!',
          text: 'You are not allowed to log in with this account.',
          icon: 'warning',
          confirmButtonText: 'OK',
        });
        return; 
      }
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('uid', data.data.existingUser.uid);
      console.log(data.data.existingUser) 
      setUser({
        username:data.data.existingUser.userName,
        email:data.data.existingUser.email,
        avatarUri:data.data.existingUser.avatarUri
      })
      Swal.fire({
        title: 'Success!',
        text: 'You have successfully logged in.',
        icon: 'success',
        confirmButtonText: 'OK'
      }).then(() => {
        navigate('/dashboard');
      });

    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'Try Again'
      });
    } finally {
      setIsLoading(false); // Stop loading indicator
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    loginRequest(); // Call the login request function
  };

  return (
<div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
  <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg border border-gray-200">
    <div className="flex items-center col justify-center mb-6">
      <img 
        className="w-16 h-16 sm:w-17 sm:h-17 object-contain" 
        src={logo} 
        alt="Logo" 
      />
    </div>

    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="relative">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="block w-full px-4 py-3 mt-1 text-gray-700 border border-gray-300 rounded-lg shadow-sm focus:border-[#227851] focus:ring-[#227851] focus:ring-1"
          placeholder="Enter your email"
          required
        />
      </div>
      <div className="relative">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <div className="relative">
          <input
            type={passwordVisible ? "text" : "password"}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full px-4 py-3 mt-1 text-gray-700 border border-gray-300 rounded-lg shadow-sm focus:border-[#227851] focus:ring-[#227851] focus:ring-1"
            placeholder="Enter your password"
            required
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-sm font-medium text-gray-600 hover:text-gray-800"
          >
            {passwordVisible ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center text-sm">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={handleRememberMeChange}
            className="text-[#227851] border-gray-300 rounded focus:ring-[#227851]"
          />
          <span className="ml-2 text-gray-700">Remember me</span>
        </label>
      </div>
      <button
        type="submit"
        className="w-full px-4 py-3 text-white bg-[#227851] rounded-lg hover:bg-[#1e6d46] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#227851]"
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <svg
              className="w-5 h-5 mr-2 text-white animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291l-3.719 2.15a9.958 9.958 0 004.197 4.197l2.15-3.719A8 8 0 016 17.291z"
              ></path>
            </svg>
            <span className="sr-only">Loading...</span>
          </div>
        ) : (
          "Login"
        )}
      </button>
    </form>
  </div>
</div>

  );
};

export default Login;
