import React, { useEffect, useState } from "react";
import {
  Typography,
  Card,
  CardBody,
  Button,
  CardFooter,
  Tooltip,
} from "@material-tailwind/react";
import AddTornementDialog from "./addTornementDialog";
import { useDispatch, useSelector } from "react-redux";
import { getTournaments } from "./apiCalls";
import MismatchPlayersDialog from "./MismatchPlayersDialog";
import { SetTournamentState } from "@/redux/slices/tournament-slice";
import { FIGHT_STYLE_OPTIONS } from "@/utils/constants";

export function Home() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen((cur) => !cur);
  const { tournaments, openMismatchPlayersModal } = useSelector(
    (store) => store.tournament
  );

  useEffect(() => {
    getTournaments();
  }, []);
  return (
    <div className="mt-12 min-h-screen">
      <div className="mb-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card
          className="overflow-hidden rounded-2xl shadow-lg xl:col-span-3"
          style={{ backgroundColor: "#263238" }}
        >
          <CardBody className="px-0 pt-0 pb-2">
            <div className="bg-darkslategray-200 flex flex-col items-center justify-between gap-6 rounded-[28px] py-6 px-4 text-[28px] md:flex-row md:px-8 md:text-[32px]">
              <div className="flex w-full flex-1 flex-col items-start justify-center gap-8 md:w-auto">
                <div>
                  <b className="mb-2 block text-2xl font-bold text-white [background:linear-gradient(90.58deg,_#fff,_#dbe6ff)] [-webkit-background-clip:text] md:text-3xl lg:text-4xl">
                    Create New Tournaments
                  </b>
                </div>
                <div className="mb-4 w-full max-w-md text-base leading-relaxed text-white/90 md:text-lg">
                  <p className="m-0">
                    For creating the Tournament of the respected event or
                    organization!
                  </p>
                  <p className="m-0">
                    By purchasing this account, special features will be
                    activated for you that you will be amazed to see!
                  </p>
                </div>
                <div className="flex w-full flex-col gap-4 sm:flex-row">
                  <Button
                    variant="outlined"
                    size="sm"
                    color="red"
                    onClick={handleOpen}
                    className="w-full sm:w-auto"
                  >
                    New Tournament
                  </Button>
                  <Button
                    variant="outlined"
                    size="sm"
                    color="blue"
                    className="w-full sm:w-auto"
                  >
                    View features
                  </Button>
                </div>
              </div>
              <div className="mt-6 flex w-full flex-1 items-center justify-center md:mt-0 md:w-auto">
                <img
                  className="border-black-600 w-full max-w-xs rounded-lg border-2 border-solid bg-blue-500 object-cover md:max-w-md lg:max-w-lg"
                  alt=""
                  src="/img/karate.jpg"
                />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      {/* <div className="mt-6 grid  gap-12 md:grid-cols-2 xl:grid-cols-3">
        {projectsData.map(  
          ({ img, title, description, tag, route, members }) => (
            <Card key={title} color="transparent"  >
              <CardBody className="py-0 px-1">
                <Typography
                  variant="small"
                  className="font-normal text-blue-gray-500"
                >
                  Tournament 
                </Typography>
                <Typography
                  variant="h5"
                  color="blue-gray"
                  className="mt-1 mb-2"
                >
                  Al-KAbir Punjab Karate League 
                </Typography>
                <Typography
                  variant="small"
                  className="font-normal text-blue-gray-500"
                >
                  25-03-2023 | Punjab
                </Typography>
              </CardBody>
              <CardFooter className="mt-6 flex items-center justify-between py-0 px-1">
                  <Button variant="outlined" size="sm">
                    Results
                  </Button>
              </CardFooter>
              
            </Card>
          )
        )}
      </div> */}
      <div className="container mx-auto mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tournaments?.length === 0 ? (
          <Typography
            variant="h5"
            color="blue-gray"
            className="col-span-full mb-1"
          >
            No Tournament Found
          </Typography>
        ) : (
          tournaments?.slice(0, 3).map(({ name, fightStyle }, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-xl border border-blue-gray-600 bg-white/5 p-6 shadow-md transition duration-300 ease-in-out hover:scale-105"
            >
              <CardBody className="py-0 px-1">
                <Typography
                  variant="small"
                  className="font-normal text-blue-gray-400"
                >
                  Tournament
                </Typography>
                <Typography
                  variant="h5"
                  color="blue-gray"
                  className="mt-1 mb-2 text-white"
                >
                  {name}
                </Typography>
                <Typography
                  variant="small"
                  className="font-normal text-blue-gray-400"
                >
                  {FIGHT_STYLE_OPTIONS[fightStyle]?.label}
                </Typography>
              </CardBody>
              <CardFooter className="mt-6 flex items-center justify-between py-0 px-1">
                <Tooltip
                  content="View result"
                  placement="right-end"
                  color="pink"
                >
                  <Button variant="outlined" size="sm">
                    Results
                  </Button>
                </Tooltip>
              </CardFooter>
            </div>
          ))
        )}
      </div>

      {/* <div className="w-96">
              <Tabs value="app">
                <TabsHeader>
                  <Tab value="app">
                    <HomeIcon className="-mt-1  inline-block h-5 w-5" />
                    App
                    desc: `It really matters and then like it really doesn't matter.
      What matters `,
                  </Tab>
                  
                  <Tab value="message">
                    <ChatBubbleLeftEllipsisIcon className="-mt-0.5 mr-2 inline-block h-5 w-5" />
                    Message
                  </Tab>
                  <Tab value="settings">
                    <Cog6ToothIcon className="-mt-1 mr-2 inline-block h-5 w-5" />
                    Settings
                  </Tab>
                </TabsHeader>
              </Tabs>
            </div> */}
      {open && <AddTornementDialog open={open} handleOpen={handleOpen} />}
      {openMismatchPlayersModal && (
        <MismatchPlayersDialog
          onClose={() =>
            dispatch(
              SetTournamentState({
                field: "openMismatchPlayersModal",
                value: false,
              })
            )
          }
        />
      )}
    </div>
  );
}
export default Home;
