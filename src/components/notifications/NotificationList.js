"use client";
import React, { useEffect, useState } from "react";
import "./Notifications.css";
import MainTable from "../global/table/MainTable";
import { getAllTasks } from "@/services/tasks";
import { formatDate } from "@/helpers/formatDate";
import { getAllNotifications } from "@/services/notifications";

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);


  //getNotifications
  const getNotifications = async () => {
    const data = await getAllNotifications();
    if (data.isSuccess == true) {
      setNotifications(data.notifications);

    }
  };

  useEffect(() => {
    getNotifications();
  }, []);

  const columns = [
    {
      dataField: "title",
      text: "Title",
      searchable: true,
    },
    {
      dataField: "description",
      text: "Description",
      searchable: false,
    },

    {
      dataField: "createdAt",
      text: "Created At",
      searchable: false,
      formatter: (cellContent, row) => formatDate(cellContent),

    }
  ];



  return (
    <>
      <div className="notifications">
        <MainTable sizePerPage={10} data={notifications} columns={columns} />
      </div>
    </>
  );
};

export default NotificationList;
