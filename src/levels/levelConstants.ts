import {
  BarrierType,
  Boss,
  FloodFillTile,
  Level,
  MapAnnotation,
  PickupType,
  PushableType,
  SwitchType,
  ThreatType,
} from "../types";
import { LEVEL_00 } from "./ep01/level00";
import { LEVEL_01 } from "./ep01/level01";
import { LEVEL_02 } from "./ep01/level02";
import { LEVEL_03 } from "./ep01/level03";
import { LEVEL_04 } from "./ep01/level04";
import { LEVEL_05 } from "./ep01/level05";
import { LEVEL_06 } from "./ep01/level06";
import { LEVEL_07 } from "./ep01/level07";
import { LEVEL_08 } from "./ep01/level08";
import { LEVEL_09 } from "./ep01/level09";
import { LEVEL_10 } from "./ep01/level10";
import { LEVEL_12 } from "./ep01/level12";
import { LEVEL_11 } from "./ep01/level11";
import { LEVEL_13 } from "./ep01/level13";
import { LEVEL_14 } from "./ep01/level14";
import { LEVEL_15 } from "./ep01/level15";
import { LEVEL_16 } from "./ep01/level16";
import { LEVEL_17 } from "./ep01/level17";
import { LEVEL_18 } from "./ep01/level18";
import { LEVEL_19 } from "./ep01/level19";
import { LEVEL_20 } from "./ep01/level20";
import { LEVEL_99 } from "./ep01/level99";
import { TUTORIAL_LEVEL_10 } from "./ep01/tutorialLevel10";
import { TUTORIAL_LEVEL_11 } from "./ep01/tutorialLevel11";
import { TUTORIAL_LEVEL_20 } from "./ep01/tutorialLevel20";
import { TUTORIAL_LEVEL_30 } from "./ep01/tutorialLevel30";
import { TUTORIAL_LEVEL_40 } from "./ep01/tutorialLevel40";
import { TUTORIAL_LEVEL_50 } from "./ep01/tutorialLevel50";
import { TUTORIAL_LEVEL_51 } from "./ep01/tutorialLevel51";
import { LEVEL_WIN_GAME } from "./winGame";
import { MAZE_01 } from "./mazes/maze01";
import { MAZE_01_COBRA } from "./mazes/maze01-cobra";
import { SECRET_LEVEL_10 } from "./bonusLevels/secretLevel10";
import { SECRET_LEVEL_20 } from "./bonusLevels/secretLevel20";
import { SECRET_LEVEL_21 } from "./bonusLevels/secretLevel21";
import { VARIANT_LEVEL_03 } from "./bonusLevels/variantLevel03";
import { VARIANT_LEVEL_05 } from "./bonusLevels/variantLevel05";
import { VARIANT_LEVEL_07 } from "./bonusLevels/variantLevel07";
import { VARIANT_LEVEL_08 } from "./bonusLevels/variantLevel08";
import { VARIANT_LEVEL_10 } from "./bonusLevels/variantLevel10";
import { VARIANT_LEVEL_15 } from "./bonusLevels/variantLevel15";
import { VARIANT_LEVEL_99 } from "./bonusLevels/variantLevel99";
import { X_ACROPOLIS } from "./ep02/acropolis";
import { X_BEACONS } from "./ep02/beacons";
import { X_CASA } from "./ep02/casa";
import { X_CATACOMBS } from "./ep02/catacombs";
import { X_FORTITUDE } from "./ep02/fortitude";
import { X_GUARDIAN } from "./ep02/guardian";
import { X_KINGS_HALL } from "./ep02/kingsHall";
import { X_STONEMAZE } from "./ep02/stonemaze";
import { X_LAST_RITES } from "./ep02/lastRites";
import { X_MAKEITOUTALIVE } from "./ep02/makeitoutalive";
import { X_QUANTUM_ENTANGLEMENT } from "./ep03/quantumEntanglement";
import { X_SKILL_CHECK } from "./ep02/skillCheck";
import { X_TOO_SIMPLE } from "./ep02/tooSimple";
import { X_UNWIND } from "./ep02/unwind";
import { X_UNDERGROUND } from "./ep02/underground";
import { X_GAUNTLET } from "./ep02/gauntlet";
import { X_SNEKCITY } from "./ep02/snekcity";
import { X_CUBISM } from "./ep02/cubism";
import { X_DIGIN } from "./ep02/digIn";
import { X_DATACENTER } from "./ep02/dataCenter";
import { X_SEARCHLIGHT } from "./ep02/searchlight";
import { MAZE_04_LOOT_ROOM } from "./mazes/maze04-lootroom";
import { MAZE_03_STORAGE } from "./mazes/maze03-storage";
import { LEVEL_01_HARD } from "./ep01/level01hard";
import { LEVEL_01_ULTRA } from "./ep01/level01ultra";
import { Tile } from "@/editor/editorTypes";
import { BossConstructorArgs } from "@/boss/BaseBoss";
import { TheTechnician } from "@/boss/bosses/010Technician/TechnicianBoss";
import { BOSS_LEVEL_THE_TECHNICIAN } from "./boss/bossLevelTechnician";
import { X_DETHRATTLE } from "./ep03/dethrattle";
import { X_DOOMSCROLL } from "./ep03/doomscroll";
import { X_WALLCRUSHER } from "./ep03/wallcrusher";
import { X_MECHANICAL_ROOM } from "./ep03/mechanicalRoom";
import { X_BACKCHANNELS } from "./ep03/backChannels";
import { X_FUELDEPOT } from "./ep03/fuelDepot";
import { X_POINTTAKEN } from "./ep03/pointTaken";
import { X_SHORT_FUSE } from "./ep03/shortFuse";
import { X_SPACEPORT } from "./ep03/spaceport";
import { MAZE_02_NE } from "./mazes/maze02ne";
import { MAZE_02_NW } from "./mazes/maze02nw";
import { MAZE_02_SE } from "./mazes/maze02se";
import { MAZE_02_SW } from "./mazes/maze02sw";
import { WARP_ZONE_01 } from "./bonusLevels/warpZone01";
import { WARP_ZONE_02 } from "./bonusLevels/warpZone02";
import { WARP_ZONE_03 } from "./bonusLevels/warpZone03";
import { LEVEL_01_D } from "./ep01/level01d";
import { LEVEL_ARENA_01 } from "./arena/arena01";
import { LEVEL_ARENA_02 } from "./arena/arena02";
import { TUTORIAL_LEVEL_00 } from "./ep01/tutorialLevel00";

const LEVEL_BOSS_MAP = {
  [BOSS_LEVEL_THE_TECHNICIAN.id]: TheTechnician,
} as const;

export function hasLevelBoss(level: Level): boolean {
  if (!level?.id) return null;
  const boss = LEVEL_BOSS_MAP[level.id];
  return !!boss;
}

