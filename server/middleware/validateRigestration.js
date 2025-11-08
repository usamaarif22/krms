const VALID_EVENTS = new Set([
  'individualKata',
  'teamKata',
  'individualKumite',
  'teamKumite'
]);

function validateRegistration(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  const teamName = payload.teamName;
  const players = Array.isArray(payload.players) ? payload.players : [];
  const teamKumiteList = Array.isArray(payload.teamKumiteList)
    ? payload.teamKumiteList
    : [];

  // Basic shapes
  if (!teamName) errors.push('teamName is required');
  if (players.length === 0) errors.push('players array is required and cannot be empty');

  // Map by player name for lookups
  const playersByName = new Map();
  for (const p of players) {
    if (!p || !p.name) {
      errors.push('each player must have a name');
      continue;
    }
    playersByName.set(p.name, p);
  }

  // 1) Max 1 player per team in Individual Kata
  const individualKataPlayers = players.filter(p => Array.isArray(p.events) && p.events.includes('individualKata'));
  if (individualKataPlayers.length > 1) {
    errors.push('Max 1 player per team may register for Individual Kata');
  }

  // 2) Team Kata: 3 required + 1 optional reserve
  const teamKataPlayers = players.filter(p => Array.isArray(p.events) && p.events.includes('teamKata'));
  if (teamKataPlayers.length < 3) errors.push('Team Kata requires at least 3 players');
  if (teamKataPlayers.length > 4) errors.push('Team Kata allows at most 4 players (3 + optional reserve)');

  // 3) Individual Kumite: 1 player per weight category per team
  // Build map weightCategory -> count
  const weightCount = new Map();
  for (const p of players) {
    if (p.weightCategory && Array.isArray(p.events) && p.events.includes('individualKumite')) {
      const w = String(p.weightCategory);
      weightCount.set(w, (weightCount.get(w) || 0) + 1);
      if (weightCount.get(w) > 1) {
        errors.push(`Multiple players in team registered for individual kumite in weight category "${w}"`);
      }
    }
  }

  // 4) No duplicate weight category participation for an individual & single weight per player
  for (const p of players) {
    if (Array.isArray(p.weightCategory) && p.weightCategory.length > 1) {
      errors.push(`Player "${p.name}" must have only one weight category`);
    }
  }

  // 5) Team Kumite players must be listed before tournament start (we enforce they are provided now)
  if (teamKumiteList.length < 3 || teamKumiteList.length > 5) {
    errors.push('Team Kumite participant list must include between 3 and 5 players');
  } else {
    // ensure each listed participant either exists in players list OR is allowed (requirement allows players who did not play previous events)
    for (const pname of teamKumiteList) {
      if (!playersByName.has(pname)) {
        // allowed, but ensure the payload includes them in team registration or elsewhere
        // Here we only warn; if you require them to appear in players[], change to an error.
        // errors.push(`Team Kumite participant "${pname}" is not in the players list`);
      }
    }
  }

  // 6) Max 4 total event participations per player
  for (const p of players) {
    const events = Array.isArray(p.events) ? p.events : [];
    for (const ev of events) {
      if (!VALID_EVENTS.has(ev)) {
        errors.push(`Unknown event "${ev}" for player "${p.name}"`);
      }
    }
    if (events.length > 4) {
      errors.push(`Player "${p.name}" cannot participate in more than 4 events`);
    }

    // 7) A player cannot participate in multiple team events of the same type
    const teamEvents = events.filter(e => e === 'teamKata' || e === 'teamKumite');
    // dedupe teamEvents entries
    const distinctTeamEvents = new Set(teamEvents);
    if (teamEvents.length !== distinctTeamEvents.size) {
      errors.push(`Player "${p.name}" appears multiple times for the same team event type`);
    }
  }

  // 8) Only one (1) player from each team can participate in any specific event category (applies to individual events)
  // individualKata already checked. For individualKumite, ensure per-weight unique — covered.
  // If any other single-player-per-team event is added, check similarly.

  if (errors.length) {
    return res.status(400).json({ ok: false, errors });
  }

  // attach normalized data for downstream handlers
  req.validatedRegistration = {
    teamName,
    players,
    teamKumiteList
  };

  return next();
}

module.exports = { validateRegistration };