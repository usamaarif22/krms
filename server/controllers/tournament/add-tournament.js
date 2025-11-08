import XLSX from "xlsx";
import Tournaments from "../../models/tournament";
import Players from "../../models/player";
import { throwError } from "../../utils/error-msg";

const REQUIRED_HEADERS = [
  "Registration No",
  "Name",
  "Date of Birth",
  "CNIC / B.Form No",
  "City",
  "Province",
  "Club Name",
  "Gender",
  "Weight",
  "Fight Category",
];

const AddTournament = async (req, res) => {
  const { name, genders, fightStyle } = req.body;

  if (!name || !genders || !fightStyle)
    throw throwError("Please provide complete tournament details.", 400);

  if (!req.file) throw throwError("File is required.", 400);

  // ✅ Read Excel Buffer
  const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet);

  // ✅ Validate Headers
  const sheetHeaders = XLSX.utils.sheet_to_json(sheet, { header: 1 })[0] || [];
  const missingHeaders = REQUIRED_HEADERS.filter(
    (h) => !sheetHeaders.includes(h)
  );
  if (missingHeaders.length)
    throw throwError(`Missing Headers: ${missingHeaders.join(", ")}`, 400);

  // ✅ Check Tournament Exists
  let tournament = await Tournaments.findOne({ name });
  if (tournament) throw throwError("Tournament already exists.", 400);

  // ✅ Create Tournament
  tournament = await Tournaments.create({
    name,
    genders,
    fightStyle,
    tournament_level: "FEDERATION",
  });

  const notMatchedPlayers = [];

  for (const row of rows) {
    const data = mapRowToCamelCase(row);

    // Only keep required headers
    const playerData = {};
    for (const header of REQUIRED_HEADERS) {
      const camelKey = toCamel(header);
      playerData[camelKey] = data[camelKey] || "";
    }

    // Handle fightStyle per player
    let playerFightStyle = playerData.fightStyle
      ? playerData.fightStyle.split(",").map((s) => s.trim().toLowerCase())
      : [];

    if (fightStyle.toLowerCase() !== "both") {
      playerFightStyle = playerFightStyle.filter(
        (style) => style === fightStyle.toLowerCase()
      );
    }

    // ✅ Update or Track Missing Players
    const player = await Players.findOne({
      registrationNo: playerData.registrationNo,
    });

    if (player) {
      await Players.updateOne(
        { registrationNo: playerData.registrationNo },
        {
          $addToSet: {
            tournaments: {
              tournamentId: tournament._id,
              weight: playerData.weight,
              fightStyle: playerFightStyle,
            },
          },
        }
      );
    } else {
      notMatchedPlayers.push(playerData);
    }
  }

  return {
    message: "Tournament Created Successfully!",
    tournamentId: tournament._id,
    misMatchPlayers: notMatchedPlayers,
  };
};

// ✅ Utility — Convert Header to camelCase
const toCamel = (header) => {
  if (header === "CNIC / B.Form No") return "cnic";
  if (header === "Fight Category") return "fightStyle";
  return header
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .replace(/\s+(.)/g, (_, c) => c.toUpperCase())
    .replace(/\s/g, "")
    .replace(/^./, (c) => c.toLowerCase());
};

// ✅ Utility — Convert Row Keys to camelCase
const mapRowToCamelCase = (row) => {
  const newRow = {};
  Object.entries(row).forEach(([key, value]) => {
    newRow[toCamel(key)] = value;
  });
  return newRow;
};
export default AddTournament;
