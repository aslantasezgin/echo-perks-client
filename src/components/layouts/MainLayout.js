"use client";
import React, { useEffect } from "react";
import Sidebar from "../global/sidebar/Sidebar";
import MainContent from "../global/mainContent/MainContent";
import { getTokenFromCookie } from "@/helpers/getCookie";
import { useRouter } from "next/navigation";

const MainLayout = ({ children }) => {
  const router = useRouter();

  const token = getTokenFromCookie();

  if (token == null || token == "undefined" || token == undefined) {
    router.push("/login");
  } else {
    return (
      <div className="main-layout">
        <Sidebar></Sidebar>
        <MainContent>{children}</MainContent>
      </div>
    );
  }
};

export default MainLayout;
