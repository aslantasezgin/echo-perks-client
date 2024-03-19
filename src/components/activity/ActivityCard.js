"use client";
import React from "react";
import "./Activity.css";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js/auto";
import { Pie, Line } from "react-chartjs-2";
import { Col } from "react-bootstrap";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const ActivityCard = (props) => {
  // Pie chart data
  const pieData = {
    labels: [props.title, props.title1],
    datasets: [
      {
        data: [props.data, props.data1],
        backgroundColor: ["#36a2eb", "#ffce56"],
        hoverBackgroundColor: ["#36a2eb", "#ffce56"],
      },
    ],
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const lineData = {
    labels: months,
    datasets: [
      {
        label: "Completed Tasks",
        data: [5, 9, 1, 8, 3, 4, 6, 2, 12, 7, 9, 4],
        borderColor: "#3e95cd",
      },
      {
        label: "Pending Tasks",
        data: [12, 19, 3, 5, 2, 3, 7, 8, 10, 15, 11, 6],
        borderColor: "#ffcc00",
      },
    ],
  };

  const options = {
    plugins: {},
  };

  return (
    <Col md={props.size} >
      <div className="activity-card">
        <h2>{props.content}</h2>

        {props.type == "pie" ? (
          <Pie data={pieData} options={options}></Pie>
        ) : (
          <Line data={lineData} options={options}></Line>
        )}
      </div>
    </Col>
  );
};

export default ActivityCard;
