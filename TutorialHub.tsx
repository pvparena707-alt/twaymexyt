import { VideoTutorial } from '../types';

export const TUTORIALS: VideoTutorial[] = [
  {
    id: '1',
    title: 'How to S-Tap and W-Tap in Bloxd.io PvP',
    category: 'PvP',
    duration: '8:45',
    views: 12400,
    likes: 852,
    publishedDate: '2 weeks ago',
    thumbnailColor: 'from-blue-600 to-indigo-900',
    description: 'Learn the advanced movement mechanics of W-Tapping and S-Tapping in Bloxd.io to deal maximum knockback while taking almost none. Perfect for Bedwars and Skywars PvP!',
    keyTakeaways: [
      'Resetting your attack sprint increases knockback on your first hit.',
      'S-Tapping allows you to hold your ground and create spacing against aggressive rushers.',
      'Combine W-Tapping with strafe keys (A/D) to stay unpredictable.'
    ],
    steps: [
      'Sprint towards your opponent and make your first landing hit.',
      'Immediately release W and press it again (or press S quickly) to reset your sprint.',
      'Hit the opponent again to trigger another high-knockback sprint hit.',
      'Repeat the cycle while moving diagonally (using A or D) to circle your target.'
    ]
  },
  {
    id: '2',
    title: 'Bloxd.io Fast Bridging Tutorial: Ninja & Speedbridging',
    category: 'Movement',
    duration: '10:12',
    views: 18500,
    likes: 1240,
    publishedDate: '1 month ago',
    thumbnailColor: 'from-emerald-600 to-teal-900',
    description: 'Master the ninja bridge technique in Bloxd.io. This step-by-step guide helps you cross void gaps instantly without falling. Essential for fast Bedwars rushes!',
    keyTakeaways: [
      'Shift-unshifting timing is the secret to fast bridging.',
      'Set your FOV to around 85-95 for optimal depth perception while bridging.',
      'Position your crosshair on the top edge of the block you are aiming at.'
    ],
    steps: [
      'Stand at the edge of your block, looking backwards/downwards at a 45-degree angle.',
      'Hold Shift (Crouch) to prevent yourself from falling off the edge.',
      'Place a block, immediately release Shift and take a quick step backwards.',
      'Crouch (Hold Shift) again just before you reach the edge of the new block.',
      'Place the next block and repeat this rhythmic shift-place-unshift-move loop.'
    ]
  },
  {
    id: '3',
    title: 'Top 5 Bloxd.io Pro Settings You NEED to Change Now',
    category: 'Settings',
    duration: '6:30',
    views: 9400,
    likes: 671,
    publishedDate: '3 weeks ago',
    thumbnailColor: 'from-amber-600 to-orange-900',
    description: 'Boost your FPS, reduce input lag, and perfect your aim with these secret Bloxd.io settings. Learn how to toggle chunk loading, optimize shadows, and configure crosshairs.',
    keyTakeaways: [
      'Disabling fancy lighting can boost your FPS by up to 40%.',
      'Configuring a custom static crosshair improves projectile accuracy.',
      'Sensitivity settings should be balanced with your mouse DPI for pixel-perfect aim.'
    ],
    steps: [
      'Open Settings inside Bloxd.io (ESC key).',
      'Navigate to Graphics: Set Render Distance to 6-8 chunks, turn off shadows.',
      'Go to Controls: Turn off Mouse Acceleration and adjust sensitivity.',
      'Customize UI: Turn on FPS display and configure your chat size.'
    ]
  },
  {
    id: '4',
    title: 'Pro Voxel Building Secrets in Creative Mode',
    category: 'Building',
    duration: '12:15',
    views: 14200,
    likes: 980,
    publishedDate: '1 month ago',
    thumbnailColor: 'from-purple-600 to-pink-900',
    description: 'Transform your boring blocky houses into epic voxel masterpieces. Learn detailing, texturing, custom palettes, and scale formatting in Bloxd.io Creative.',
    keyTakeaways: [
      'Use depth: indent doors and windows to create shadows and interest.',
      'Mix textures: combine different wooden planks or stone types for realistic wear.',
      'Use slabs, stairs, and walls to break up rigid 90-degree voxel grids.'
    ],
    steps: [
      'Lay down a solid structural frame using dark columns (e.g. logs).',
      'Fill in walls with contrasting material, leaving 1-block indents for windows.',
      'Add a sloped roof using stairs, extending it 1 block past the wall for an overhang.',
      'Incorporate decorative details like flower boxes, shutters, and chimneys.'
    ]
  },
  {
    id: '5',
    title: 'Secret Fast Sneak and Double Jump Tricks',
    category: 'Glitch/Tips',
    duration: '7:50',
    views: 7100,
    likes: 512,
    publishedDate: '2 months ago',
    thumbnailColor: 'from-rose-600 to-purple-950',
    description: 'Hidden movement tips that pro players use to escape tricky situations. Learn how to conserve stamina, jump-strafe around obstacles, and land safely from heights.',
    keyTakeaways: [
      'Diagonal jumping preserves momentum better than running straight.',
      'Water bucket landing (clutching) is possible in Bloxd.io if you spam click.',
      'Using sneak while falling reduces your hitbox slightly, dodging arrows.'
    ],
    steps: [
      'Combine jump and crouch keys in a rapid rhythm to climb steep cliffs.',
      'Equip a water block or lilypad in your hotbar for void saving practice.',
      'Study block-hitting mechanics to reset fall damage timing.'
    ]
  }
];

export const KEYBOARD_SHORTCUTS = [
  { key: 'W/A/S/D', desc: 'Movement (Forward, Left, Backward, Right)' },
  { key: 'Space', desc: 'Jump / Swim Upwards' },
  { key: 'Shift', desc: 'Sneak / Crouch (Prevents falling off ledges)' },
  { key: 'C', desc: 'Zoom camera view (Great for spotting players/targets)' },
  { key: '1 - 9', desc: 'Hotbar slot selection' },
  { key: 'Left Click', desc: 'Attack / Break blocks / Use tool' },
  { key: 'Right Click', desc: 'Place block / Interact / Use item' },
  { key: 'Enter / T', desc: 'Open in-game Chat' },
  { key: 'ESC', desc: 'Open Settings / Pause menu' },
  { key: '/lobby', desc: 'Chat command to return to main lobby' },
  { key: '/rtp', desc: 'Randomly teleport in survival worlds' },
  { key: '/spawn', desc: 'Teleport back to the world spawn point' },
];
