import { useState, useEffect } from 'react';
import NavBar from '../../components/navbar';
import SideBar from '../../components/sideBar';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const EditUser = () => {
  const { userId } = useParams();
  const token = localStorage.getItem('token')
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    contact: '',
    imageUri: '',
  }); 
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [editingField, setEditingField] = useState('');
  const uid = localStorage.getItem('uid')
  useEffect(() => {
    const fetchUserData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/user?uid=${userId}`,{
          headers:{
            'Authorization': `${token}`
         }
        });
        const data = await response.json();
        if (response.ok) {
          setFormData({
            username: data.data.userName,
            email: data.data.email,
            contact: data.data.contact,
            imageUri: data.data.avatarUri || '',
          });
          setPreviewImage(data.data.avatarUri ? `${import.meta.env.VITE_BASE_URL}/${data.data.avatarUri}` : '');
        } else {
          alert('Failed to fetch user data');
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };
  const validatePassword = (value) => {
    const errors = { ...errors };
    if (value && value.length < 8) {
      errors.password = 'Password must be at least 8 characters long';
    } else {
      delete errors.password;
    }
    setErrors(errors);
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setFormData((prevData) => ({ ...prevData, imageUri: file }));
    }
  };

  const handleEditClick = (field) => {
    setEditingField(field);
  };

  const handleCancelClick = () => {
    setEditingField('');
    setPreviewImage(formData.imageUri ? `${import.meta.env.VITE_BASE_URL}/${formData.imageUri}` : '');
  };
  const validate = () => {
    const errors = {};
    console.log(password,confirmPassword)
    if (formData.password && formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.username) errors.username = 'Username is required';
    if (!formData.email) errors.email = 'Email is required';
  
    return errors;
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length === 0) {
      const form = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === 'imageUri' && formData[key]) {
          form.append('file', formData[key]);
        } else {
          form.append(key, formData[key]);
        }
      });
  
      setIsSubmitting(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/user?uid=${userId}`, {
          method: 'PUT',
          body: form,
          headers:{
            'Authorization': `${token}`
         }
        });
  
        // Check if the response is OK
        if (response.ok) {
          Swal.fire({
            title: 'Success!',
            text: 'Trail updated successfully!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/users');
          });
        } else {
          // Parse API error details
          const errorData = await response.json();
          const errorMessage = errorData.error || 'Failed to update trail';
  
          // Set error details to state if needed
          setErrors({ general: errorMessage });
  
          Swal.fire({
            title: 'Error!',
            text: errorMessage,
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      } catch (error) {
        console.error('Error:', error);
        Swal.fire({
          title: 'Error!',
          text: 'An error occurred while updating the trail',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar />
      <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-x-auto">
        <div className="bg-white border border-gray-300 rounded-lg shadow-sm max-w-10xl mx-auto p-6 mt-6 relative">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit User</h1>
          {isLoading ? (
            <div className="text-center">
            <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-8 h-8 text-gray-200 animate-spin dark-disable:text-gray-600 fill-[#1e6d46]"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.5264 55.5404 10.0494C60.8643 10.7766 65.9786 12.5457 70.6331 15.2552C75.2877 17.9648 79.3943 21.5652 82.6979 25.841C85.0323 28.9124 87.0594 32.2917 88.7125 35.875C89.6967 38.2317 92.0696 39.6781 94.495 39.0409H93.9676Z"
                  fill="currentFill"
                />
              </svg>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-5">
              <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
              />
              {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div className="mb-5">
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder='************'
                value={formData.password}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Confirm Password</label>
              <input
                type="password"
                placeholder='************'
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-gray-900 dark-disable:text-white">Profile Image</label>
              {previewImage && (
                <div className="mb-4">
                  <img src={previewImage} alt="Preview" className="w-32 h-32 object-cover rounded-full" />
                  {/* <button
                    type="button"
                    onClick={handleCancelClick}
                    className="mt-2 text-red-500 hover:text-red-700"
                  >
                    Cancel
                  </button> */}
                </div>
              )}
              <input
                type="file"
                id="imageUri"
                name="imageUri"
                accept="image/*"
                onChange={handleFileChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark-disable:bg-gray-700 dark-disable:border-gray-600 dark-disable:placeholder-gray-400 dark-disable:text-white dark-disable:focus:ring-blue-500 dark-disable:focus:border-blue-500"
              />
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
                </>
              )}
              {!isSubmitting && 'Submit'}
            </button>
          </form>
          )}
        </div>
      </main>
    </div>
    
  );
};

export default EditUser;