export function getLevelBoss(level: Level, bossArgs: BossConstructorArgs): Boss | null {
  if (!level?.id) return null;
  const boss = LEVEL_BOSS_MAP[level.id];
  if (!boss) {
    return null;
  }
  return new boss(bossArgs) satisfies Boss;
}

const dedupe = (levels: Level[]) => {
  const seen = new Map<Level, boolean>();
  const uniq: Level[] = [];
  levels.filter(v => !!v).forEach(level => {
    if (seen.get(level)) return;
    uniq.push(level);
    seen.set(level, true);
  });
  return uniq;
}

export const NEXT_LEVEL_MAP: Record<string, Level> = {
  // EP_01
  [LEVEL_01_HARD.id]: TUTORIAL_LEVEL_10,
  [LEVEL_01_ULTRA.id]: TUTORIAL_LEVEL_10,
  [LEVEL_01_D.id]: LEVEL_02,
  [WARP_ZONE_01.id]: LEVEL_02,
  [WARP_ZONE_02.id]: LEVEL_11,
  [WARP_ZONE_03.id]: LEVEL_13,
  [SECRET_LEVEL_10.id]: LEVEL_04,
  [SECRET_LEVEL_20.id]: LEVEL_10,
  [SECRET_LEVEL_21.id]: SECRET_LEVEL_20,
  [VARIANT_LEVEL_03.id]: LEVEL_04,
  [VARIANT_LEVEL_05.id]: BOSS_LEVEL_THE_TECHNICIAN,
  [VARIANT_LEVEL_07.id]: LEVEL_08,
  [VARIANT_LEVEL_08.id]: SECRET_LEVEL_20,
  [VARIANT_LEVEL_10.id]: TUTORIAL_LEVEL_20,
  [VARIANT_LEVEL_15.id]: TUTORIAL_LEVEL_40,
  [VARIANT_LEVEL_99.id]: LEVEL_WIN_GAME,
  [TUTORIAL_LEVEL_51.id]: VARIANT_LEVEL_07,
  [MAZE_02_NE.id]: BOSS_LEVEL_THE_TECHNICIAN,
  [MAZE_02_NW.id]: BOSS_LEVEL_THE_TECHNICIAN,
  [MAZE_02_SE.id]: BOSS_LEVEL_THE_TECHNICIAN,
  [MAZE_02_SW.id]: BOSS_LEVEL_THE_TECHNICIAN,
  [MAZE_03_STORAGE.id]: LEVEL_08,
  [MAZE_04_LOOT_ROOM.id]: VARIANT_LEVEL_08,
};

type SecretLevelMapping = Partial<Record<MapAnnotation, Level>>;
export const SECRET_LEVEL_MAP: Record<string, SecretLevelMapping> = {
  [VARIANT_LEVEL_05.id]: {
    [MapAnnotation.L1]: MAZE_02_NW,
    [MapAnnotation.L2]: MAZE_02_NE,
    [MapAnnotation.L3]: MAZE_02_SW,
    [MapAnnotation.L4]: MAZE_02_SE,
  },
  [TUTORIAL_LEVEL_10.id]: {
    [MapAnnotation.L1]: LEVEL_01_D,
    [MapAnnotation.L2]: WARP_ZONE_01,
  },
}

export const TUTORIAL_LEVELS = [
  TUTORIAL_LEVEL_00,
  TUTORIAL_LEVEL_10,
  TUTORIAL_LEVEL_11,
  TUTORIAL_LEVEL_50,
  TUTORIAL_LEVEL_30,
  TUTORIAL_LEVEL_40,
  // TODO: ADD DEDICATED TUTORIAL END
  LEVEL_WIN_GAME,
];

export const ARCADE_LEVELS = [
  [LEVEL_ARENA_01],
  [LEVEL_03, LEVEL_04, LEVEL_05, LEVEL_08],
  [LEVEL_ARENA_02],
  [LEVEL_06, LEVEL_07, LEVEL_09, VARIANT_LEVEL_10],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_03 */ ],
  [LEVEL_12, LEVEL_13, LEVEL_14, LEVEL_15],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_04 */ ],
  [LEVEL_19, LEVEL_20, VARIANT_LEVEL_99],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_05 */ ],
  [VARIANT_LEVEL_05, VARIANT_LEVEL_08, MAZE_03_STORAGE],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_06 */ ],
  [X_DIGIN, X_FORTITUDE, X_GUARDIAN, X_TOO_SIMPLE],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_07 */ ],
  [X_GAUNTLET, X_FUELDEPOT, X_MECHANICAL_ROOM],
  [LEVEL_ARENA_02 /* TODO: ADD LEVEL_ARENA_08 */ ],
  [X_POINTTAKEN, X_WALLCRUSHER, X_DETHRATTLE],
]

export const SELECTABLE_LEVELS_EP_01: Level[] = [
  LEVEL_01,
  TUTORIAL_LEVEL_10,
  LEVEL_02,
  TUTORIAL_LEVEL_11,
  LEVEL_03,
  LEVEL_04,
  BOSS_LEVEL_THE_TECHNICIAN,
  LEVEL_05,
  LEVEL_06,
  TUTORIAL_LEVEL_50,
  LEVEL_07,
  LEVEL_08,
  LEVEL_09,
  LEVEL_10,
  TUTORIAL_LEVEL_20,
  LEVEL_11,
  LEVEL_12,
  TUTORIAL_LEVEL_30,
  LEVEL_13,
  LEVEL_14,
  LEVEL_15,
  TUTORIAL_LEVEL_40,
  LEVEL_16,
  LEVEL_17,
  LEVEL_18,
  LEVEL_19,
  LEVEL_20,
  LEVEL_99,
];

export const LEVELS_EP_01: Level[] = [
  ...SELECTABLE_LEVELS_EP_01,
  LEVEL_WIN_GAME,
];

export const SELECTABLE_LEVELS_EP_02: Level[] = [
  X_SNEKCITY,
  X_ACROPOLIS, // rm?
  X_BEACONS, // rm?
  X_CUBISM, // --rework
  X_CASA,
  X_DIGIN, // --rework
  X_CATACOMBS,
  X_FORTITUDE,
  X_GUARDIAN,
  X_SEARCHLIGHT, // rm?
  X_KINGS_HALL,
  X_LAST_RITES,
  X_MAKEITOUTALIVE,
  X_SKILL_CHECK, // rm?
  X_STONEMAZE,
  X_TOO_SIMPLE,
  X_DATACENTER, // rm?
  X_UNDERGROUND,
  X_UNWIND,
  X_GAUNTLET,
];

export const LEVELS_EP_02: Level[] = [
  ...SELECTABLE_LEVELS_EP_02,
  LEVEL_WIN_GAME,
];

