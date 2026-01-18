import React, { useState, useEffect } from 'react';

const Modal = ({ isOpen, onClose, onSave, data }) => {
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [isEditing, setIsEditing] = useState(true);

  useEffect(() => {
    if (data) {
      setAdditionalDetails(data);
      setIsEditing(true); // Start in editing mode if there's data
    }
  }, [data, isOpen]);

  const handleSave = () => {
    onSave(additionalDetails);
    onClose();
  };

  return (
    isOpen ? (
      <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-8 w-4/5 max-w-3xl h-auto max-h-3/4 overflow-hidden">
          <h2 className="text-2xl font-bold mb-4">
            {isEditing ? 'Edit Details' : 'View Details'}
          </h2>
          <div className="relative h-full">
            <textarea
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              className="w-full h-full p-4 border border-gray-300 rounded resize-none overflow-auto"
              placeholder="Enter additional details here..."
              rows="10"
              readOnly={!isEditing}
            />
          </div>
          <div className="mt-6 flex justify-end gap-4">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-6 py-3 rounded shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    onClose();
                  }}
                  className="bg-gray-500 text-white px-6 py-3 rounded shadow hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    // Optionally, you might want to also fetch the latest data here
                  }}
                  className="bg-green-500 text-white px-6 py-3 rounded shadow hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Edit
                </button>
                <button
                  onClick={onClose}
                  className="bg-gray-500 text-white px-6 py-3 rounded shadow hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    ) : null
  );
};

export default Modal;
