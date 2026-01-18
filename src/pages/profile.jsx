import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import NavBar from "../components/navbar";
import SideBar from "../components/sideBar";
import Swal from 'sweetalert2';
import { useUser } from '../context/userContex'; // Adjust the path as needed

const ProfilePage = () => {
  const { user, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileAvatar, setProfileAvatar] = useState(null); // Store File object here
  const uid = localStorage.getItem('uid');
  const token = localStorage.getItem('token')

  const toggleEditing = () => {
    setIsEditing(prev => {
      const newEditingState = !prev;
      document.body.style.overflow = newEditingState ? 'hidden' : 'auto';
      return newEditingState;
    });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileAvatar(file); // Store File object directly
      updateUser({ profileAvatar: file }); // Update context if needed
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Passwords do not match!',
      });
      return;
    }

    // Create a FormData object
    const formData = new FormData();
    formData.append('username', user.username);
    formData.append('email', user.email);
    formData.append('password', password);
    formData.append('contact', user.contact);

    // Append the profileAvatar file
    if (profileAvatar) {
      formData.append('file', profileAvatar);
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/profile?uid=${uid}`, {
        method: 'PUT',
        body: formData,
        headers:{
          'Authorization': `${token}`
       }
      });

      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Profile updated successfully!',
        }).then(()=>{
          location.reload()
        });
        updateUser({ profileAvatar });
   
        // Update user data in context
      } else {
        throw new Error('Profile update failed');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to update profile. Please try again.',
      });
    }

    setIsEditing(false);
    document.body.style.overflow = 'auto'; // Re-enable scrolling after submit
  };

  const handleCancel = () => {
    setIsEditing(false);
    setProfileAvatar(null); // Reset avatar on cancel
    document.body.style.overflow = 'auto'; // Re-enable scrolling on cancel
  };

  return (
    <div className="flex flex-col bg-gray-100 h-screen overflow-auto">
      <NavBar />
      <div className="flex flex-grow">
        <SideBar />
        <main className="flex-1 ml-64 mt-10 p-6 overflow-auto">
          <div className="flex flex-col items-center justify-center min-h-full p-4">
            <div className="w-full max-w-5xl p-8 bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-700">My Profile</h2>
                {!isEditing && (
                  <button onClick={toggleEditing} className="text-indigo-500">
                    <FaEdit size={20} />
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    <img
                      src={profileAvatar ? URL.createObjectURL(profileAvatar) : `${import.meta.env.VITE_BASE_URL}/${user.avatarUri}`} // Use URL.createObjectURL for local file
                      alt="Profile Avatar"
                      className="w-32 h-32 rounded-full shadow-lg object-cover"
                    />
                    {isEditing && (
                      <label className="absolute bottom-0 right-0 bg-gray-700 text-white p-1 rounded-full cursor-pointer">
                        <input
                          type="file"
                          onChange={handleAvatarChange}
                          className="hidden"
                        />
                        <FaEdit size={16} />
                      </label>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={user.username}
                    onChange={(e) => updateUser({ username: e.target.value })}
                    disabled={!isEditing}
                    className={`block w-full px-4 py-2 mt-1 text-gray-700 border rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${
                      !isEditing ? "bg-gray-100 cursor-not-allowed" : "bg-white"
                    }`}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={user.email}
                    onChange={(e) => updateUser({ email: e.target.value })}
                    disabled={!isEditing}
                    className={`block w-full px-4 py-2 mt-1 text-gray-700 border rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${
                      !isEditing ? "bg-gray-100 cursor-not-allowed" : "bg-white"
                    }`}
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Contact
                  </label>
                  <input
                    type="contact"
                    id="contact"
                    value={user.contact}
                    onChange={(e) => updateUser({ contact: e.target.value })}
                    disabled={!isEditing}
                    className={`block w-full px-4 py-2 mt-1 text-gray-700 border rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${
                      !isEditing ? "bg-gray-100 cursor-not-allowed" : "bg-white"
                    }`}
                  />
                </div>

                {isEditing && (
                  <>
                    <div className="mb-4">
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="********"
                        className="block w-full px-4 py-2 mt-1 text-gray-700 border rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                      />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        id="confirm-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="********"
                        className="block w-full px-4 py-2 mt-1 text-gray-700 border rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-white"
                      />
                    </div>
                  </>
                )}

                {isEditing && (
                  <div className="flex justify-between">
                    <button
                      type="submit"
                      className="px-4 py-2 text-white bg-[#227851] rounded-lg hover:bg-[#1e6d46] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