export const SELECTABLE_LEVELS_EP_03: Level[] = [
  X_BACKCHANNELS,
  X_DETHRATTLE,
  X_DOOMSCROLL,
  X_FUELDEPOT,
  X_MECHANICAL_ROOM,
  X_POINTTAKEN,
  X_QUANTUM_ENTANGLEMENT,
  X_SHORT_FUSE,
  X_SPACEPORT,
  X_WALLCRUSHER,
];

export const LEVELS_EP_03: Level[] = [
  ...SELECTABLE_LEVELS_EP_03,
  LEVEL_WIN_GAME,
];

const countableLevel = (level: Level) => {
  switch (level) {
    case MAZE_01:
    case TUTORIAL_LEVEL_10:
    case TUTORIAL_LEVEL_11:
    case TUTORIAL_LEVEL_20:
    case TUTORIAL_LEVEL_30:
    case TUTORIAL_LEVEL_40:
    case TUTORIAL_LEVEL_50:
    case TUTORIAL_LEVEL_51:
    case LEVEL_WIN_GAME:
      return false;
    default:
      return true;
  }
};

export const CAMPAIGN_LEVELS_EP_01 = LEVELS_EP_01.filter(countableLevel);
export const CAMPAIGN_LEVELS_EP_02 = LEVELS_EP_02.filter(countableLevel);
export const CAMPAIGN_LEVELS_EP_03 = LEVELS_EP_03.filter(countableLevel);

export const SECRET_LEVELS = [
  SECRET_LEVEL_10,
  SECRET_LEVEL_20,
  SECRET_LEVEL_21,
  VARIANT_LEVEL_03,
  VARIANT_LEVEL_05,
  VARIANT_LEVEL_07,
  VARIANT_LEVEL_08,
  VARIANT_LEVEL_10,
  VARIANT_LEVEL_15,
  VARIANT_LEVEL_99,
  TUTORIAL_LEVEL_51,
  MAZE_02_NE,
  MAZE_02_NW,
  MAZE_02_SE,
  MAZE_02_SW,
  MAZE_03_STORAGE,
  MAZE_04_LOOT_ROOM,
  WARP_ZONE_01,
  WARP_ZONE_02,
  WARP_ZONE_03,
];

export const ALL_LEVELS = dedupe([
  LEVEL_01_HARD,
  LEVEL_01_ULTRA,
  LEVEL_01_D,
  MAZE_01,
  MAZE_01_COBRA,
  ...TUTORIAL_LEVELS,
  ...SECRET_LEVELS,
  ...LEVELS_EP_01,
  ...LEVELS_EP_02,
  ...LEVELS_EP_03,
  LEVEL_ARENA_01,
  LEVEL_ARENA_02,
]);

export const EDITOR_LEVELS = dedupe([
  ...LEVELS_EP_01,
  LEVEL_01_HARD,
  LEVEL_01_ULTRA,
  LEVEL_01_D,
  ...SECRET_LEVELS,
  ...LEVELS_EP_02,
  ...LEVELS_EP_03,
]);

export const MAIN_TITLE_SCREEN_LEVEL = LEVEL_00;

export const START_LEVEL = MAZE_01;
export const START_LEVEL_COBRA = MAZE_01_COBRA;
export const FIRST_CHALLENGE_LEVEL = X_SNEKCITY;

export enum TILECHAR {
  None = "",
  Barrier = "X",
  BarrierPassable = "x",
  BarrierSkull = "Z",
  BarrierSkullThemed = "z",
  BarrierIndent = "C",
  BarrierIndentThemed = "c",
  BarrierFireTile = "F",
  BarrierFlat = "V",
  BarrierFlatThemed = "v",
  BarrierPyramid = "B",
  BarrierPyramidThemed = "b",
  BarrierExitSign = "N",
  BarrierRadar = "n",
  BarrierComputerChip = "M",
  BarrierMetalPlate = "m",
  BarrierPanel0 = "q",
  BarrierPanel1 = "w",
  BarrierPanel2 = "e",
  BarrierPanel3 = "r",
  BarrierPanel4 = "t",
  BarrierPanel5 = "y",
  BarrierBrick = "Q",
  BarrierBrickThemed = "W",
  BarrierBrickWhite = "E",
  BarrierStone = "R",
  BarrierStoneThemed = "T",
  BarrierCompPanelWhite = "Y",
  BarrierCompPanel = "g",
  BarrierGrateWhite = "G",
  BarrierGrateYellow = "h",
  BarrierRuby = "H",
  BarrierFanDuct = "f",
  BarrierExhaustPlate = "p",
  BarrierMetalPlate2 = "s",
  BarrierGlass = "U",
  BarrierPanelCircuit0 = ";",
  BarrierPanelCircuit1 = "'",
  BarrierPanelMolten0 = ",",
  BarrierPanelMolten1 = ".",
  BarrierPanelLight = "}",
  BarrierPanelSciBox = "/",
  BarrierPanelSciPillar = ":",
  BarrierWarningLight = "(",
  Door = "D",
  DoorAlt = "d",
  Deco1 = "-",
  Deco2 = "=",
  Deco1Alt = "_",
  Deco2Alt = "+",
  Apple = "A",
  AppleAlt = "a",
  Portal0 = "0",
  Portal1 = "1",
  Portal2 = "2",
  Portal3 = "3",
  Portal4 = "4",
  Portal5 = "5",
  Portal6 = "6",
  Portal7 = "7",
  Portal8 = "8",
  Portal9 = "9",
  BarrierKeyYellow = "u",
  BarrierKeyRed = "i",
  BarrierKeyBlue = "o",
  KeyYellow = "j",
  KeyRed = "k",
  KeyBlue = "l",
  LockYellow = "J",
  LockRed = "K",
  LockBlue = "L",
  Nospawn = "~",
  Mine = "*",
  Invincibility = "!",
  Reversibility = "@",
  Armor = "#",
  HealthPack = "$",
  WeightLossPill = "%",
  LaserDiode = "^",
  ExplodableBarrel = "&",
  Barricade = "I",
  Bomb = "[",
  Spikes = "<",
  WallSpikes = ">",
  Saw = "]",
  Flamethrower = "{",
  ElectricCoil = "S",
  Button = "?",
  Pipe = "P",
  Pushable = "|",
  PlayerSpawn = "O",
}

