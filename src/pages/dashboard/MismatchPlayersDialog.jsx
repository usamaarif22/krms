import React from "react";
import { CardBody, Typography } from "@material-tailwind/react";
import AppDialog from "@/widgets/layout/AppDialog";
import { REQUIRED_HEADERS } from "@/utils/constants";
import { useSelector } from "react-redux";

const MismatchPlayersDialog = ({ onClose = () => {} }) => {
  const { mismatchPlayers } = useSelector((store) => store.tournament);
  console.log("misMatchPlayers", mismatchPlayers);

  return (
    <AppDialog onClose={onClose} title="Mismatch Players">
      <CardBody className="flex max-h-[80vh] flex-col px-0 py-0">
        {/* Shared scroll wrapper */}
        <div className="flex-1 overflow-auto">
          <div className="w-max">
            {/* Header Row */}
            <div className="sticky top-0 z-10 grid grid-cols-10 gap-6 bg-gray-100 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-gray-700">
              {REQUIRED_HEADERS.map((head) => (
                <div key={head} className="whitespace-nowrap">
                  {head}
                </div>
              ))}
            </div>

            {/* Data Rows */}
            {mismatchPlayers?.length > 0 ? (
              mismatchPlayers.map((player, index) => (
                <div
                  key={index}
                  className="grid grid-cols-10 items-center gap-6 border-b border-gray-100 px-8 py-3 text-sm text-gray-800 transition-colors hover:bg-gray-50"
                >
                  <div>{player.registrationNo || "-"}</div>
                  <div>{player.name || "-"}</div>
                  <div>{player.dateOfBirth || "-"}</div>
                  <div>{player.cnic || "-"}</div>
                  <div>{player.city || "-"}</div>
                  <div>{player.province || "-"}</div>
                  <div>{player.clubName || "-"}</div>
                  <div>{player.gender || "-"}</div>
                  <div>{player.weight || "-"}</div>
                  <div>{player.fightStyle || "-"}</div>
                </div>
              ))
            ) : (
              <div className="flex justify-center py-6">
                <Typography variant="small" color="gray">
                  No mismatch players found
                </Typography>
              </div>
            )}
          </div>
        </div>
      </CardBody>
    </AppDialog>
  );
};

export default MismatchPlayersDialog;
