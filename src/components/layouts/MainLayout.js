"use client";
import React from "react";
import Sidebar from "../global/sidebar/Sidebar";
import MainContent from "../global/mainContent/MainContent";

const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Sidebar></Sidebar>
      <MainContent>{children}</MainContent>
    </div>
  );
};

export default MainLayout;
