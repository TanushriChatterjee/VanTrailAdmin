import { useEffect, useState } from "react";
import MyChart from "../components/barChart";
import Card from "../components/card";
import { MdOutlineRateReview } from "react-icons/md";
import NavBar from "../components/navbar";
import SideBar from "../components/sideBar";
import Swal from 'sweetalert2'; // Import SweetAlert2
import axios from "axios";
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {const [datas, setData] = useState('');
  const navigate = useNavigate();
 const token = localStorage.getItem('token')
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/analytics`,{
          headers:{
            Authorization: token
          }
        });

        if (response.status >= 200 && response.status < 300) {
          setData(response.data.data);
        } else {
          console.error('Failed to fetch data:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    if(!token){
      Swal.fire({
        title: 'Access Denied!',
        text: 'You are not allowed to log in with this account.',
        icon: 'warning',
        confirmButtonText: 'OK',
      }).then(()=>{
        navigate('/login')
      })
    }
    fetchData();
  }, []);
  useEffect(() => {
    console.log(datas);
  }, [datas]);
  return (
    <div className="flex h-screen overflow-hidden font-poppins">
      <NavBar />
      <SideBar />
        <main className="flex-1 ml-64 mt-16 p-6 overflow-x-auto"> 
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Dashboard!</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <Card title="Users" value={datas.users} icon="person" />
            <Card title="Trails" value={datas.trails  } icon="quiz" />
            <Card title="Reviews" value={datas.reviews  } icon="book" />
          </div>
          <MyChart/>
        </main>
      </div>
  );
};

export default Dashboard;