// validate TILECHAR
(() => {
  const found = {} satisfies Partial<Record<string, boolean>>;
  Object.values(TILECHAR).forEach((v) => {
    if (found[v]) {
      throw new Error(`Duplicate TILECHAR found for "${v}"`);
    }
    found[v] = true;
  });
  // // // Un-comment to get remaining available letters for tiles.
  // const available_chars = [
  //   "\"", ")", "`",
  //   "€", "ƒ", "„", "…", "†", "‡", "‰",
  //   "Š", "Œ", "Ž",
  //   "“", "”", "•", "—", "™",
  //   "š", "ž", "Ÿ",
  //   "¡", "¢", "£", "¤", "¥", "¦", "§", "¨",
  //   "©", "ª", "«", "¬", "®", "¯",
  //   "°", "±", "²", "³", "µ", "¶", "·",
  //   "¹", "º", "»", "¼", "½", "¾", "¿",
  //   "À", "Á", "Â", "Ã", "Ä", "Å", "Æ", "Ç",
  //   "È", "É", "Ê", "Ë", "Ì", "Í", "Î", "Ï",
  //   "Ð", "Ñ", "Ò", "Ó", "Ô", "Õ", "Ö",
  //   "Ø", "Ù", "Ú", "Û", "Ü", "Ý", "Þ", "ß",
  //   "à", "á", "â", "ã", "ä", "å", "æ", "ç",
  //   "è", "é", "ê", "ë", "ì", "í", "î", "ï",
  //   "ð", "ñ", "ò", "ó", "ô", "õ", "ö", "÷",
  //   "ø", "ù", "ú", "û", "ü", "ý", "þ", "ÿ",
  // ];
  // available_chars.forEach(char => {
  //   if (!found[char]) console.log(char);
  // });
})();

export const TILE_TO_FLOOD_FILL_TILE: Record<Tile, FloodFillTile> = {
  [Tile.None]: 0,
  [Tile.Barrier]: 0, // handled by BARRIER_TYPE_TO_FLOOD_FILL_TILE
  [Tile.Door]: FloodFillTile.Door,
  [Tile.Deco1]: FloodFillTile.Deco1,
  [Tile.Deco2]: FloodFillTile.Deco2,
  [Tile.Apple]: FloodFillTile.Apple,
  [Tile.Portal]: 0,
  [Tile.Key]: 0,
  [Tile.Lock]: 0,
  [Tile.Spawn]: 0,
  [Tile.Nospawn]: FloodFillTile.Nospawn,
  [Tile.Passable]: FloodFillTile.Passable,
  [Tile.Threat]: 0, // handled by THREAT_TYPE_TO_FLOOD_FILL_TILE
  [Tile.Pickup]: 0, // handled by PICKUP_TYPE_TO_FLOOD_FILL_TILE
  [Tile.Switch]: 0, // handled by SWITCH_TYPE_TO_FLOOD_FILL_TILE
  [Tile.Pipe]: FloodFillTile.Pipe,
  [Tile.Pushable]: 0, // handled by PUSHABLE_TYPE_TO_FLOOD_FILL_TILE
  [Tile.Annotation]: 0,
} satisfies Record<Tile, FloodFillTile>;

export const BARRIER_TYPE_TO_TILE_CHAR = {
  [BarrierType.Unset]: TILECHAR.None,
  [BarrierType.Default]: TILECHAR.Barrier,
  [BarrierType.Skull]: TILECHAR.BarrierSkull,
  [BarrierType.SkullThemed]: TILECHAR.BarrierSkullThemed,
  [BarrierType.Indent]: TILECHAR.BarrierIndent,
  [BarrierType.IndentThemed]: TILECHAR.BarrierIndentThemed,
  [BarrierType.FireTile]: TILECHAR.BarrierFireTile,
  [BarrierType.Flat]: TILECHAR.BarrierFlat,
  [BarrierType.FlatThemed]: TILECHAR.BarrierFlatThemed,
  [BarrierType.Pyramid]: TILECHAR.BarrierPyramid,
  [BarrierType.PyramidThemed]: TILECHAR.BarrierPyramidThemed,
  [BarrierType.ExitSign]: TILECHAR.BarrierExitSign,
  [BarrierType.Radar]: TILECHAR.BarrierRadar,
  [BarrierType.ComputerChip]: TILECHAR.BarrierComputerChip,
  [BarrierType.MetalPlate]: TILECHAR.BarrierMetalPlate,
  [BarrierType.Panel0]: TILECHAR.BarrierPanel0,
  [BarrierType.Panel1]: TILECHAR.BarrierPanel1,
  [BarrierType.Panel2]: TILECHAR.BarrierPanel2,
  [BarrierType.Panel3]: TILECHAR.BarrierPanel3,
  [BarrierType.Panel4]: TILECHAR.BarrierPanel4,
  [BarrierType.Panel5]: TILECHAR.BarrierPanel5,
  [BarrierType.Brick]: TILECHAR.BarrierBrick,
  [BarrierType.BrickWhite]: TILECHAR.BarrierBrickWhite,
  [BarrierType.BrickThemed]: TILECHAR.BarrierBrickThemed,
  [BarrierType.Stone]: TILECHAR.BarrierStone,
  [BarrierType.StoneThemed]: TILECHAR.BarrierStoneThemed,
  [BarrierType.PanelWhite]: TILECHAR.BarrierCompPanelWhite,
  [BarrierType.CompPanel]: TILECHAR.BarrierCompPanel,
  [BarrierType.GrateWhite]: TILECHAR.BarrierGrateWhite,
  [BarrierType.GrateYellow]: TILECHAR.BarrierGrateYellow,
  [BarrierType.Ruby]: TILECHAR.BarrierRuby,
  [BarrierType.FanDuct]: TILECHAR.BarrierFanDuct,
  [BarrierType.ExhaustPlate]: TILECHAR.BarrierExhaustPlate,
  [BarrierType.MetalPlate2]: TILECHAR.BarrierMetalPlate2,
  [BarrierType.Glass]: TILECHAR.BarrierGlass,
  [BarrierType.PanelCircuit0]: TILECHAR.BarrierPanelCircuit0,
  [BarrierType.PanelCircuit1]: TILECHAR.BarrierPanelCircuit1,
  [BarrierType.PanelMolten0]: TILECHAR.BarrierPanelMolten0,
  [BarrierType.PanelMolten1]: TILECHAR.BarrierPanelMolten1,
  [BarrierType.PanelLight]: TILECHAR.BarrierPanelLight,
  [BarrierType.PanelSciBox]: TILECHAR.BarrierPanelSciBox,
  [BarrierType.PanelSciPillar]: TILECHAR.BarrierPanelSciPillar,
  [BarrierType.WarningLight]: TILECHAR.BarrierWarningLight,
} satisfies Record<BarrierType, TILECHAR>;

