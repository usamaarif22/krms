import { GetTournament } from "@/redux/slices/tournament-slice";
import store from "@/redux/store"; // <-- default import

export const getTournaments = (search = "") => {
  const state = store.getState();
  console.log("Fetching tournaments with search:", search, state.tournament);

  if (!state.tournament?.tournaments?.length) {
    store.dispatch(GetTournament(search));
  }
};
