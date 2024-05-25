"use client";
import { getTokenFromCookie } from "@/helpers/getCookie";
import { getTaskMessages } from "@/services/messages";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";

const TaskMessage = (props) => {


  const token = getTokenFromCookie();
  const user = jwtDecode(token);

  const getShortName = (name) => {
    const names = name.split(' ')
    const firstWords = names.map(word => word[0])
    return firstWords
   }

  return (
    <>
      <div className="text-message title">
        <div className="text-message-description">
          {props.taskDetail.description || <Skeleton/>}
        </div>
      </div>

      {props.messages.map((item) => {
        return (
          <div key={item._id}
            className={
              "text-message " +
              (user.id === item.senderId ? "right" : "")
            }
          >
            <div className="text-message-icon">{
              getShortName(item.senderFullname)
            }</div>
            <div className="text-message-description">
              <h2>{item.senderFullname}</h2>
              {item.message}
            </div>
            <div className="text-message-date">22.10.2024</div>
          </div>
        );
      })}
    </>
  );
};

export default TaskMessage;
