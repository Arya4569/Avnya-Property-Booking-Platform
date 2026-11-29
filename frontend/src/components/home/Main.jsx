import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import MobileBottomNav from "../common/MobileBottomNav";

const Main = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default Main;
