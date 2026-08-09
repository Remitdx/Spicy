export const initialData = {
  gameState: {
    turn: 0,
  },
  stats: {
    level: 1,
    force: 5,
    magic: 1,
    armor: 3,
    resistance: 1,
  },
  resources: {
    skillPoints: 15,
    woods: 4,
    rocks: 2,
    iron: 3,
    bronze: 0,
    silver: 0,
    or: 0,
  },
  achievements: {
    winGame: false,
    foundAllResources: false,
    discoverAllRecipes: false,
    allSecretsOfTavern: false,
    allSecretsOfPlace: false,
    allSecretsOfChurch: false,
    allSecretsOfLibrary: false,
    allSecretsOfForge: false,
  },
  peopleFound: {
    librarian: false,
    squire: false,
    orphan: false,
  },
};
