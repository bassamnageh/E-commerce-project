import React from "react";
import MyNavbar from "./MyNavbar.jsx";

export default function Layout({ children }) {
  return (
    <>
      <MyNavbar />
      <div className="container">{children}</div>
    </>
  );
}
