import React, { useEffect, useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'
import axios from 'axios';
import { useUser } from '../context/userContex';
import Swal from 'sweetalert2';

const NavBar = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, updateUser, setUser } = useUser();
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };
  const uid = localStorage.getItem('uid')
  const token = localStorage.getItem('token')
  useEffect(() => {
    const fetchAdminDetails = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/user?uid=${uid}`,{
          headers:{
            Authorization:token
          }
        });
        console.log(result.status);
        if (result.status === 200) {
          const existingUser = result.data.data;
          console.log(existingUser.contact);
          setUser({
            username: existingUser.userName,
            email: existingUser.email,
            avatarUri: existingUser.avatarUri,
            contact: existingUser.contact,
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: result.data.error || 'Failed to fetch user details. Please try again.',
          });
        }
      } catch (error) {
        console.log(error.toString());
        const errorMessage = error.response?.data?.error || error.message;
        console.log(errorMessage)
        // Redirect if the error is related to user not existing or token expiration
        if (
          errorMessage.includes('User not exist') || 
          errorMessage.toLowerCase().includes('token expired')
        ) {
          Swal.fire({
            icon: 'error',
            title: 'Session Expired',
            text: 'Your session has expired or the user does not exist. Please log in again.',
          }).then(() => {
            localStorage.removeItem('token');
            navigate('/login');
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: errorMessage || 'An error occurred while fetching user details. Please try again.',
          });
        }
      }
    };

    fetchAdminDetails();
  }, [setUser]);
  

  return (
    <div className="fixed top-0 left-0 w-full bg-[#99c7b2] text-white shadow-md z-50">
      <div className=" mx-auto flex items-center justify-between p-4 h-16">
        {/* Adjust h-16 based on your NavBar height */}
        <div className="flex items-center justify-center w-16 h-16 sm:w-17 sm:h-17">
            <img className='w-15 h-15' src={logo}/>
          </div>
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="flex items-center space-x-2 focus:outline-none"
          >
            <img
              src={`${import.meta.env.VITE_BASE_URL}/${user.avatarUri}`}
              alt="Profile Avatar"
              className="w-10 h-10 rounded-full border border-white"
            />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 bg-white text-black rounded-lg shadow-lg w-48">
              <Link to="/profile" className="block px-4 py-2 hover:bg-gray-200">
                Profile
              </Link>
{/*               <Link to="/settings" className="block px-4 py-2 hover:bg-gray-200">
                Settings
              </Link> */}
              <Link
                onClick={() => setShowModal(true)}
                className="block px-4 py-2 hover:bg-gray-200"
              >
                Logout
              </Link>
            </div>
          )}
        </div>
        {showModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-4 rounded shadow-lg relative">
              <h2 className="text-lg font-bold mb-4 text-black font-poppins">Confirm Logout</h2>
              <p className="mb-4 text-black font-poppins">Are you sure you want to log out?</p>
              <div className="flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="mr-4 px-4 py-2 bg-[#227851] rounded hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
