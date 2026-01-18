import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavBar from "../../components/navbar";
import SideBar from "../../components/sideBar";
import Swal from 'sweetalert2';
import axios from 'axios';
import Modal from '../../components/Model';

const EditTrails = () => {
  const token = localStorage.getItem('token')
  const { trailId } = useParams();
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [trail, setTrail] = useState(null);
  const [originalTrail, setOriginalTrail] = useState(null);
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [image1Id, setImage1Id] = useState(null);
  const [image2Id, setImage2Id] = useState(null);
  const [image3Id, setImage3Id] = useState(null);
  const [image4Id, setImage4Id] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [file, setFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrail = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/trial?id=${trailId}`, {
          headers: {
            'Authorization': `${token}`
          }
        });
        if (!response.ok) {
          throw new Error('Failed to fetch trail data');
        }
        const data = await response.json();
        setTrail(data.data);
        setOriginalTrail(data.data);
        setImagePreviews(data.data?.additionalImages ? data.data?.additionalImages : [])
        setAdditionalDetails(data.data.details);
        setPreviewImage(data.data.imageUri);
        const images = data.data.images || [];
        setImagePreviews((prev) => ({
          image1: images[0]?.imageUri || '',
          image2: images[1]?.imageUri || '',
          image3: images[2]?.imageUri || '',
          image4: images[3]?.imageUri || ''
        }));
        setImage1(data?.data?.images[0]?.imageUri)
        setImage2(data?.data?.images[1]?.imageUri)
        setImage3(data?.data?.images[2]?.imageUri)
        setImage4(data?.data?.images[3]?.imageUri)
        setImage1Id(data?.data?.images[0]?.imageId)
        setImage2Id(data?.data?.images[1]?.imageId)
        setImage3Id(data?.data?.images[2]?.imageId)
        setImage4Id(data?.data?.images[3]?.imageId)

      } catch (error) {
        setError(error.message);
        Swal.fire({
          title: 'Error!',
          text: `Failed to fetch trail data: ${error.message}`,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      } finally {
        setLoading(false);
      }
    };
    fetchTrail();
  }, [trailId]);
  const handleDetailsChange = (content) => {
    console.log(content)
    setAdditionalDetails(content)
  }
  const handleImageUpload = (files, field) => {
    const file = files[0];
    if (field === 'image1') setImage1(file);
    else if (field === 'image2') setImage2(file);
    else if (field === 'image3') setImage3(file);
    else if (field === 'image4') setImage4(file);
    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreviews((prev) => ({ ...prev, [field]: reader.result }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(updatedPreviews);
    console.log(imagePreviews)
  };
  const handleAddDetails = () => {
    console.log(additionalDetails)
    console.log(imagePreviews)
    setIsModalOpen(false);
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTrail((prevTrail) => ({
      ...prevTrail,
      [name]: value,
    }));
  };
  const handleDropdownChange = (e) => {
    const { name, value } = e.target;
    setTrail((prevTrail) => ({
      ...prevTrail,
      [name]: value === 'true',
    }));
  };

  const handleCancelClick = () => {
    setTrail(originalTrail);
    setFile(null);
    setPreviewImage(originalTrail.imageUri);
    setEditingField(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFile(file);
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setPreviewImage(originalTrail.imageUri);
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    Object.entries(trail).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append('image1', image1);
    formData.append('image2', image2);
    formData.append('image3', image3);
    formData.append('image4', image4);
    formData.append('image1Id', image1Id);
    formData.append('image2Id', image2Id);
    formData.append('image3Id', image3Id);
    formData.append('image4Id', image4Id);

    if (file) {
      formData.append('file', file);
    }

    // Append additional details as string
    const detailsString = additionalDetails;
    formData.append('aditionaldetails', detailsString);

    try {
      setIsSubmitting(true);
      const response = await axios.put(`${import.meta.env.VITE_BASE_URL}/api/trails?id=${trailId}`, formData, {
        headers: {
          'Authorization': `${token}`
        }
      });

      if (response.status === 200) {
        setIsSubmitting(false);
        Swal.fire({
          title: 'Success!',
          text: 'Trail updated successfully!',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => {
          navigate('/trails');
        });

        setFile(null);
        setPreviewImage(null);
        setImagePreviews([]); // Clear image previews after successful submission
      } else {
        throw new Error('Unexpected response status');
      }
    } catch (error) {
      console.log(error);
      let errorMessage = 'An error occurred while updating the trail';

      if (error.response) {
        errorMessage = error.response.data?.error || errorMessage;
      } else if (error.message) {
        errorMessage = error.message;
      }

      Swal.fire({
        title: 'Error!',
        text: `Failed to update trail: ${errorMessage}`,
        icon: 'error',
        confirmButtonText: 'OK'
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleEditClick = (field) => {
    setEditingField(field);
    if (field === 'imageUri') {
      setPreviewImage(null);
    }
  };

  const Spinner = () => (
    <div className="flex items-center justify-center h-screen">
      <div role="status">
        <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark-disable:text-gray-600 fill-[#1e6d46]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
          <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex h-screen overflow-hidden font-poppins">
        <NavBar />
        <SideBar />
        <main className="flex-1 ml-64 mt-8 p-6 pt-10 bg-gray-100 overflow-y-auto">
          <div className="rounded-lg shadow-sm max-w-6xl mx-auto p-6 bg-white">
            <Spinner />
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar />
      <main className="flex-1 ml-64 mt-8 p-6 pt-10 bg-gray-100 overflow-y-auto">
        <div className="rounded-lg shadow-sm max-w-6xl mx-auto p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Edit Trial</h1>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {trail?.userName ?
                <div className="relative">
                  <label className="block text-gray-700 font-medium mb-1 capitalize">User Name</label>
                  <input
                    type="text"
                    name="userName"
                    value={trail.userName || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                    required
                    disabled
                  />
                </div>
                : null}
              {/* Trail Title */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Trial Title</label>
                <input
                  type="text"
                  name="trailTitle"
                  value={trail.trailTitle || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                />
              </div>
              {/* Camping */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Camping</label>
                <select
                  name="camping"
                  value={trail.camping ? 'true' : 'false'}
                  onChange={handleDropdownChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>

              {/* Difficulty */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Difficulty</label>
                <select
                  name="difficulty"
                  value={trail.difficulty || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                >
                  <option value="">Select difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              {/* Dog Friendly */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Dog Friendly</label>
                <select
                  name="dogFriendly"
                  value={trail.dogFriendly || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="On Leash">On Leash</option>
                </select>
              </div>
              {/* Public Transit */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Public Transit</label>
                <select
                  name="publicTransit"
                  value={trail.publicTransit ? 'true' : 'false'}
                  onChange={handleDropdownChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              {/* Time */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Time (hours)</label>
                <input
                  type="number"
                  name="time"
                  value={trail.time || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>
              {/* Round Trip */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Round Trip (km)</label>
                <input
                  type="number"
                  name="roundTrip"
                  value={trail.roundTrip || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* One Way */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">One Way (km)</label>
                <input
                  type="number"
                  name="oneWay"
                  value={trail.oneWay || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              {/* Elevation Gain */}
              <div className="mb-5">
                <label htmlFor="elevationGain" className="block mb-2 text-sm font-medium text-gray-900">Elevation Gain</label>
                <select
                  id="elevationGain"
                  name="elevationGain"
                  value={trail.elevationGain}
                  onChange={handleInputChange}
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                  required
                >
                  <option value="" disabled>Select elevation gain</option>
                  <option value="minimal">Minimal</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Season */}
              <div className="mb-5">
                <label htmlFor="season" className="block mb-2 text-sm font-medium text-gray-900">Season</label>
                <select
                  id="season"
                  name="season"
                  value={trail.season}
                  onChange={handleInputChange}
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                  required
                >
                  <option value="" disabled>Select a season</option>
                  <option value="summer">Summer</option>
                  <option value="winter">Winter</option>
                  <option value="autumn">Autumn</option>
                  <option value="spring">Spring</option>
                  <option value="year-round">Year-round</option>
                </select>
              </div>
              {/* From Vancouver */}
              <div className="mb-5">
                <label htmlFor="fromVancouver" className="block mb-2 text-sm font-medium text-gray-900">Distance from Vancouver (hours)</label>
                <select
                  id="fromVancouver"
                  name="fromVancouver"
                  value={trail.fromVancouver}
                  onChange={handleInputChange}
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                  required
                >
                  <option value="" disabled>Select distance</option>
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4 hours</option>
                  <option value="5">5 hours</option>
                </select>
              </div>
              {/* Longitude */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Longitude</label>
                <input
                  type="text"
                  name="longitude"
                  value={trail.longitude || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                />
              </div>

              {/* Latitude */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Latitude</label>
                <input
                  type="text"
                  name="latitude"
                  value={trail.latitude || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                />
              </div>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="text-black bg-green-200 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                >
                  View Details
                </button>
              </div>
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1 capitalize">Trail Image</label>
                {editingField === 'imageUri' ? (
                  <>
                    <div className="mb-4">
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt="Preview"
                          className="w-60 h-60 object-cover rounded-md border border-gray-300"
                        />
                      ) : (
                        <div className="w-60 h-60 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
                          <span className="text-gray-500">No Image</span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="block w-full text-sm text-gray-700 border border-gray-300 rounded-md"
                    />
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={handleCancelClick}
                        className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-4">
                      {previewImage ? (
                        <img
                          src={`${import.meta.env.VITE_BASE_URL}/${previewImage}`}
                          alt="Preview"
                          className="w-60 h-60 object-cover rounded-md border border-gray-300"
                        />
                      ) : (
                        <div className="w-60 h-60 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
                          <div className="relative">
                            <label className="block text-gray-700 font-medium mb-1 capitalize">Trial Image</label>
                            {editingField === 'imageUri' ? (
                              <>
                                <div className="mb-4">
                                  {previewImage ? (
                                    <img
                                      src={previewImage}
                                      alt="Preview"
                                      className="w-60 h-60 object-cover rounded-md border border-gray-300"
                                    />
                                  ) : (
                                    <div className="w-60 h-60 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
                                      <span className="text-gray-500">No Image</span>
                                    </div>
                                  )}
                                </div>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleFileChange}
                                  className="block w-full text-sm text-gray-700 border border-gray-300 rounded-md"
                                />
                                <div className="mt-2">
                                  <button
                                    type="button"
                                    onClick={handleCancelClick}
                                    className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="mb-4">
                                  {previewImage ? (
                                    <img
                                      src={`${import.meta.env.VITE_BASE_URL}/${previewImage}`}
                                      alt="Preview"
                                      className="w-60 h-60 object-cover rounded-md border border-gray-300"
                                    />
                                  ) : (
                                    <div className="w-60 h-60 bg-gray-200 rounded-md border border-gray-300 flex items-center justify-center">
                                      <span className="text-gray-500">No Image</span>
                                    </div>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleEditClick('imageUri')}
                                  className="px-4 py-2 bg-green-900 text-white rounded-md"
                                >
                                  Edit Image
                                </button>
                              </>
                            )}
                          </div>

                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEditClick('imageUri')}
                      className="px-4 py-2 bg-green-900 text-white rounded-md"
                    >
                      Edit Image
                    </button>
                  </>
                )}
              </div>

            </div>
            <div className='flex justify-end space-x-4'>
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
                {!isSubmitting && 'Save Changes'}
              </button>
            </div>
          </form>

        </div>
      </main>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden outline-none focus:outline-none bg-gray-900 bg-opacity-50">
          <div className="w-full max-w-4xl mx-auto my-6 h-auto bg-black">
            <div className="bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between p-5 border-b border-gray-300 rounded-t">
                <h3 className="text-2xl font-semibold">Edit Details</h3>
                <button
                  type="button"
                  className="text-gray-600 bg-transparent hover:bg-gray-200 rounded-full p-1.5 ml-auto inline-flex items-center"
                  onClick={() => setIsModalOpen(false)}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-6 max-h-[70vh] overflow-y-auto"> {/* Added scrolling here */}
                <form>
                  <div className="h-64">
                    <textarea
                      id="details"
                      placeholder="Enter Details"
                      className="w-full h-full p-4 border border-gray-300 rounded resize-none overflow-auto"
                      value={additionalDetails || ''}
                      onChange={(e) => handleDetailsChange(e.target.value)}
                    />
                  </div>
                  <div className="mt-4 flex space-x-1  justify-between">
                    {[1, 2, 3, 4].map((num) => (
                      <div key={num} className="flex flex-col items-center">
                        <button
                          type="button"
                          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                          onClick={() => document.getElementById(`uploadImage${num}`).click()}
                        >
                          Upload Image {num}
                        </button>
                        <input
                          type="file"
                          id={`uploadImage${num}`}
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageUpload(e.target.files, `image${num}`)}
                        />
                        {imagePreviews[`image${num}`] && (
                          <img
                            src={
                              imagePreviews[`image${num}`].startsWith('data:image/')
                                ? imagePreviews[`image${num}`]
                                : `${import.meta.env.VITE_BASE_URL}/${imagePreviews[`image${num}`]}`
                            }
                            alt={`Preview ${num}`}
                            className="mt-2 w-50 h-32 object-cover rounded"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </form>
              </div>
              {/* Modal Footer */}
              <div className="flex items-center justify-end p-6 border-t border-gray-300 rounded-b">
                <button
                  className="text-gray-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-green-500 text-white active:bg-green-700 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none"
                  type="button"
                  onClick={() => handleAddDetails()}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditTrails;
