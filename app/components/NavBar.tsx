"use client";
import Image from "next/image";
import HoverNavbarText from "./HoverNavbarText";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useState } from "react";
import myData from "../store";
import { Slide } from "@mui/material";

export default function NavBar() {
  const [active, setActive] = useState("");
  const menuTitle: string[] = ["Home", "About", "Services", "FAQ"];
  const { theme, updateTheme } = myData();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div
      className={`w-[80%] md:w-[572px] h-[66px]  border border-outline rounded-2xl mt-8 p-2 flex justify-between items-center  fixed left-1/2 top-8 -translate-1/2 z-[1000] backdrop-blur-xs ${theme ? "bg-navbar-light text-black" : "bg-navbar-dark text-white"} `}
    >
      {/* left */}
      <div >
        <div className="relative w-[61px] h-[47px] rounded-xl overflow-hidden cursor-pointer">
          <Image
            src="/images/parsa.png"
            alt="parsa dehghan"
            fill
            objectFit="cover"
          />
        </div>
      </div>

      {/* center */}
      <div className="md:flex gap-2 w-[50%] h-fit hidden">
        {menuTitle.map((val, i) => {
          return (
            <div
              key={val + i}
              className={`rounded-md ${active === val ? "bg-navbar-active" : null} `}
              onClick={() => setActive(val)}
            >
              <HoverNavbarText text={val} />
            </div>
          );
        })}
      </div>

      {/* right */}
      <div className="flex items-center gap-2">
        {/* dark light icon */}
        <div
          onClick={() => updateTheme(!theme)}
          className={`w-8 h-8 rounded-full border  flex justify-center items-center overflow-hidden ${theme ? "border-icon-border-light" : "border-icon-border-dark "}`}
        >
          {theme ? (
            <Slide
              key="dark"
              direction="up"
              in={true}
              mountOnEnter
              unmountOnExit
              timeout={300}
            >
              <NightsStayIcon
                sx={{
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                  color: theme ? "black" : "white",
                }}
              />
            </Slide>
          ) : (
            <Slide
              key="light"
              direction="down"
              in={true}
              mountOnEnter
              unmountOnExit
              timeout={300}
            >
              <LightModeIcon
                sx={{
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                  color: theme ? "black" : "white",
                }}
              />
            </Slide>
          )}
        </div>
        {/* contact */}
        <div className="w-[91px] h-[32px] border-2 border-brand-border bg-brand rounded-md flex justify-center items-center overflow-hidden shadow-lg shadow-blue-500/30 cursor-pointer hover:scale-95 duration-300 text-white">
          <HoverNavbarText text="CONTACT" />
        </div>

        {/* menu humburger in menu  */}
        <div
          className={`w-8 h-8 rounded-md border  flex justify-center items-center md:hidden cursor-pointer ${theme ? "border-icon-border-light" : "border-icon-border-dark "} `}
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
        >
          <MenuIcon
            sx={{
              width: "20px",
              height: "20px",
              color: theme ? "black" : "white",
            }}
          />
        </div>
      </div>

      {/* menu mobile */}
      <div
        className={`absolute left-0 top-20  z-50 w-full duration-700 rounded-2xl backdrop-blur-xs   ${theme ? "bg-navbar-light text-black" : "bg-navbar-dark text-white"} ${menuOpen ? "h-[300px] border border-outline " : "h-[0px] "} `}
      ></div>
    </div>
  );
}
