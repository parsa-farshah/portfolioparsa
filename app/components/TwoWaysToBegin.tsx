"use client";
import React from "react";
import { Carattere } from "next/font/google";
import myData from "../store";
import LineRow from "./LineRow";
import { TabsDemo } from "./TabsDemo";

const carattere = Carattere({
  subsets: ["latin"],
  weight: ["400"],
});

const TwoWaysToBegin = () => {
  const { theme } = myData();
  return (
    <div className="py-20">
      <LineRow />
      <h4
        className={`text-2xl sm:text-4xl md:text-5xl flex justify-center py-20 ${
          theme ? "text-heading-light" : "text-heading-dark"
        }`}
      >
        Ways to Work{" "}
        <span className={`px-3 ${carattere.className}`}>Together</span>{" "}
      </h4>
      <TabsDemo />
      <div className="mt-20">
        <LineRow />
      </div>
    </div>
  );
};

export default TwoWaysToBegin;
