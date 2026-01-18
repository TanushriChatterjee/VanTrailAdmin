import React, { useEffect, useState} from 'react';
import axios from 'axios';
import NavBar from '../../components/navbar';
import SideBar from '../../components/sideBar';
import { useParams, useNavigate } from 'react-router-dom';
import ReviewModal from '../../components/reviewModal';
import Swal from 'sweetalert2';


const Rating_Review = () => {
    const token = localStorage.getItem('token')
    const {id} = useParams()
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [currentReview, setCurrentReview] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [ratingReviews, setRatingReviews] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const openModal = (reviewText) => {
        setCurrentReview(reviewText);
        setIsModalOpen(true);
    };
    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentReview('');
    };
    useEffect(() => {
        fetchRatingReviews(currentPage,id);
    }, [currentPage]);

    const fetchRatingReviews = async (page,id) => {
        setLoading(true);
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/rating?id=${id}`,{
                headers:{
                    Authorization:token
                }
            });
            setRatingReviews(response?.data?.data); 
            setTotalPages(response?.data?.totalPages);
        } catch (error) {
            console.error('Error fetching rating reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleDelete = async (reviewId) => {
        try {
            await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/rating?id=${reviewId}`,{
                headers:{
                    Authorization:token
                }
            });
            setRatingReviews(prevReviews => prevReviews.filter(review => review.id !== reviewId));
            Swal.fire({
                title: 'Success!',
                text: 'Trail deleted successfully!',
                icon: 'success',
                confirmButtonText: 'OK'
              });
        } catch (error) {
            Swal.fire({
                title: 'Error!',
                text: 'Failed to delete trail',
                icon: 'error',
                confirmButtonText: 'OK'
              });
            console.error('Error deleting review:', error);
        }
    };
    const truncateReview = (reviewText, maxWords) => {
        const words = reviewText.split(' ');
        if (words.length <= maxWords) {
            return reviewText;
        }
        return words.slice(0, maxWords).join(' ') + '......';
    };
    
    return (
        <>
            <div className="flex h-screen overflow-hidden font-poppins">
                <NavBar />
                <SideBar/>
                <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-x-auto">
                <div className="rounded-lg shadow-sm max-w-10xl mx-auto p-6 mt-6 relative">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Trials Reviews</h1>
                {isLoading ? (
            <div className="text-center">
              <div role="status">
                <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark-disable:text-gray-600 fill-[#1e6d46]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                </svg>
                <span className="sr-only">Loading...</span>
              </div>
            </div>
          ) : (
            <div>
            <div className="overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark-disable:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark-disable:bg-gray-700 dark-disable:text-gray-400">
                    <tr>
                        <th scope="col" className="px-6 py-3">S.NO</th>
                        <th scope="col" className="px-6 py-3">User Name</th>
                        <th scope="col" className="px-6 py-3">Review</th>
                        <th scope="col" className="px-6 py-3">Rating</th>
                        <th scope="col" className="px-6 py-3">ACTION</th> {/* Added header for actions */}
                    </tr>
                </thead>
                {ratingReviews.length === 0 ? (
                    <tbody>
                        <tr>
                            <td colSpan="5" className="text-center text-gray-500 dark-disable:text-gray-400 py-4">No reviews available</td>
                        </tr>
                    </tbody>
                ) : (
                    <tbody>
                        {ratingReviews.map((review, index) => (
                            <tr key={review.id} className="odd:bg-white odd:dark-disable:bg-gray-900 even:bg-gray-50 even:dark-disable:bg-gray-800 border-b dark-disable:border-gray-700">
                                <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                                <td className="px-6 py-4 text-gray-700">{review.userName}</td>
                                <td className="px-6 py-4 text-gray-700">{truncateReview(review.review, 5)}</td>
                                <td className="px-6 py-4 text-gray-700">{review.star}</td>
                                <td className="px-6 py-4 text-gray-700">
                                    <button
                                        onClick={() => openModal(review.review)}
                                        className="bg-[#227851] text-white px-4 py-2 rounded mr-2 hover:bg-[#1e6d46] transition duration-300"
                                    >
                                        Read Review
                                    </button>
                                    <button
                                        onClick={() => handleDelete(review.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-800 transition duration-300"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                )}
            </table>
            <ReviewModal
                isOpen={isModalOpen}
                onClose={closeModal}
                reviewText={currentReview}
            />
        </div>
                    <nav aria-label="Page navigation example" className="flex justify-center mt-4">
                        <ul className="flex items-center -space-x-px h-8 text-sm">
                            <li>
                                <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    className={`flex items-center justify-center px-3 h-8 ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark-disable:hover:bg-gray-700 dark-disable:hover:text-white'} bg-white border border-e-0 border-gray-300 rounded-l-lg`}
                                    disabled={currentPage === 1}
                                >
                                    <span className="sr-only">Previous</span>
                                    <svg className="w-3 h-3 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4" />
                                    </svg>
                                </button>
                            </li>
                            {[...Array(totalPages)].map((_, index) => (
                                <li key={index}>
                                    <button
                                        onClick={() => handlePageChange(index + 1)}
                                        className={`flex items-center justify-center px-3 h-8 leading-tight ${currentPage === index + 1 ? 'text-blue-600 border-blue-300 bg-blue-50' : 'text-gray-500 bg-white'} border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark-disable:bg-gray-800 dark-disable:border-gray-700 dark-disable:text-gray-400 dark-disable:hover:bg-gray-700 dark-disable:hover:text-white`}
                                    >
                                        {index + 1}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    className={`flex items-center justify-center px-3 h-8 ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark-disable:hover:bg-gray-700 dark-disable:hover:text-white'} bg-white border border-gray-300 rounded-r-lg`}
                                    disabled={currentPage === totalPages}
                                >
                                    <span className="sr-only">Next</span>
                                    <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                    </svg>
                                </button>
                            </li>
                        </ul>
                    </nav>
            </div>
          )}
                </div>

                </main>
            </div>
        </>
    );
};

export default Rating_Review;
