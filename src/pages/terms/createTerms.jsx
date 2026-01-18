import NavBar from "../../components/navbar";
import SideBar from "../../components/sideBar";
import { useState, Suspense, lazy, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const RichTextEditor = lazy(() => import("../../components/textEditor"));
const baseURL = import.meta.env.VITE_BASE_URL;

const CreateTerms = () => {
  const token = localStorage.getItem('token')
  const [content, setContent] = useState('');
  const [initialContent, setInitialContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const result = await axios.get(`${baseURL}/api/terms?id=1`);
        setInitialContent(result.data.data.content);
        setContent(result.data.data.content);
      } catch (error) {
        console.error("Error fetching content:", error);
        Swal.fire("Error", "Failed to fetch content", "error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, [baseURL]);

  const handleSave = async () => {
    try {
      let response;
      if (initialContent) {
        response = await axios.put(`${baseURL}/api/terms?id=1`, { content },{
            headers:{
              'Authorization': `${token}`
           }
        });
        Swal.fire("Success", "Content updated successfully", "success");
      } else {
        response = await axios.post(`${baseURL}/api/terms`, { content },{
            headers:{
              'Authorization': `${token}`
           }
        });
        Swal.fire("Success", "Content created successfully", "success");
      }
      if (response.status === 200) {
        setInitialContent(content);
        setIsEditing(false);
      } else {
        Swal.fire("Error", "Unexpected response status: " + response.status, "error");
      }
    } catch (error) {
      console.error("Error saving content:", error);
      let errorMessage = "An error occurred while saving content.";

      if (error.response) {
        errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
      } else if (error.request) {
        errorMessage = "No response received from the server.";
      } else if (error.message) {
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
          <h1 className="text-3xl font-bold text-gray-800">Manage Terms and Conditions</h1>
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
                  window.open('/terms', '_blank', 'noopener,noreferrer');
                }}
              >
                View Terms
              </button>
            </>
          </div>
        </div>
        {isLoading ? (
          <div className="text-center">
            <div role="status">
              <svg
                aria-hidden="true"
                className="inline w-8 h-8 text-gray-200 animate-spin dark:disabled:text-gray-600 fill-[#1e6d46]"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="currentColor"
                />
                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="currentFill"
                />
              </svg>
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        ) : (
          <Suspense fallback={<div>Loading editor...</div>}>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write your terms and conditions here..."
            />
          </Suspense>
        )}
      </main>
    </div>
  );
};

export default CreateTerms;