type TileBarrierType =
  | TILECHAR.Barrier
  | TILECHAR.BarrierPassable
  | TILECHAR.BarrierSkull
  | TILECHAR.BarrierSkullThemed
  | TILECHAR.BarrierIndent
  | TILECHAR.BarrierIndentThemed
  | TILECHAR.BarrierFireTile
  | TILECHAR.BarrierFlat
  | TILECHAR.BarrierFlatThemed
  | TILECHAR.BarrierPyramid
  | TILECHAR.BarrierPyramidThemed
  | TILECHAR.BarrierExitSign
  | TILECHAR.BarrierRadar
  | TILECHAR.BarrierComputerChip
  | TILECHAR.BarrierMetalPlate
  | TILECHAR.BarrierPanel0
  | TILECHAR.BarrierPanel1
  | TILECHAR.BarrierPanel2
  | TILECHAR.BarrierPanel3
  | TILECHAR.BarrierPanel4
  | TILECHAR.BarrierPanel5
  | TILECHAR.BarrierBrick
  | TILECHAR.BarrierBrickWhite
  | TILECHAR.BarrierBrickThemed
  | TILECHAR.BarrierStone
  | TILECHAR.BarrierStoneThemed
  | TILECHAR.BarrierCompPanelWhite
  | TILECHAR.BarrierCompPanel
  | TILECHAR.BarrierGrateWhite
  | TILECHAR.BarrierGrateYellow
  | TILECHAR.BarrierRuby
  | TILECHAR.BarrierFanDuct
  | TILECHAR.BarrierExhaustPlate
  | TILECHAR.BarrierMetalPlate2
  | TILECHAR.BarrierGlass
  | TILECHAR.BarrierPanelCircuit0
  | TILECHAR.BarrierPanelCircuit1
  | TILECHAR.BarrierPanelMolten0
  | TILECHAR.BarrierPanelMolten1
  | TILECHAR.BarrierPanelLight
  | TILECHAR.BarrierPanelSciBox
  | TILECHAR.BarrierPanelSciPillar
  | TILECHAR.BarrierWarningLight;

export const TILE_CHAR_TO_BARRIER_TYPE: Record<TileBarrierType, BarrierType> = {
  [TILECHAR.Barrier]: BarrierType.Default,
  [TILECHAR.BarrierPassable]: BarrierType.Default,
  [TILECHAR.BarrierSkull]: BarrierType.Skull,
  [TILECHAR.BarrierSkullThemed]: BarrierType.SkullThemed,
  [TILECHAR.BarrierIndent]: BarrierType.Indent,
  [TILECHAR.BarrierIndentThemed]: BarrierType.IndentThemed,
  [TILECHAR.BarrierFireTile]: BarrierType.FireTile,
  [TILECHAR.BarrierFlat]: BarrierType.Flat,
  [TILECHAR.BarrierFlatThemed]: BarrierType.FlatThemed,
  [TILECHAR.BarrierPyramid]: BarrierType.Pyramid,
  [TILECHAR.BarrierPyramidThemed]: BarrierType.PyramidThemed,
  [TILECHAR.BarrierExitSign]: BarrierType.ExitSign,
  [TILECHAR.BarrierRadar]: BarrierType.Radar,
  [TILECHAR.BarrierComputerChip]: BarrierType.ComputerChip,
  [TILECHAR.BarrierMetalPlate]: BarrierType.MetalPlate,
  [TILECHAR.BarrierPanel0]: BarrierType.Panel0,
  [TILECHAR.BarrierPanel1]: BarrierType.Panel1,
  [TILECHAR.BarrierPanel2]: BarrierType.Panel2,
  [TILECHAR.BarrierPanel3]: BarrierType.Panel3,
  [TILECHAR.BarrierPanel4]: BarrierType.Panel4,
  [TILECHAR.BarrierPanel5]: BarrierType.Panel5,
  [TILECHAR.BarrierBrick]: BarrierType.Brick,
  [TILECHAR.BarrierBrickWhite]: BarrierType.BrickWhite,
  [TILECHAR.BarrierBrickThemed]: BarrierType.BrickThemed,
  [TILECHAR.BarrierStone]: BarrierType.Stone,
  [TILECHAR.BarrierStoneThemed]: BarrierType.StoneThemed,
  [TILECHAR.BarrierCompPanelWhite]: BarrierType.PanelWhite,
  [TILECHAR.BarrierCompPanel]: BarrierType.CompPanel,
  [TILECHAR.BarrierGrateWhite]: BarrierType.GrateWhite,
  [TILECHAR.BarrierGrateYellow]: BarrierType.GrateYellow,
  [TILECHAR.BarrierRuby]: BarrierType.Ruby,
  [TILECHAR.BarrierFanDuct]: BarrierType.FanDuct,
  [TILECHAR.BarrierExhaustPlate]: BarrierType.ExhaustPlate,
  [TILECHAR.BarrierMetalPlate2]: BarrierType.MetalPlate2,
  [TILECHAR.BarrierGlass]: BarrierType.Glass,
  [TILECHAR.BarrierPanelCircuit0]: BarrierType.PanelCircuit0,
  [TILECHAR.BarrierPanelCircuit1]: BarrierType.PanelCircuit1,
  [TILECHAR.BarrierPanelMolten0]: BarrierType.PanelMolten0,
  [TILECHAR.BarrierPanelMolten1]: BarrierType.PanelMolten1,
  [TILECHAR.BarrierPanelLight]: BarrierType.PanelLight,
  [TILECHAR.BarrierPanelSciBox]: BarrierType.PanelSciBox,
  [TILECHAR.BarrierPanelSciPillar]: BarrierType.PanelSciPillar,
  [TILECHAR.BarrierWarningLight]: BarrierType.WarningLight,
} satisfies Record<TileBarrierType, BarrierType>;

