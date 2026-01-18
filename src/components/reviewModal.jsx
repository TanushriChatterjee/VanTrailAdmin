// Modal.js
import React from 'react';
const ReviewModal = ({ isOpen, onClose, reviewText }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full mx-4 sm:mx-auto min-h-[200px] max-h-[80vh] overflow-y-auto">
                <h2 className="text-xl font-semibold mb-4">Review Details</h2>
                <textarea
                    className="w-full h-32 p-2 border border-gray-300 rounded resize-none bg-gray-100 text-gray-700"
                    value={reviewText}
                    readOnly
                />
                <button 
                    onClick={onClose} 
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-300"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

export default ReviewModal ;
