import React, { useState } from 'react';
import NavBar from '../../components/navbar';
import SideBar from '../../components/sideBar';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; 
import Modal from '../../components/Model';

const CreateTrail = () => {
  const [formData, setFormData] = useState({
    trailTitle: '',
    camping: false,
    difficulty: 'easy',
    dogFriendly: false,
    publicTransit: true,
    file: null,
    longitude: '',
    latitude: '',
    time: '',
    roundTrip: '',
    oneWay: '',
    elevationGain: '',
    season: '',
    fromVancouver: '',
    tripType: 'roundTrip', 
  });
  const token = localStorage.getItem('token')
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [imagePreviews, setImagePreviews] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null,
  });
  const [previewImage, setPreviewImage] = useState(null);
  const navigate = useNavigate();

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
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value,
    }));
    if (type === 'file' && files.length > 0) {
      setPreviewImage(URL.createObjectURL(files[0]));
    }
  };
  const handleAddDetails = () => {
    setIsModalOpen(false);
    console.log(additionalDetails)
  };
  const handleTripTypeChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      tripType: e.target.value,
      roundTrip: e.target.value === 'roundTrip' ? prevData.roundTrip : '', 
      oneWay: e.target.value === 'oneWay' ? prevData.oneWay : '',
    }));
  };

  const validate = () => {
    const errors = {};
    if (!formData.trailTitle) errors.trailTitle = 'Trail title is required';
    if (!formData.file) errors.file = 'Image is required';
    if (!formData.longitude) errors.longitude = 'Longitude is required';
    if (!formData.latitude) errors.latitude = 'Latitude is required';
    if (!formData.time) errors.time = 'Time is required';
    if (formData.tripType === 'roundTrip' && !formData.roundTrip) errors.roundTrip = 'Round trip distance is required';
    if (formData.tripType === 'oneWay' && !formData.oneWay) errors.oneWay = 'One way distance is required';
    if (!formData.elevationGain) errors.elevationGain = 'Elevation gain is required';
    if (!formData.season) errors.season = 'Season is required';

    if (!formData.fromVancouver) errors.fromVancouver = 'Distance from Vancouver is required';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      try {
        const formDataToSend = new FormData();
  
        // Append form data fields
        Object.entries(formData).forEach(([key, value]) => {
          if (key === 'file' && value) {
            formDataToSend.append('file', value); // append main image as 'mainImage'
          } else {
            formDataToSend.append(key, value);
          }
        });
        console.log(image1)
        // Append additional details
        formDataToSend.append('details', additionalDetails);
        formDataToSend.append('image1', image1);
        formDataToSend.append('image2', image2);
        formDataToSend.append('image3', image3);
        formDataToSend.append('image4', image4);
  
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/trails`, {
          method: 'POST',
          body: formDataToSend,
          headers:{
            'Authorization': `${token}`
         }
        });
  
        if (response.ok) {
          Swal.fire({
            title: 'Success!',
            text: 'Trail created successfully!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then(() => {
            navigate('/trails');
          });
  
          // Reset form state after successful submission
          setFormData({
            trailTitle: '',
            camping: false,
            difficulty: 'easy',
            dogFriendly: false,
            publicTransit: true,
            file: null,
            longitude: '',
            latitude: '',
            time: '',
            roundTrip: '',
            oneWay: '',
            elevationGain: '',
            season: '',
            fromVancouver: '',
            tripType: 'roundTrip',
          });
          setImagePreviews([]);
          setPreviewImage(null);
        } else {
          const errorData = await response.json();
          setErrors(errorData.errors || { general: 'Failed to create trail' });
          Swal.fire({
            title: 'Error!',
            text: errorData.error || 'Failed to create trail',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      } catch (error) {
        console.error('Error:', error);
        Swal.fire({
          title: 'Error!',
          text: 'An error occurred while creating the trail',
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
      <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-y-auto">
        <div className="max-w-5xl mx-auto bg-white border border-gray-300 rounded-lg shadow-sm p-6 mt-6 relative">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Trial</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label htmlFor="trailTitle" className="block mb-2 text-sm font-medium text-gray-900">Trial Title</label>
              <input
                type="text"
                id="trailTitle"
                name="trailTitle"
                value={formData.trailTitle}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                placeholder="Trail title"
                required
              />
              {errors.trailTitle && <p className="text-red-500 text-sm mt-1">{errors.trailTitle}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="longitude" className="block mb-2 text-sm font-medium text-gray-900">Longitude</label>
              <input
                type="number"
                id="longitude"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                placeholder="Longitude"
                required
              />
              {errors.longitude && <p className="text-red-500 text-sm mt-1">{errors.longitude}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="latitude" className="block mb-2 text-sm font-medium text-gray-900">Latitude</label>
              <input
                type="number"
                id="latitude"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                placeholder="Latitude"
                required
              />
              {errors.latitude && <p className="text-red-500 text-sm mt-1">{errors.latitude}</p>}
            </div>
            <div className="mb-5">
              <label htmlFor="time" className="block mb-2 text-sm font-medium text-gray-900">Time (in hours)</label>
              <input
                type="number"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                placeholder="Time"
                required
              />
              {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
            </div>

            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium text-gray-900">Trip Type</label>
              <div className="flex items-center space-x-4">
                <div>
                  <input
                    type="radio"
                    id="roundTrip"
                    name="tripType"
                    value="roundTrip"
                    checked={formData.tripType === 'roundTrip'}
                    onChange={handleTripTypeChange}
                    className="mr-2"
                  />
                  <label htmlFor="roundTrip" className="text-gray-900">Round Trip </label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="oneWay"
                    name="tripType"
                    value="oneWay"
                    checked={formData.tripType === 'oneWay'}
                    onChange={handleTripTypeChange}
                    className="mr-2"
                  />
                  <label htmlFor="oneWay" className="text-gray-900">One Way </label>
                </div>
              </div>
            </div>

            {formData.tripType === 'roundTrip' && (
              <div className="mb-5">
                <label htmlFor="roundTrip" className="block mb-2 text-sm font-medium text-gray-900">Round Trip Distance (in KM)</label>
                <input
                  type="number"
                  id="roundTrip"
                  name="roundTrip"
                  value={formData.roundTrip}
                  onChange={handleChange}
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                  placeholder="Round Trip Distance in KM"
                />
                {errors.roundTrip && <p className="text-red-500 text-sm mt-1">{errors.roundTrip}</p>}
              </div>
            )}

            {formData.tripType === 'oneWay' && (
              <div className="mb-5">
                <label htmlFor="oneWay" className="block mb-2 text-sm font-medium text-gray-900">One Way Distance (in KM)</label>
                <input
                  type="text"
                  id="oneWay"
                  name="oneWay"
                  value={formData.oneWay}
                  onChange={handleChange}
                  className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 capitalize"
                  placeholder="One Way Distance"
                />
                {errors.oneWay && <p className="text-red-500 text-sm mt-1">{errors.oneWay}</p>}
              </div>
            )}

            <div className="mb-5">
              <label htmlFor="elevationGain" className="block mb-2 text-sm font-medium text-gray-900">Elevation Gain</label>
              <select
                id="elevationGain"
                name="elevationGain"
                value={formData.elevationGain}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
                required
              >
                <option value="" disabled>Select elevation gain</option>
                <option value="minimal">Minimal</option>
                <option value="normal">Normal</option>  
                <option value="high">High</option>
              </select>
              {errors.elevationGain && <p className="text-red-500 text-sm mt-1">{errors.elevationGain}</p>}
            </div>
            <div className="mb-5">
            <label htmlFor="season" className="block mb-2 text-sm font-medium text-gray-900">Season</label>
            <select
              id="season"
              name="season"
              value={formData.season}
              onChange={handleChange}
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
            {errors.season && <p className="text-red-500 text-sm mt-1">{errors.season}</p>}
          </div>
          <div className="mb-5">
            <label htmlFor="fromVancouver" className="block mb-2 text-sm font-medium text-gray-900">Distance from Vancouver (hours)</label>
            <select
              id="fromVancouver"
              name="fromVancouver"
              value={formData.fromVancouver}
              onChange={handleChange}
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
            {errors.fromVancouver && <p className="text-red-500 text-sm mt-1">{errors.fromVancouver}</p>}
          </div>


            <div className="mb-5">
              <label htmlFor="difficulty" className="block mb-2 text-sm font-medium text-gray-900">Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          
            <div className="relative">
            <label className="block text-gray-700 font-medium mb-1 capitalize">Camping</label>
            <select
              name="camping"
              value={formData.camping || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="" disabled>
                Select an option
              </option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
            <div className="relative mt-5">
            <label className="block text-gray-700 font-medium mb-1 capitalize">Dog Friendly</label>
            <select
              name="dogFriendly"
              value={formData.dogFriendly || ''}
              onChange={handleChange}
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
          <div className="relative mt-5">
            <label className="block text-gray-700 font-medium mb-1 capitalize">Public Transit</label>
            <select
              name="dogFriendly"
              value={formData.publicTransit || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="" disabled>
                Select an option
              </option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
            <div className="mb-5 mt-5">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="text-white bg-green-500 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              >
                Add Details
              </button>
            </div>
                    <div className="mb-5">
          <label className="block mb-2 text-sm font-medium text-gray-900">Image</label>
          
          {/* Hidden file input */}
          <input
            type="file"
            id="file"
            name="file"
            onChange={handleChange}
            className="hidden"
          />

          {/* Button to trigger file input */}
          <button
            type="button"
            onClick={() => document.getElementById('file').click()}
            className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg p-2.5 w-full"
          >
            Choose File 
          </button>

          {/* Display error message if there's an error */}
          {errors.file && <p className="text-red-500 text-sm mt-1">{errors.file}</p>}

          {/* Image preview */}
          {previewImage && (
            <div className="mt-4">
              <img
                src={previewImage}
                alt="Preview"
                className="w-60 h-60 object-cover rounded-md border border-gray-300"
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
                  <svg aria-hidden="true" role="status" className="inline w-4 h-4 me-3 text-white animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB"/>
                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor"/>
                  </svg>
                  Loading...
                </>
              )}
              {!isSubmitting && 'Create Trail'}
            </button>
          </form>
        </div>
      </main>
      {isModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden outline-none focus:outline-none bg-gray-900 bg-opacity-50">
    <div className="w-full max-w-4xl mx-auto my-6 h-[80vh] bg-black overflow-auto">
      <div className="bg-white rounded-lg shadow-lg flex flex-col h-full">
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

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-grow">
          <form>
            <div className="h-64">
              <textarea
                id="details"
                placeholder="Enter Details"
                className="w-full h-full p-4 border border-gray-300 rounded resize-none overflow-auto"
                value={additionalDetails || ''}
                onChange={(e) => setAdditionalDetails(e.target.value)}
              />
            </div>

            {/* Image Upload Buttons in One Line */}
            <div className="mt-4 flex space-x-4 justify-between">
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
                      src={imagePreviews[`image${num}`]}
                      alt={`Preview ${num}`}
                      className="mt-2 w-32 h-32 object-cover rounded"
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

export default CreateTrail;
