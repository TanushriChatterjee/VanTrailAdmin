import React, { useEffect, useState } from 'react';
import NavBar from "../../components/navbar";
import SideBar from "../../components/sideBar";
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const User = () => {
  const token = localStorage.getItem('token')
  const [users, setUsers] = useState([]);
  const [loadingUserId, setLoadingUserId] = useState(null); 
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate('/create-users');
  };

  const handleEdit = (uid) => {
    navigate(`/edit-user/${uid}`);
  };

  const handleDelete = async (uid) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      setLoadingUserId(uid); 
      try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/user?uid=${uid}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `${token}`
          }
        });

        if (response.ok) {
          setUsers(users.filter(user => user.uid !== uid));
          Swal.fire({
            title: 'Success!',
            text: 'User deleted successfully!',
            icon: 'success',
            confirmButtonText: 'OK'
          });
        } else {
          Swal.fire({
            title: 'Error!',
            text: 'Failed to delete user',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        Swal.fire({
          title: 'Error!',
          text: 'An error occurred while deleting the user',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      } finally {
        setLoadingUserId(null); 
      }
    }
  };

  const fetchUsers = async (page) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/users?page=${page}`, {
        headers: {
          'Authorization': `${token}`
        }
      });
      const data = await response.json();
      setUsers(data?.data?.users);
      setTotalPages(data?.data?.pagination?.totalPages);
      console.log(totalPages)
    } catch (error) {
      console.error('Error fetching users:', error);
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
        navigate('/login')
      })
    }
    fetchUsers(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar />
      <main className="flex-1 ml-64 mt-8 p-3 bg-gray-100 overflow-x-auto">
        <div className="rounded-lg shadow-sm max-w-10xl mx-auto p-6 mt-6 relative">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 fam">Manage Users</h1>
          <div className="mb-6">
            <button className="bg-[#227851] text-white px-4 py-2 rounded hover:bg-[#1e6d46] transition duration-300" onClick={handleCreate}>
              Add User
            </button>
          </div>

          {isLoading ? (
            <div className="text-center">
              <div role="status">
                <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark-disable:text-gray-600 fill-[#1e6d46]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                </svg>
                <span className="sr-only">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark-disable:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark-disable:bg-gray-700 dark-disable:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">S.No</th>
                    <th scope="col" className="px-6 py-3">Username</th>
                    <th scope="col" className="px-6 py-3">Email</th>
                    <th scope="col" className="px-6 py-3">User Type</th>
                    <th scope="col" className="px-6 py-3">Created At</th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users?.map((user, index) => (
                    <tr key={user.uid} className="odd:bg-white odd:dark-disable:bg-gray-900 even:bg-gray-50 even:dark-disable:bg-gray-800 border-b dark-disable:border-gray-700">
                      <td className="px-6 py-4 text-gray-700">{index + 1 + (currentPage - 1) * 10}</td> {/* Adjust index for pagination */}
                      <td className="px-6 py-4 text-gray-700">{user.userName}</td>
                      <td className="px-6 py-4 text-gray-700">{user.email}</td>
                      <td className="px-6 py-4 text-gray-700">{user.type}</td>
                      <td className="px-6 py-4 text-gray-700">{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4 flex space-x-2">
                        <button
                          className="bg-[#227851] text-white px-4 py-2 rounded mr-2 hover:bg-[#1e6d46] transition duration-300"
                          onClick={() => handleEdit(user.uid)}>
                          Edit
                        </button>
                        {user.type != 'admin' && (
                          <button
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-800 transition duration-300"
                            onClick={() => handleDelete(user.uid)}
                            disabled={loadingUserId === user.uid}>
                            {loadingUserId === user.uid ? (
                              <>
                                <svg aria-hidden="true" className="inline w-4 h-4 mr-3 text-gray-200 animate-spin dark-disable:text-gray-600 fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                </svg>
                                <span className="sr-only">Deleting...</span>
                              </>
                            ) : 'Delete'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
      </main>
    </div>
  );
};

export default User;
