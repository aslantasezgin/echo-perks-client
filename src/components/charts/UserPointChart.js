import React from "react";
import "./Charts.css"
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js/auto";
import { Pie } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const UserPointChart = () => {
  const data = {
    labels: ['Spent', 'Earned'],
    datasets: [
      {
        data: [800, 1400],
        backgroundColor: ['#36a2eb', '#ffce56'],
        hoverBackgroundColor: ['#36a2eb', '#ffce56'],
      },
    ],
  };

  const options = {
     plugins: {
    legend: {
      display: false, 
    },
  },
  };

  return (
    <div className="user-task-chart">
      <h2 className="chart-title">User Point Status</h2>
      <Pie data={data} options={options}></Pie>
    </div>
  );
};

export default UserPointChart;
