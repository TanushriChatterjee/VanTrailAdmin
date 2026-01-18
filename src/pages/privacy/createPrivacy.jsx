import NavBar from "../../components/navbar";
import SideBar from "../../components/sideBar";
import { useState, Suspense, lazy, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const RichTextEditor = lazy(() => import("../../components/textEditor"));
const baseURL = import.meta.env.VITE_BASE_URL;

const CreatePrivacy = () => {
  const token = localStorage.getItem('token')
  const [content, setContent] = useState('');
  const [initialContent, setInitialContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const baseURL = import.meta.env.VITE_BASE_URL; // Adjust this according to your environment setup

  // Fetch the initial content when the component mounts
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const result = await axios.get(`${baseURL}/api/privacy?id=1`);
        setInitialContent(result.data.data.content);
        setContent(result.data.data.content);
      } catch (error) {
        console.error("Error fetching content:", error);
        Swal.fire("Error", "Failed to fetch content", "error");
      }
    };

    fetchContent();
  }, [baseURL]);

  // Save the edited content
  const handleSave = async () => {
    try {
      let response;
      if (initialContent) {
        response = await axios.put(`${baseURL}/api/privacy?id=1`, { content },{
          headers:{
            'Authorization': `${token}`
         }
        });
        Swal.fire("Success", "Content updated successfully", "success");
      } else {
        response = await axios.post(`${baseURL}/api/privacy`, { content },{
          headers:{
            'Authorization': `${token}`
         }
        });
        Swal.fire("Success", "Content created successfully", "success");
      }

      if (response.status === 200) {
        // Update local state on success
        setInitialContent(content);
        setIsEditing(false);
      } else {
        // Handle unexpected status codes
        Swal.fire("Error", "Unexpected response status: " + response.status, "error");
      }
    } catch (error) {
      console.error("Error saving content:", error);

      // Handle different types of errors
      let errorMessage = "An error occurred while saving content.";

      if (error.response) {
        // Server responded with a status other than 2xx
        errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = "No response received from the server.";
      } else if (error.message) {
        // Something went wrong while setting up the request
        errorMessage = error.message;
      }

      Swal.fire("Error", errorMessage, "error");
    }
  };

  // Cancel editing and revert to initial content
  const handleCancel = () => {
    setContent(initialContent);
    setIsEditing(false);
  };

  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar className="fixed top-16 left-0 w-64 h-full bg-[#67A900] text-white p-4 shadow-lg z-20" />
      <main className="flex-1 ml-64 mt-16 p-6 bg-gray-100 overflow-y-auto">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-3xl font-bold text-gray-800">Manage Privacy Policy</h1>
          <div>
            <>
              <button
                className="px-4 py-2 bg-[#67A900] text-white rounded hover:bg-[#73B600] transition-colors mr-2"
                onClick={handleSave}
              >
                Save
              </button>
              <button
                className="px-4 py-2 bg-[#a6e444] text-white rounded hover:bg-[#7daa35] transition-colors"
                onClick={() => {
                  window.open('/privacy', '_blank', 'noopener,noreferrer');
                }}
              >
                View Policy
              </button>
            </>
          </div>
        </div>
        <Suspense fallback={<div>Loading editor...</div>}>
          <RichTextEditor
            value={content}
            onChange={setContent}
            placeholder="Write your terms and conditions here..."
          />
        </Suspense>
      </main>
    </div>
  );
};

export default CreatePrivacy;
