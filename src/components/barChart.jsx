import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
);

const MyChart = () => {
  const token = localStorage.getItem('token')
  const [chartData, setChartData] = useState({
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Registered Users',
        data: [0, 0, 0, 0, 0, 0, 0],
        fill: false,
        borderColor: '#1e6d46',
        tension: 0.1
      }
    ]
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/graph`,{
          headers:{
            Authorization: token
          }
        });
        if (response.status >= 200 && response.status < 300) {
          const fetchedData = response.data.data;
          console.log(fetchedData); 
          setChartData({
            labels: fetchedData.labels,
            datasets: [
              {
                label: 'Registered Users',
                data: fetchedData.datasets[0].data,
                fill: false,
                borderColor: '#1e6d46',
                tension: 0.1
              }
            ]
          });
        } else {
          console.error('Failed to fetch data:', response.statusText);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        ticks: {
          stepSize: 1, // Ensure ticks increment by whole numbers
          callback: function (value) {
            return Number.isInteger(value) ? value : null; // Show only integers on y-axis
          }
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('en-US').format(context.parsed.y);
            }
            return label;
          }
        }
      }
    }
  };

  return (
    <div className="w-full h-96 bg-white p-4 rounded-lg shadow-md">
      <Line data={chartData} options={options} />
    </div>
  );
};

export default MyChart;
