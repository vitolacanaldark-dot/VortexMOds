import { Game, Mod } from './types';

// Helper to generate a random date within the last year
const getRandomDate = () => {
  const start = new Date(2023, 0, 1);
  const end = new Date();
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString();
};

export const GAMES: Game[] = [
  { id: '1', title: 'Grand Theft Auto V', slug: 'gta-5', modCount: 15420, coverImage: 'https://picsum.photos/seed/gta5/400/600' },
  { id: '2', title: 'The Elder Scrolls V: Skyrim', slug: 'skyrim', modCount: 42300, coverImage: 'https://picsum.photos/seed/skyrim/400/600' },
  { id: '3', title: 'Cyberpunk 2077', slug: 'cyberpunk-2077', modCount: 8900, coverImage: 'https://picsum.photos/seed/cp2077/400/600' },
  { id: '4', title: 'Minecraft', slug: 'minecraft', modCount: 85000, coverImage: 'https://picsum.photos/seed/minecraft/400/600' },
  { id: '5', title: 'Fallout 4', slug: 'fallout-4', modCount: 22000, coverImage: 'https://picsum.photos/seed/fallout4/400/600' },
  { id: '6', title: 'The Witcher 3', slug: 'witcher-3', modCount: 5400, coverImage: 'https://picsum.photos/seed/witcher3/400/600' },
  { id: '7', title: 'Stardew Valley', slug: 'stardew-valley', modCount: 4300, coverImage: 'https://picsum.photos/seed/stardew/400/600' },
  { id: '8', title: 'Red Dead Redemption 2', slug: 'rdr2', modCount: 3200, coverImage: 'https://picsum.photos/seed/rdr2/400/600' },
  { id: '9', title: 'Elden Ring', slug: 'elden-ring', modCount: 4100, coverImage: 'https://picsum.photos/seed/eldenring/400/600' },
  { id: '10', title: 'The Sims 4', slug: 'sims-4', modCount: 12000, coverImage: 'https://picsum.photos/seed/sims4/400/600' },
  { id: '11', title: 'Terraria', slug: 'terraria', modCount: 6500, coverImage: 'https://picsum.photos/seed/terraria/400/600' },
  { id: '12', title: 'Baldur\'s Gate 3', slug: 'baldurs-gate-3', modCount: 2100, coverImage: 'https://picsum.photos/seed/bg3/400/600' },
  { id: '13', title: 'No Man\'s Sky', slug: 'no-mans-sky', modCount: 1500, coverImage: 'https://picsum.photos/seed/nms/400/600' },
  { id: '14', title: 'Starfield', slug: 'starfield', modCount: 3800, coverImage: 'https://picsum.photos/seed/starfield/400/600' },
  { id: '15', title: 'Valheim', slug: 'valheim', modCount: 2200, coverImage: 'https://picsum.photos/seed/valheim/400/600' },
  { id: '16', title: 'Euro Truck Simulator 2', slug: 'ets2', modCount: 9000, coverImage: 'https://picsum.photos/seed/ets2/400/600' },
  { id: '17', title: 'Assetto Corsa', slug: 'assetto-corsa', modCount: 11000, coverImage: 'https://picsum.photos/seed/ac/400/600' },
  { id: '18', title: 'Mount & Blade II: Bannerlord', slug: 'bannerlord', modCount: 1800, coverImage: 'https://picsum.photos/seed/bannerlord/400/600' },
  { id: '19', title: 'RimWorld', slug: 'rimworld', modCount: 7600, coverImage: 'https://picsum.photos/seed/rimworld/400/600' },
  { id: '20', title: 'Factorio', slug: 'factorio', modCount: 4500, coverImage: 'https://picsum.photos/seed/factorio/400/600' },
  { id: '21', title: 'Subnautica', slug: 'subnautica', modCount: 900, coverImage: 'https://picsum.photos/seed/subnautica/400/600' },
  { id: '22', title: 'Cities: Skylines', slug: 'cities-skylines', modCount: 14000, coverImage: 'https://picsum.photos/seed/cities/400/600' },
  { id: '23', title: 'Left 4 Dead 2', slug: 'l4d2', modCount: 25000, coverImage: 'https://picsum.photos/seed/l4d2/400/600' },
  { id: '24', title: 'Garry\'s Mod', slug: 'gmod', modCount: 300000, coverImage: 'https://picsum.photos/seed/gmod/400/600' },
  { id: '25', title: 'Kerbal Space Program', slug: 'ksp', modCount: 5000, coverImage: 'https://picsum.photos/seed/ksp/400/600' },
  { id: '26', title: 'XCOM 2', slug: 'xcom-2', modCount: 3200, coverImage: 'https://picsum.photos/seed/xcom2/400/600' },
  { id: '27', title: 'Dark Souls III', slug: 'dark-souls-3', modCount: 1800, coverImage: 'https://picsum.photos/seed/ds3/400/600' },
  { id: '28', title: 'Monster Hunter: World', slug: 'mhw', modCount: 2900, coverImage: 'https://picsum.photos/seed/mhw/400/600' },
  { id: '29', title: 'Resident Evil 4 Remake', slug: 're4-remake', modCount: 1200, coverImage: 'https://picsum.photos/seed/re4/400/600' },
  { id: '30', title: 'Palworld', slug: 'palworld', modCount: 800, coverImage: 'https://picsum.photos/seed/palworld/400/600' },
];

const MOCK_MOD_TITLES = [
  'Ultra Realistic Graphics', 'Infinite Money Cheat', 'New Weapons Pack', 'Custom Vehicles', 
  'Enhanced AI', 'Better UI', '4K Textures', 'Playable Characters Expansion', 
  'Physics Overhaul', 'Sound Re-design', 'Speedrunner Tools', 'Hardcore Mode'
];

// Generate fake mods for each game
const generateMods = (): Mod[] => {
  const mods: Mod[] = [];
  let modCounter = 1;

  GAMES.forEach(game => {
    // Generate 8-15 mods per game
    const numMods = Math.floor(Math.random() * 8) + 8;
    
    for (let i = 0; i < numMods; i++) {
      mods.push({
        id: `mod-${modCounter++}`,
        gameId: game.id,
        title: `${game.title} - ${MOCK_MOD_TITLES[i % MOCK_MOD_TITLES.length]}`,
        author: `Modder_${Math.floor(Math.random() * 1000)}`,
        description: 'Experience the game like never before with this comprehensive modification that enhances gameplay, graphics, and performance. Essential for any playthrough.',
        thumbnail: `https://picsum.photos/seed/mod${modCounter}/600/400`,
        downloads: Math.floor(Math.random() * 500000),
        rating: parseFloat((Math.random() * 2 + 3).toFixed(1)), // 3.0 to 5.0
        uploadedAt: getRandomDate(),
        tags: ['Graphics', 'Gameplay', 'Script'],
      });
    }
  });

  return mods;
};

export const ALL_MODS = generateMods();