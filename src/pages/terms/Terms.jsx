import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const TermsPage = () => {
    const baseURL = import.meta.env.VITE_BASE_URL;  
    const [content, setContent] = useState('');

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const result = await axios.get(`${baseURL}/api/terms?id=1`);
                setContent(result.data.data.content);
            } catch (error) {
                console.error('Error fetching content:', error);
            }
        };

        fetchContent();
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-100 min-h-screen font-poppins">
            <div className="w-full max-w-4xl">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-center text-gray-800">
                    Terms and Conditions
                </h1>
                <div
                    className="prose lg:prose-lg xl:prose-xl max-w-none bg-white p-6 sm:p-8 lg:p-10 border border-gray-200 rounded-lg shadow-md transition-transform transform hover:scale-[1.02]"
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>
        </div>
    );
};

export default TermsPage;
