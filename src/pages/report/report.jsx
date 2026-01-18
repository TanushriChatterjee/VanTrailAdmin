import React, { useEffect, useState } from 'react';
import NavBar from "../../components/navbar";
import SideBar from "../../components/sideBar";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Report = () => {
    const [trails, setTrails] = useState([]);
    const [selectedTrailUsers, setSelectedTrailUsers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const token = localStorage.getItem('token');
    const [loadingTrailId, setLoadingTrailId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const navigate = useNavigate();

    const handleDelete = async (trailId) => {
        console.log(trailId)
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            setLoadingTrailId(trailId);
            try {
                const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/report?id=${trailId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `${token}`
                    }
                });

                if (response.ok) {
                    setTrails(trails.filter(trail => trail.id !== trailId));
                    Swal.fire({
                        title: 'Success!',
                        text: 'Reported trail deleted successfully!',
                        icon: 'success',
                        confirmButtonText: 'OK'
                    });
                } else {
                    Swal.fire({
                        title: 'Error!',
                        text: 'Failed to delete reported trail',
                        icon: 'error',
                        confirmButtonText: 'OK'
                    });
                }
            } catch (error) {
                console.error('Error deleting reported trail:', error);
                Swal.fire({
                    title: 'Error!',
                    text: 'An error occurred while deleting the reported trail',
                    icon: 'error',
                    confirmButtonText: 'OK'
                });
            } finally {
                setLoadingTrailId(null);
            }
        }
    };

    const fetchReportedTrails = async (page) => {
        setIsLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/report?page=${page}`, {
                headers: {
                    'Authorization': `${token}`
                }
            });
            const data = await response.json();
            console.log(data);
            setTrails(data?.data?.reports || []);
            setTotalPages(data?.pagination?.totalPages || 1);
        } catch (error) {
            console.error('Error fetching trails:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            Swal.fire({
                title: 'Access Denied!',
                text: 'You are not allowed to log in with this account.',
                icon: 'warning',
                confirmButtonText: 'OK',
            }).then(() => {
                navigate('/login');
            });
        }
        fetchReportedTrails(currentPage);
    }, [currentPage, token, navigate]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const openModal = (users) => {
        setSelectedTrailUsers(users);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedTrailUsers([]);
    };

    return (
        <div className="flex h-screen overflow-hidden font-poppins">
            <NavBar />
            <SideBar />
            <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-x-auto">
                <div className="rounded-lg shadow-sm max-w-10xl mx-auto p-6 mt-6 relative">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Reported Trials</h1>
                    {isLoading ? (
                        <div className="text-center">
                            <div role="status">
                                <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:disable:text-gray-600 fill-[#1e6d46]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                </svg>
                                <span className="sr-only">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:disable:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:disable:bg-gray-700 dark:disable:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">S.No</th>
                                            <th scope="col" className="px-6 py-3">Trail Name</th>
                                            <th scope="col" className="px-6 py-3">Report Count</th>
                                            <th scope="col" className="px-6 py-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {trails.map((trail, index) => (
                                            <tr key={trail.trailId} className="odd:bg-white odd:dark:disable:bg-gray-900 even:bg-gray-50 even:dark:disable:bg-gray-800 border-b dark:disable:border-gray-700">
                                                <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                                                <td className="px-6 py-4 text-gray-700">{trail.trialName}</td>
                                                <td className="px-6 py-4 text-gray-700">{trail.users.length}</td>
                                                <td className="px-6 py-4 flex gap-4">
                                                    <button
                                                        className="bg-[#1e6d46] text-white hover:bg-[#145235] font-semibold py-2 px-4 rounded"
                                                        onClick={() => openModal(trail.users)}
                                                    >
                                                        View Users
                                                    </button>
                                                    {trail.users.length > 10 && (
                                                        <button
                                                            className="bg-red-600 text-white hover:bg-red-700 font-semibold py-2 px-4 rounded"
                                                            onClick={() => handleDelete(trail.trailId)}
                                                        >
                                                            {loadingTrailId === trail.trailId ? 'Deleting...' : 'Delete'}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <nav aria-label="Page navigation example" className="mt-6">
                                <ul className="inline-flex -space-x-px text-sm">
                                    <li>
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            className={`flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg ${currentPage === 1 ? 'cursor-not-allowed text-gray-300' : 'hover:bg-gray-100 hover:text-gray-700'}`}
                                            disabled={currentPage === 1}>
                                            Previous
                                        </button>
                                    </li>
                                    {[...Array(totalPages).keys()].map(pageNumber => (
                                        <li key={pageNumber}>
                                            <button
                                                onClick={() => handlePageChange(pageNumber + 1)}
                                                className={`flex items-center justify-center px-3 h-8 leading-tight text-gray-500  bg-white border border-gray-300 ${currentPage === pageNumber + 1 ? 'bg-blue-100 text-blue-600 hover:text-blue-700' : 'text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700'} ${pageNumber === 0 ? 'rounded-l-lg' : pageNumber === totalPages - 1 ? 'rounded-r-lg' : ''}`}
                                                aria-current={currentPage === pageNumber + 1 ? 'page' : undefined}>
                                                {pageNumber + 1}
                                            </button>
                                        </li>
                                    ))}
                                    <li>
                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            className={`flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg ${currentPage === totalPages ? 'cursor-not-allowed text-gray-300' : 'hover:bg-gray-100 hover:text-gray-700'}`}
                                            disabled={currentPage === totalPages}>
                                            Next
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                    )}
                </div>

                {/* Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="bg-white rounded-lg shadow-lg w-1/2 p-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-semibold text-gray-800">Users who reported this trial</h2>
                                {/* <button className="text-gray-600 hover:text-gray-800" onClick={closeModal}>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button> */}
                            </div>
                            <div className="mt-4 max-h-[60vh] overflow-y-auto">
                                <table className="w-full text-sm text-left text-gray-500">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">S.No</th>
                                            <th scope="col" className="px-6 py-3">User Name</th>
                                            <th scope="col" className="px-6 py-3">Message</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedTrailUsers.map((user, index) => (
                                            <tr key={index} className="bg-white border-b">
                                                <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                                                <td className="px-6 py-4 text-gray-700">{user.name}</td>
                                                <td className="px-6 py-4 text-gray-700">{user.message}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={closeModal}
                                    className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Report;
