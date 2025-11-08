import { extend } from "lodash";
import Tournaments from "../../models/tournament";

const ListTournament = async ({ search }) => {
  const filter = {};
  if (search) {
    extend(filter, {
      name: { $regex: `.*${search}.*` },
    });
  }
  const tournaments = await Tournaments.find(filter);
  return {
    tournaments,
  };
};

export default ListTournament;