export const BARRIER_TYPE_TO_FLOOD_FILL_TILE = {
  [BarrierType.Unset]: FloodFillTile.None,
  [BarrierType.Default]: FloodFillTile.Barrier,
  [BarrierType.Skull]: FloodFillTile.BarrierSkull,
  [BarrierType.SkullThemed]: FloodFillTile.BarrierSkullThemed,
  [BarrierType.Indent]: FloodFillTile.BarrierIndent,
  [BarrierType.IndentThemed]: FloodFillTile.BarrierIndentThemed,
  [BarrierType.FireTile]: FloodFillTile.BarrierFireTile,
  [BarrierType.Flat]: FloodFillTile.BarrierFlat,
  [BarrierType.FlatThemed]: FloodFillTile.BarrierFlatThemed,
  [BarrierType.Pyramid]: FloodFillTile.BarrierPyramid,
  [BarrierType.PyramidThemed]: FloodFillTile.BarrierPyramidThemed,
  [BarrierType.ExitSign]: FloodFillTile.BarrierExitSign,
  [BarrierType.Radar]: FloodFillTile.BarrierRadar,
  [BarrierType.ComputerChip]: FloodFillTile.BarrierComputerChip,
  [BarrierType.MetalPlate]: FloodFillTile.BarrierMetalPlate,
  [BarrierType.Panel0]: FloodFillTile.BarrierPanel0,
  [BarrierType.Panel1]: FloodFillTile.BarrierPanel1,
  [BarrierType.Panel2]: FloodFillTile.BarrierPanel2,
  [BarrierType.Panel3]: FloodFillTile.BarrierPanel3,
  [BarrierType.Panel4]: FloodFillTile.BarrierPanel4,
  [BarrierType.Panel5]: FloodFillTile.BarrierPanel5,
  [BarrierType.Brick]: FloodFillTile.BarrierBrick,
  [BarrierType.BrickWhite]: FloodFillTile.BarrierBrickWhite,
  [BarrierType.BrickThemed]: FloodFillTile.BarrierBrickThemed,
  [BarrierType.Stone]: FloodFillTile.BarrierStone,
  [BarrierType.StoneThemed]: FloodFillTile.BarrierStoneThemed,
  [BarrierType.PanelWhite]: FloodFillTile.BarrierPanelWhite,
  [BarrierType.CompPanel]: FloodFillTile.BarrierCompPanel,
  [BarrierType.GrateWhite]: FloodFillTile.BarrierGrateWhite,
  [BarrierType.GrateYellow]: FloodFillTile.BarrierGrateYellow,
  [BarrierType.Ruby]: FloodFillTile.BarrierRuby,
  [BarrierType.FanDuct]: FloodFillTile.BarrierFanDuct,
  [BarrierType.ExhaustPlate]: FloodFillTile.BarrierExhaustPlate,
  [BarrierType.MetalPlate2]: FloodFillTile.BarrierMetalPlate2,
  [BarrierType.Glass]: FloodFillTile.BarrierGlass,
  [BarrierType.PanelCircuit0]: FloodFillTile.BarrierPanelCircuit0,
  [BarrierType.PanelCircuit1]: FloodFillTile.BarrierPanelCircuit1,
  [BarrierType.PanelMolten0]: FloodFillTile.BarrierPanelMolten0,
  [BarrierType.PanelMolten1]: FloodFillTile.BarrierPanelMolten1,
  [BarrierType.PanelLight]: FloodFillTile.BarrierPanelLight,
  [BarrierType.PanelSciBox]: FloodFillTile.BarrierPanelSciBox,
  [BarrierType.PanelSciPillar]: FloodFillTile.BarrierPanelSciPillar,
  [BarrierType.WarningLight]: FloodFillTile.BarrierWarningLight,
} satisfies Record<BarrierType, FloodFillTile>;

export const FLOOD_FILL_TILE_TO_BARRIER_TYPE: Record<
  FloodFillTile,
  BarrierType
> = {
  [FloodFillTile.None]: 0,
  [FloodFillTile.Passable]: 0,
  [FloodFillTile.Barrier]: BarrierType.Default,
  [FloodFillTile.BarrierSkull]: BarrierType.Skull,
  [FloodFillTile.BarrierSkullThemed]: BarrierType.SkullThemed,
  [FloodFillTile.BarrierIndent]: BarrierType.Indent,
  [FloodFillTile.BarrierIndentThemed]: BarrierType.IndentThemed,
  [FloodFillTile.BarrierFireTile]: BarrierType.FireTile,
  [FloodFillTile.BarrierFlat]: BarrierType.Flat,
  [FloodFillTile.BarrierFlatThemed]: BarrierType.FlatThemed,
  [FloodFillTile.BarrierPyramid]: BarrierType.Pyramid,
  [FloodFillTile.BarrierPyramidThemed]: BarrierType.PyramidThemed,
  [FloodFillTile.BarrierExitSign]: BarrierType.ExitSign,
  [FloodFillTile.BarrierRadar]: BarrierType.Radar,
  [FloodFillTile.BarrierComputerChip]: BarrierType.ComputerChip,
  [FloodFillTile.BarrierMetalPlate]: BarrierType.MetalPlate,
  [FloodFillTile.BarrierPanel0]: BarrierType.Panel0,
  [FloodFillTile.BarrierPanel1]: BarrierType.Panel1,
  [FloodFillTile.BarrierPanel2]: BarrierType.Panel2,
  [FloodFillTile.BarrierPanel3]: BarrierType.Panel3,
  [FloodFillTile.BarrierPanel4]: BarrierType.Panel4,
  [FloodFillTile.BarrierPanel5]: BarrierType.Panel5,
  [FloodFillTile.BarrierBrick]: BarrierType.Brick,
  [FloodFillTile.BarrierBrickWhite]: BarrierType.BrickWhite,
  [FloodFillTile.BarrierBrickThemed]: BarrierType.BrickThemed,
  [FloodFillTile.BarrierStone]: BarrierType.Stone,
  [FloodFillTile.BarrierStoneThemed]: BarrierType.StoneThemed,
  [FloodFillTile.BarrierPanelWhite]: BarrierType.PanelWhite,
  [FloodFillTile.BarrierCompPanel]: BarrierType.CompPanel,
  [FloodFillTile.BarrierGrateWhite]: BarrierType.GrateWhite,
  [FloodFillTile.BarrierGrateYellow]: BarrierType.GrateYellow,
  [FloodFillTile.BarrierRuby]: BarrierType.Ruby,
  [FloodFillTile.BarrierFanDuct]: BarrierType.FanDuct,
  [FloodFillTile.BarrierExhaustPlate]: BarrierType.ExhaustPlate,
  [FloodFillTile.BarrierMetalPlate2]: BarrierType.MetalPlate2,
  [FloodFillTile.BarrierGlass]: BarrierType.Glass,
  [FloodFillTile.BarrierPanelCircuit0]: BarrierType.PanelCircuit0,
  [FloodFillTile.BarrierPanelCircuit1]: BarrierType.PanelCircuit1,
  [FloodFillTile.BarrierPanelMolten0]: BarrierType.PanelMolten0,
  [FloodFillTile.BarrierPanelMolten1]: BarrierType.PanelMolten1,
  [FloodFillTile.BarrierPanelLight]: BarrierType.PanelLight,
  [FloodFillTile.BarrierPanelSciBox]: BarrierType.PanelSciBox,
  [FloodFillTile.BarrierPanelSciPillar]: BarrierType.PanelSciPillar,
  [FloodFillTile.BarrierWarningLight]: BarrierType.WarningLight,
  [FloodFillTile.Door]: 0,
  [FloodFillTile.Deco1]: 0,
  [FloodFillTile.Deco2]: 0,
  [FloodFillTile.Apple]: 0,
  [FloodFillTile.Portal0]: 0,
  [FloodFillTile.Portal1]: 0,
  [FloodFillTile.Portal2]: 0,
  [FloodFillTile.Portal3]: 0,
  [FloodFillTile.Portal4]: 0,
  [FloodFillTile.Portal5]: 0,
  [FloodFillTile.Portal6]: 0,
  [FloodFillTile.Portal7]: 0,
  [FloodFillTile.Portal8]: 0,
  [FloodFillTile.Portal9]: 0,
  [FloodFillTile.KeyYellow]: 0,
  [FloodFillTile.KeyRed]: 0,
  [FloodFillTile.KeyBlue]: 0,
  [FloodFillTile.LockYellow]: 0,
  [FloodFillTile.LockRed]: 0,
  [FloodFillTile.LockBlue]: 0,
  [FloodFillTile.Nospawn]: 0,
  [FloodFillTile.ThreatMine]: 0,
  [FloodFillTile.ThreatBomb]: 0,
  [FloodFillTile.ThreatLaserDiode]: 0,
  [FloodFillTile.ThreatExplodableBarrel]: 0,
  [FloodFillTile.ThreatBarricade]: 0,
  [FloodFillTile.ThreatSpikes]: 0,
  [FloodFillTile.ThreatWallSpikes]: 0,
  [FloodFillTile.ThreatSaw]: 0,
  [FloodFillTile.ThreatFlamethrower]: 0,
  [FloodFillTile.PickupInvincibility]: 0,
  [FloodFillTile.PickupReversibility]: 0,
  [FloodFillTile.PickupArmor]: 0,
  [FloodFillTile.PickupHealthPack]: 0,
  [FloodFillTile.PickupWeightLossPill]: 0,
  [FloodFillTile.SwitchButton]: 0,
  [FloodFillTile.Pipe]: 0,
  [FloodFillTile.ThreatElectricCoil]: 0,
  [FloodFillTile.PushableBox1]: 0,
  [FloodFillTile.PushableBox1B]: 0,
  [FloodFillTile.PushableBox2]: 0,
  [FloodFillTile.PushableBox2B]: 0,
  [FloodFillTile.PushableBox2R]: 0,
  [FloodFillTile.PushableMirrorNE]: 0,
  [FloodFillTile.PushableMirrorNW]: 0,
  [FloodFillTile.PushableMirrorSE]: 0,
  [FloodFillTile.PushableMirrorSW]: 0,
  [FloodFillTile.PushableYuzu]: 0,
} satisfies Record<FloodFillTile, BarrierType>;

