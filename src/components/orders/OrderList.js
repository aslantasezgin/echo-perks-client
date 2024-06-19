"use client";
import React, { useEffect, useState } from "react";
import "./Orders.css";
import MainTable from "../global/table/MainTable";
import { getAllTasks } from "@/services/tasks";
import { formatDate } from "@/helpers/formatDate";
import { getAllNotifications } from "@/services/notifications";
import { getAllOrders } from "@/services/orders";
import { Eye } from "react-bootstrap-icons";
import OrderDetail from "./OrderDetail";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  //getOrders
  const getOrders = async () => {
    const data = await getAllOrders();
    if (data.isSuccess == true) {
      setOrders(data.orders);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const columns = [
    {
      dataField: "user[0].fullname",
      text: "User Name",
      searchable: true,
    },
    {
      dataField: "user[0].email",
      text: "User Mail",
      searchable: true,
    },
    {
      dataField: "orderProduct[0].title",
      text: "Reward",
      searchable: false,
    },
    {
      dataField: "orderPrice",
      text: "Price",
      searchable: false,
    },

    {
      dataField: "orderDate",
      text: "Order Date",
      searchable: false,
      formatter: (cellContent, row) => formatDate(cellContent),
    },
    {
      dataField: "orderStatus",
      text: "Statu",
      searchable: false,
      formatter: (cellContent, row) => {
        if (cellContent == 0) {
          return <div className="order-btn pending">Pending</div>;
        } else if (cellContent == 1) {
          return <div className="order-btn accepted">Accepted</div>;
        } else if (cellContent == 2) {
          return <div className="order-btn rejected">Rejected</div>;
        }
      },
    },
    
    {
        dataField: "actions",
        text: "Actions",
        formatter: (cellContent, row) => (
          <div className="row-buttons">
            <button
              className="edit-row"
              onClick={() => {
                handleShow();
                setOrderId(row._id);
              }}
            >
              <Eye />
            </button>

          </div>
        ),
        searchable: false,
      },
  ];

  return (
    <>
      <div className="orders">
        <MainTable sizePerPage={10} data={orders} columns={columns} />
        <OrderDetail
        show={show}
        onHide={() => handleClose()}
        orderId={orderId}
        getOrders={getOrders}
      />
      </div>
    </>
  );
};

export default OrderList;
