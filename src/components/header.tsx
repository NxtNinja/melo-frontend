"use client";

import { usePathname } from "next/navigation";
import React from "react";

const Header = () => {
  const pathname = usePathname();
  let heading;

  if (pathname === "/") {
    heading = "Feed";
  } else if (pathname === "/explore") {
    heading = "Explore";
  } else if (pathname === "/settings") {
    heading = "Settings";
  } else if (pathname === "/profile") {
    heading = "Profile";
  }
  return <div className="text-xl font-medium">{heading}</div>;
};

export default Header;
