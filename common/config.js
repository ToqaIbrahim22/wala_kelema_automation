// Test data for the whole suite. Edit this file, not the flows.
// Kept in JS (not -e flags) so Arabic values reach Maestro intact on Windows.
output.cfg = {
  // Google account already added on the phone (Settings > Accounts)
  googleAccount: 'player@example.com',

  // Admin Game Settings: "عدد القدرات" per team (3)
  hintsPerTeam: 3,

  // New game
  // Categories to try, in the order they appear on screen. The flows never force these:
  // a package of N games holds up to N categories, and categories picked in an earlier game
  // stay saved in that package. If the package already has categories ticked, the flows keep them.
  // If none is ticked, they tick the first one in this list that is not locked.
  categories: ['جغرافيا', 'تاريخ', 'رياضة', 'أفلام', 'علوم', 'موسيقى', 'أدب وشعر', 'اقتصاد'],
  gameName: 'QA Maestro',
  team1: 'QA Falcons',     // ASCII on purpose - see README "Arabic typing"
  team2: 'QA Eagles',
  onUnfinishedGame: 'new', // new | continue

  // Account
  newName: 'QA Maestro',

  // Store
  packageName: 'لعبة واحدة',

  // Tournament
  tournamentName: 'QA Maestro Cup',
  t1: 'QA Lions',
  t2: 'QA Wolves',
  t3: 'QA Hawks',
  t4: 'QA Tigers',
  onUnfinishedTournament: 'new' // new | continue
};
