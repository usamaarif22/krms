import React from "react";
import { Routes, Route } from "react-router-dom";
import { Cog6ToothIcon } from "@heroicons/react/24/solid";
import { IconButton } from "@material-tailwind/react";
import {
  Sidenav,
  DashboardNavbar,
  Configurator,
  Footer,
} from "../widgets/layout";
import routes from "../routes";
import { useMaterialTailwindController, setOpenConfigurator } from "../context";

export function Dashboard() {
  const [controller, dispatch] = useMaterialTailwindController();
  const { sidenavType } = controller;
  // Force sidenavType to transparent for sidebar background
  controller.sidenavType = "transparent";

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <img 
        src="/img/Background.png"
        alt="background"
        className="fixed top-0 left-0 w-full h-full z-0"
        style={{ objectFit: 'fill', minHeight: '100vh', minWidth: '100vw' }}
      />
      <div className="relative z-10 min-h-screen">
        <Sidenav
          routes={routes}
          brandImg={
            sidenavType === "dark" ? "/img/main.jpeg" : "/img/main.jpeg"
          }
        />
        <div className="p-4 xl:ml-80">
          <DashboardNavbar />
          <Configurator />
          <IconButton
            size="lg"
            color="white"
            className="fixed bottom-8 right-8 z-40 rounded-full shadow-blue-gray-900/10"
            ripple={false}
            onClick={() => setOpenConfigurator(dispatch, true)}
          >
            <Cog6ToothIcon className="h-5 w-5" />
          </IconButton>
          <Routes>
            {routes.map(
              ({ layout, pages }) =>
                layout === "dashboard" &&
                pages.map(({ path, element }) => (
                  <Route exact path={path} element={element} key={path} />
                ))
            )}
          </Routes>
          <div className="text-blue-gray-600">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}

Dashboard.displayName = "/src/layout/dashboard.jsx";

export default Dashboard;