type PowerupPickup =
  | PickupType.Invincibility
  | PickupType.Reversibility
  | PickupType.Armor
  | PickupType.HealthPack
  | PickupType.WeightLossPill;

export const PICKUP_TYPE_TO_TILE_CHAR: Record<PowerupPickup, TILECHAR> = {
  [PickupType.Invincibility]: TILECHAR.Invincibility,
  [PickupType.Reversibility]: TILECHAR.Reversibility,
  [PickupType.Armor]: TILECHAR.Armor,
  [PickupType.HealthPack]: TILECHAR.HealthPack,
  [PickupType.WeightLossPill]: TILECHAR.WeightLossPill,
} satisfies Record<PowerupPickup, TILECHAR>;

type PickupTileChar =
  | TILECHAR.Invincibility
  | TILECHAR.Reversibility
  | TILECHAR.Armor
  | TILECHAR.HealthPack
  | TILECHAR.WeightLossPill;

type PickupTypeTile =
  | PickupType.Invincibility
  | PickupType.Reversibility
  | PickupType.Armor
  | PickupType.HealthPack
  | PickupType.WeightLossPill;

export const TILE_CHAR_TO_PICKUP_TYPE: Record<
  PickupTileChar,
  0 | PowerupPickup
> = {
  [TILECHAR.Invincibility]: PickupType.Invincibility,
  [TILECHAR.Reversibility]: PickupType.Reversibility,
  [TILECHAR.Armor]: PickupType.Armor,
  [TILECHAR.HealthPack]: PickupType.HealthPack,
  [TILECHAR.WeightLossPill]: PickupType.WeightLossPill,
} satisfies Record<PickupTileChar, 0 | PowerupPickup>;

export const PICKUP_TYPE_TO_FLOOD_FILL_TILE: Record<
  PickupTypeTile,
  FloodFillTile
> = {
  [PickupType.Invincibility]: FloodFillTile.PickupInvincibility,
  [PickupType.Reversibility]: FloodFillTile.PickupReversibility,
  [PickupType.Armor]: FloodFillTile.PickupArmor,
  [PickupType.HealthPack]: FloodFillTile.PickupHealthPack,
  [PickupType.WeightLossPill]: FloodFillTile.PickupWeightLossPill,
} satisfies Record<PickupTypeTile, FloodFillTile>;

type PickupFloodFillTile =
  | FloodFillTile.PickupInvincibility
  | FloodFillTile.PickupReversibility
  | FloodFillTile.PickupArmor
  | FloodFillTile.PickupHealthPack
  | FloodFillTile.PickupWeightLossPill;

export const FLOOD_FILL_TILE_TO_PICKUP_TYPE: Record<
  PickupFloodFillTile,
  0 | PowerupPickup
> = {
  [FloodFillTile.PickupInvincibility]: PickupType.Invincibility,
  [FloodFillTile.PickupReversibility]: PickupType.Reversibility,
  [FloodFillTile.PickupArmor]: PickupType.Armor,
  [FloodFillTile.PickupHealthPack]: PickupType.HealthPack,
  [FloodFillTile.PickupWeightLossPill]: PickupType.WeightLossPill,
} satisfies Record<PickupFloodFillTile, 0 | PowerupPickup>;

type ThreatTileChar =
  | TILECHAR.Mine
  | TILECHAR.LaserDiode
  | TILECHAR.ExplodableBarrel
  | TILECHAR.Bomb
  | TILECHAR.Spikes
  | TILECHAR.WallSpikes
  | TILECHAR.Saw
  | TILECHAR.Flamethrower
  | TILECHAR.Barricade
  | TILECHAR.ElectricCoil;

type ThreatFloodFillTile =
  | FloodFillTile.None
  | FloodFillTile.ThreatMine
  | FloodFillTile.ThreatBomb
  | FloodFillTile.ThreatLaserDiode
  | FloodFillTile.ThreatExplodableBarrel
  | FloodFillTile.ThreatSpikes
  | FloodFillTile.ThreatWallSpikes
  | FloodFillTile.ThreatSaw
  | FloodFillTile.ThreatFlamethrower
  | FloodFillTile.ThreatBarricade;

export const THREAT_TYPE_TO_TILE_CHAR: Record<ThreatType, TILECHAR> = {
  [ThreatType.None]: TILECHAR.None,
  [ThreatType.Bomb]: TILECHAR.Bomb,
  [ThreatType.Mine]: TILECHAR.Mine,
  [ThreatType.LaserDiode]: TILECHAR.LaserDiode,
  [ThreatType.ExplodableBarrel]: TILECHAR.ExplodableBarrel,
  [ThreatType.Barricade]: TILECHAR.Barricade,
  [ThreatType.Spikes]: TILECHAR.Spikes,
  [ThreatType.WallSpikes]: TILECHAR.WallSpikes,
  [ThreatType.Saw]: TILECHAR.Saw,
  [ThreatType.Flamethrower]: TILECHAR.Flamethrower,
  [ThreatType.ElectricCoil]: TILECHAR.ElectricCoil,
} satisfies Record<ThreatType, TILECHAR>;

