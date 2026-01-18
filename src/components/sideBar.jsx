import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaMapSigns,FaSignOutAlt } from 'react-icons/fa';
import { MdOutlineRateReview } from "react-icons/md";
import { MdOutlinePolicy } from "react-icons/md";
import { IoReaderOutline } from "react-icons/io5";
import { MdReport } from "react-icons/md";

const SideBar = () => {
  const location = useLocation(); 
  const navigate = useNavigate(); // Add this line
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const activeStyle = 'bg-[#1e6d46]'; // Slightly darker shade for active link background

  return (
    <div className="fixed top-[4.2rem] left-0 w-64 min-h-screen bg-[#227851] text-white p-1 shadow-lg z-40">
      <div className="p-6">
        <nav>
          <ul>
            <li className={`mb-2 ${location.pathname === '/dashboard' ? activeStyle : ''}`}>
              <Link
                to="/dashboard"
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300"
              >
                <FaTachometerAlt className="mr-4 text-xl" />
                <span className="font-bold">Dashboard</span>
              </Link>
            </li>
            <li className={`mb-2 ${location.pathname === '/users' ? activeStyle : ''}`}>
              <Link
                to="/users"
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300"
              >
                <FaUsers className="mr-4 text-xl" />
                <span className="font-bold">Users</span>
              </Link>
            </li>
            <li className={`mb-2 ${location.pathname === '/trails' ? activeStyle : ''}`}>
              <Link
                to="/trails"
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300"
              >
                <FaMapSigns className="mr-4 text-xl" />
                <span className="font-bold">Trials</span>
              </Link>
            </li>
            <li className={`mb-2 ${location.pathname === '/report' ? activeStyle : ''}`}>
              <Link
                to="/report"
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300"
              >
                <MdReport className="mr-4 text-xl" />
                <span className="font-bold">Report</span>
              </Link>
            </li>
           {/*  <li className={`mb-2 ${location.pathname === '/reviews' ? activeStyle : ''}`}>
              <Link
                to="/reviews"
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300"
              >
                <MdOutlineRateReview className="mr-4 text-xl" />
                <span className="font-medium">Reviews</span>
              </Link>
            </li> */}

            <li >
              <button
                onClick={() => {
                  navigate('/create-terms')
                }}
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300 w-full"
                aria-label="Logout"
              >
                <IoReaderOutline className="mr-4 text-xl" />
                <span className="font-bold">T&C</span>
              </button>
            </li>
            <li >
              <button
                 onClick={() => {
                  navigate('/create-privacy')
                }}
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300 w-full"
                aria-label="Logout"
              >
                <MdOutlinePolicy className="mr-4 text-xl" />
                <span className="font-bold">Privacy</span>
              </button>
            </li>
            <li >
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center p-4 rounded hover:bg-[#1e6d46] transition duration-300 w-full"
                aria-label="Logout"
              >
                <FaSignOutAlt className="mr-4 text-xl" />
                <span className="font-bold">Logout</span>
              </button>
            </li>
          </ul>
        </nav>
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

export default SideBar;
