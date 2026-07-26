// Store all players
const players = {};

/**
 * Add a new player to the game
 * @param {Object} player - Player object with x, y, score, id properties
 * @returns {Object} Updated player object with socket id attached
 */
const playerJoin = (player) => {
  player.id = player.id;
  players[player.id] = player;
  return player;
};

/**
 * Get all current players
 * @returns {Array} Array of all player objects
 */
const getPlayers = () => {
  return Object.values(players);
};

/**
 * Remove a player from the game
 * @param {String} id - Player socket ID
 * @returns {Object} Removed player object
 */
const playerLeave = (id) => {
  const player = players[id];
  delete players[id];
  return player;
};

/**
 * Update a player's state
 * @param {Object} player - Updated player object
 * @returns {Object} Updated player object
 */
const setPlayerState = (player) => {
  if (players[player.id]) {
    players[player.id] = player;
  }
  return player;
};

module.exports = {
  playerJoin,
  getPlayers,
  playerLeave,
  setPlayerState,
};
