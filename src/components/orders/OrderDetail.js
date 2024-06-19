"use client";
import React, { useEffect, useState } from "react";
import MainModal from "../global/modal/MainModal";
import "./Orders.css";
import { getUserDetail } from "@/services/user";
import { formatDate } from "@/helpers/formatDate";
import { acceptOrder, getOrderDetail, rejectOrder } from "@/services/orders";
import Link from "next/link";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import BaseLoader from "../loader/baseLoader";

const OrderDetail = (props) => {
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getOrder = async (id) => {
    setIsLoading(true);
    const data = await getOrderDetail(id);
    if (data.isSuccess == true) {
      setOrder(data.orders);
      console.log(data.orders);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (props.show && props.orderId) {
      getOrder(props.orderId);
    }
  }, [props.show, props.orderId]);

  const setAcceptOrder = async (id) => {
    try {
      setIsLoading(true);
      const result = await acceptOrder(id);
      console.log(result);
      if (result.isSuccess) {
        toast.success(result.message);
        props.getOrders();
        setIsLoading(false);
        Swal.close();
        props.onHide();

      } else {
        toast.error(result.data.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while deleting the reward.");
    }
  };

  const acceptOrderSwal = (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are accept the order",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await setAcceptOrder(id);
        } catch (error) {
          console.error(error);
          toast.error("An error occurred while buying the reward.");
        }
      }
    });
  };

  const setRejectOrder = async (id) => {
    try {
      setIsLoading(true);
      const result = await rejectOrder(id);
      if (result.isSuccess) {
        toast.success(result.message);
        setIsLoading(false);
        props.getOrders();
        Swal.close();
        props.onHide();

      } else {
        toast.error(result.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while deleting the reward.");
    }
  };

  const rejectOrderSwal = (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You are reject the order",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await setRejectOrder(id);
        } catch (error) {
          console.error(error);
          toast.error("An error occurred while buying the reward.");
        }
      }
    });
  };

  return (
    <MainModal {...props} buttonText={"Close"}>
            {isLoading ? <BaseLoader /> : ""}

      {order != null ? (
        <>
          <div className="order-detail">
            <ul>
              <li>
                <b>Fullname:</b>
                {order.user[0].fullname}
              </li>
              <li>
                <b>Email:</b>
                {order.user[0].email}
              </li>
              <li>
                <b>Country: </b>
                {order.user[0].country}
              </li>
              <li>
                <b>City:</b>
                {order.user[0].city}
              </li>
              <li>
                <b>Address:</b>
                {order.user[0].address}
              </li>
            </ul>
          </div>
          <div className="order-product">
            <ul>
              <li>
                <img src={order.orderProduct[0].img}></img>
              </li>
              <li>{order.orderProduct[0].title}</li>
              <li>{order.orderProduct[0].price} Point</li>
              <li>
                <Link
                  target="_blank"
                  className="detail-btn"
                  href={"/rewards/rewards-detail/" + order.orderProduct[0].slug}
                >
                  Reward Detail
                </Link>{" "}
              </li>
            </ul>
          </div>

          {order.orderStatus == 0 ? (
            <div className="order-buttons">
              <button
                className="accept-btn"
                type="button"
                onClick={() => {
                  acceptOrderSwal(props.orderId);
                }}
              >
                Accept Order
              </button>
              <button
                className="reject-btn"
                type="button"
                onClick={() => {
                  rejectOrderSwal(props.orderId);
                }}
              >
                Reject Order
              </button>
            </div>
          ) : (
            ``
          )}
        </>
      ) : (
        ``
      )}
    </MainModal>
  );
};

export default OrderDetail;