export const TILE_CHAR_TO_THREAT_TYPE = {
  [TILECHAR.Mine]: ThreatType.Mine,
  [TILECHAR.Bomb]: ThreatType.Bomb,
  [TILECHAR.LaserDiode]: ThreatType.LaserDiode,
  [TILECHAR.ExplodableBarrel]: ThreatType.ExplodableBarrel,
  [TILECHAR.Barricade]: ThreatType.Barricade,
  [TILECHAR.Spikes]: ThreatType.Spikes,
  [TILECHAR.WallSpikes]: ThreatType.WallSpikes,
  [TILECHAR.Saw]: ThreatType.Saw,
  [TILECHAR.Flamethrower]: ThreatType.Flamethrower,
  [TILECHAR.ElectricCoil]: ThreatType.ElectricCoil,
} satisfies Record<ThreatTileChar, ThreatType>;

export const THREAT_TYPE_TO_FLOOD_FILL_TILE: Record<ThreatType, FloodFillTile> =
  {
    [ThreatType.None]: 0,
    [ThreatType.Mine]: FloodFillTile.ThreatMine,
    [ThreatType.Bomb]: FloodFillTile.ThreatBomb,
    [ThreatType.LaserDiode]: FloodFillTile.ThreatLaserDiode,
    [ThreatType.ExplodableBarrel]: FloodFillTile.ThreatExplodableBarrel,
    [ThreatType.Barricade]: FloodFillTile.ThreatBarricade,
    [ThreatType.Spikes]: FloodFillTile.ThreatSpikes,
    [ThreatType.WallSpikes]: FloodFillTile.ThreatWallSpikes,
    [ThreatType.Saw]: FloodFillTile.ThreatSaw,
    [ThreatType.Flamethrower]: FloodFillTile.ThreatFlamethrower,
    [ThreatType.ElectricCoil]: FloodFillTile.ThreatElectricCoil,
  } satisfies Record<ThreatType, FloodFillTile>;

export const FLOOD_FILL_TILE_TO_THREAT_TYPE: Record<
  ThreatFloodFillTile,
  ThreatType
> = {
  [FloodFillTile.None]: 0,
  [FloodFillTile.ThreatMine]: ThreatType.Mine,
  [FloodFillTile.ThreatBomb]: ThreatType.Bomb,
  [FloodFillTile.ThreatLaserDiode]: ThreatType.LaserDiode,
  [FloodFillTile.ThreatExplodableBarrel]: ThreatType.ExplodableBarrel,
  [FloodFillTile.ThreatBarricade]: ThreatType.Barricade,
  [FloodFillTile.ThreatSpikes]: ThreatType.Spikes,
  [FloodFillTile.ThreatWallSpikes]: ThreatType.WallSpikes,
  [FloodFillTile.ThreatSaw]: ThreatType.Saw,
  [FloodFillTile.ThreatFlamethrower]: ThreatType.Flamethrower,
} satisfies Record<ThreatFloodFillTile, ThreatType>;

type SwitchTileChar = TILECHAR.Button;

type SwitchFloodFillTile = FloodFillTile.None | FloodFillTile.SwitchButton;

export const SWITCH_TYPE_TO_TILE_CHAR: Record<SwitchType, TILECHAR> = {
  [SwitchType.None]: TILECHAR.None,
  [SwitchType.Button]: TILECHAR.Button,
} satisfies Record<SwitchType, TILECHAR>;

export const TILE_CHAR_TO_SWITCH_TYPE: Record<SwitchTileChar, SwitchType> = {
  [TILECHAR.Button]: SwitchType.Button,
} satisfies Record<SwitchTileChar, SwitchType>;

export const SWITCH_TYPE_TO_FLOOD_FILL_TILE: Record<SwitchType, FloodFillTile> =
  {
    [SwitchType.None]: FloodFillTile.None,
    [SwitchType.Button]: FloodFillTile.SwitchButton,
  } satisfies Record<SwitchType, FloodFillTile>;

export const FLOOD_FILL_TILE_TO_SWITCH_TYPE: Record<
  SwitchFloodFillTile,
  SwitchType
> = {
  [FloodFillTile.None]: SwitchType.None,
  [FloodFillTile.SwitchButton]: SwitchType.Button,
} satisfies Record<SwitchFloodFillTile, SwitchType>;

type PushableFloodFillTile = (
  | FloodFillTile.PushableBox1
  | FloodFillTile.PushableBox1B
  | FloodFillTile.PushableBox2
  | FloodFillTile.PushableBox2B
  | FloodFillTile.PushableBox2R
  | FloodFillTile.PushableMirrorNE
  | FloodFillTile.PushableMirrorNW
  | FloodFillTile.PushableMirrorSE
  | FloodFillTile.PushableMirrorSW
  | FloodFillTile.PushableYuzu
);

export const PUSHABLE_TYPE_TO_FLOOD_FILL_TILE: Record<PushableType, FloodFillTile> =
  {
    [PushableType.None]: FloodFillTile.None,
    [PushableType.Box1]: FloodFillTile.PushableBox1,
    [PushableType.Box1B]: FloodFillTile.PushableBox1B,
    [PushableType.Box2]: FloodFillTile.PushableBox2,
    [PushableType.Box2B]: FloodFillTile.PushableBox2B,
    [PushableType.Box2R]: FloodFillTile.PushableBox2R,
    [PushableType.MirrorNE]: FloodFillTile.PushableMirrorNE,
    [PushableType.MirrorNW]: FloodFillTile.PushableMirrorNW,
    [PushableType.MirrorSE]: FloodFillTile.PushableMirrorSE,
    [PushableType.MirrorSW]: FloodFillTile.PushableMirrorSW,
    [PushableType.Yuzu]: FloodFillTile.PushableYuzu,
  } satisfies Record<PushableType, FloodFillTile>;

export const FLOOD_FILL_TILE_TO_PUSHABLE_TYPE: Record<PushableFloodFillTile, PushableType> =
  {
    [FloodFillTile.PushableBox1]: PushableType.Box1,
    [FloodFillTile.PushableBox1B]: PushableType.Box1B,
    [FloodFillTile.PushableBox2]: PushableType.Box2,
    [FloodFillTile.PushableBox2B]: PushableType.Box2B,
    [FloodFillTile.PushableBox2R]: PushableType.Box2R,
    [FloodFillTile.PushableMirrorNE]: PushableType.MirrorNE,
    [FloodFillTile.PushableMirrorNW]: PushableType.MirrorNW,
    [FloodFillTile.PushableMirrorSE]: PushableType.MirrorSE,
    [FloodFillTile.PushableMirrorSW]: PushableType.MirrorSW,
    [FloodFillTile.PushableYuzu]: PushableType.Yuzu,
  } satisfies Record<PushableFloodFillTile, PushableType>;
