import React from "react";
import PropTypes from "prop-types";
import { Link, NavLink, useMatch, useNavigate } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  Avatar,
  Button,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import { useMaterialTailwindController, setOpenSidenav } from "../../context";

export function Sidenav({ brandImg, brandName, routes }) {
  const navigate = useNavigate();
  const [controller, dispatch] = useMaterialTailwindController();
  const matchUrl = useMatch("/home");
  const { sidenavColor, sidenavType, openSidenav } = controller;
  const sidenavTypes = {
    dark: "",
    white: "",
    transparent: "bg-transparent border-none shadow-none",
  };

  const handleClick = () => {
    if (!matchUrl) {
      navigate("home");
    }
  };

  return (
    <aside
      className={`border-none bg-transparent shadow-none ${
        openSidenav ? "translate-x-0" : "-translate-x-80"
      } fixed inset-0 z-50 my-4 ml-4 flex h-[calc(100vh-32px)] w-72 flex-col rounded-3xl transition-transform duration-300 xl:translate-x-0`}
      style={{ background: "transparent", boxShadow: "none" }}
    >
      <div
        className={`relative border-b ${
          sidenavType === "dark" ? "border-white/20" : "border-blue-gray-50"
        }`}
      >
        <div
          onClick={handleClick}
          className={`flex flex-row items-center gap-4 py-6 px-8 ${
            matchUrl ? "cursor-default" : "cursor-pointer hover:opacity-90"
          } transition`}
        >
          <img
            src="/img/main_logo.png"
            alt="Main Logo"
            className="h-20 w-20 rounded-lg object-contain"
          />
          <div className="flex flex-col items-start justify-center">
            <Typography
              variant="h6"
              color="white"
              className="font-bold text-white"
            >
              {brandName}
            </Typography>
            {/* <Typography variant="h6" color="white" className="text-white">
              Karate Refereeing & Management System
            </Typography> */}
          </div>
        </div>

        <IconButton
          variant="text"
          color="white"
          size="sm"
          ripple={false}
          className="absolute right-0 top-0 grid rounded-br-none rounded-tl-none xl:hidden"
          onClick={() => setOpenSidenav(dispatch, false)}
        >
          <XMarkIcon strokeWidth={2.5} className="h-5 w-5 text-white" />
        </IconButton>
      </div>
      <div className="m-4">
        {routes
          .filter((idx) => idx.layout === "dashboard")
          .map(({ layout, title, pages }, key) => (
            <ul key={key} className="mb-4 flex flex-col gap-1">
              {title && (
                <li className="mx-3.5 mt-4 mb-2">
                  <Typography
                    variant="small"
                    color={sidenavType === "dark" ? "white" : "blue-gray"}
                    className="font-black uppercase opacity-75"
                  >
                    {title}
                  </Typography>
                </li>
              )}
              {pages.map(({ icon, name, path }) => (
                <li key={name}>
                  <NavLink to={`/${layout}${path}`}>
                    {({ isActive }) => (
                      <div
                        className={`my-2 flex cursor-pointer items-center gap-4 rounded-xl px-6 py-3 transition-all duration-200 ${
                          isActive ? "bg-white/10" : "hover:bg-white/5"
                        }`}
                        style={{
                          fontWeight: isActive ? 600 : 400,
                          fontSize: "1.1rem",
                        }}
                      >
                        <span
                          className={`text-[28px] ${
                            isActive ? "text-white" : "text-blue-gray-400"
                          }`}
                        >
                          {icon}
                        </span>
                        <span
                          className={`ml-2 capitalize ${
                            isActive ? "text-white" : "text-blue-gray-300"
                          }`}
                        >
                          {name}
                        </span>
                      </div>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </aside>
  );
}

Sidenav.defaultProps = {
  brandImg: "/img/main.jpeg",
  brandName: "KRMS",
};

Sidenav.propTypes = {
  brandImg: PropTypes.string,
  brandName: PropTypes.string,
  routes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

Sidenav.displayName = "/src/widgets/layout/sidnave.jsx";

export default Sidenav;
