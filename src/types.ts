import type P5 from "p5";

type Vector = P5.Vector;

/**
 * USAGE:
 *
 * ```
 * function* testEnumerator(): IEnumerator {
 *   for (let i = 1; i < 11; i++) {
 *     console.log(i);
 *     yield* waitForTime(1000);
 *   }
 * }
 * ```
 */
export type IEnumerator = Generator<IEnumerator | null, IEnumerator | void, null | undefined>;

export enum Orientation {
  Vertical,
  Horizontal,
  Mixed,
}

/**
 * actions are unique, singleton coroutines, meaning that only one coroutine of a type can run at a time
 */
export enum Action {
  FadeMusic = 'FadeMusic',
  ExecuteQuotesMode = 'ExecuteQuotesMode',
  SetTitleVariant = 'SetTitleVariant',
  ChangeMusicLowpass = 'ChangeMusicLowpass',
  GameOver = 'GameOver',
  Invincibility = 'Invincibility',
  AcquireArmor = 'AcquireArmor',
  WeightLoss = 'WeightLoss',
  Electrocution = 'Electrocution',
  Burnination = 'Burnination',
  EpicDeath = 'EpicDeath',
  BossTransition = 'BossTransition',
  OpenDoors = 'OpenDoors',
}

export type ActionKey = keyof typeof Action
export interface QueryParams {
  enableWarp: boolean,
  enableQuoteMode: boolean,
  showFps: boolean,
}

export enum AppMode {
  StartScreen,
  Game,
  Quote,
  OST,
  Leaderboard,
}

export enum Episode {
  None = 0,
  E1,
  E2,
  E3,
}

export enum GameMode {
  Normal,
  Casual,
  Cobra,
  Arcade,
  Tutorial,
}

export enum DIR {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
  N = 'UP',
  S = 'DOWN',
  W = 'LEFT',
  E = 'RIGHT',
}

export enum MOVE {
  Nil = 0,
  UP = 1,
  DOWN = 2,
  LEFT = 3,
  RIGHT = 4,
  TURN_R = 5,
  TURN_L = 6,
  UTURN_R = 7,
  UTURN_L = 8,
  STRAFE_R = 9,
  STRAFE_L = 10,
}

export interface PlayerState {
  position: Vector,
  didMoveLastFrame: boolean,
  direction: DIR,
  directionToFirstSegment: DIR,
  directionLastHit: DIR,
}

export interface ClickState {
  x: number,
  y: number,
  didReceiveInput: boolean,
  directionToPoint: DIR,
}

export interface ScreenShakeState {
  offset: Vector,
  timeSinceStarted: number,
  timeSinceLastStep: number,
  magnitude: number,
  timeScale: number,
}

/**
   * 1 => easy
   *
   * 2 => medium
   *
   * 3 => hard
   *
   * 4 => ultra
   */
export type DifficultyIndex = 1 | 2 | 3 | 4;

export interface Difficulty {
  /**
   * 1 => easy
   *
   * 2 => medium
   *
   * 3 => hard
   *
   * 4 => ultra
   */
  index: DifficultyIndex,
  applesMod: number,
  scoreMod: number,
  bonusMod: number,
  speedStart: number,
  speedLimit: number,
  speedSteps: number,
  sprintLimit: number,
  invincibilityTime: number,
}


export enum DamageType {
  None = 0,
  HitBarrier,
  HitDoor,
  HitSelf,
  HitLock,
  QuantumEntanglement,
  HitMine,
  Explosive,
  Electrocution,
  SpikePierce,
  SawCut,
  Burn,
  MortalRuin,
  MortalRuinHide,
}

export enum InputType {
  Keyboard,
  Gamepad,
}

export type RecentMove = DIR | null
export type RecentMoves = [RecentMove, RecentMove, RecentMove, RecentMove];
export type RecentMoveTimings = [number, number, number, number];

/**
 * Stats that are unique to a save slot.
 */
export interface BaseStats {
  score: number,
  numDeaths: number,
  numLevelsCleared: number,
  numLevelsEverCleared: number,
  /**
   * total points scored, regardless of deaths (resets on new game)
   */
  numPointsEverScored: number,
  /**
   * total apples eaten, regardless of deaths (resets on new game)
   */
  numApplesEverEaten: number,
  totalGameTimeElapsed: number,
  /**
   * true at game start. Set to false when any mistake is made.
   */
  perfect: boolean,
  /**
   * true at game start. Set to false when any level is completed with any apples remaining.
   */
  noApplesLeft: boolean,
}

/**
 * Stats for a current game session.
 */
export interface Stats extends BaseStats {
  // -- level-specific stats --
  applesEatenThisLevel: number,
  totalLevelTimeElapsed: number,
  blueKeyCollected: boolean,
  yellowKeyCollected: boolean,
  redKeyCollected: boolean,
  anyPowerupCollected: boolean,
  minesRemaining: number,
}

export interface GameState {
  appMode: AppMode,
  gameMode: GameMode,
  episode: Episode,
  isPreloaded: boolean,
  isGameStarted: boolean,
  isGameStarting: boolean,
  isPaused: boolean,
  isMoving: boolean,
  isSprinting: boolean, // is user holding down shift key?
  isRewinding: boolean,
  isButtonPressed: boolean,
  isMovingPushable: boolean,
  isLost: boolean,
  isTrapped: boolean,
  isGameWon: boolean,
  isDoorsOpen: boolean,
  isExitingLevel: boolean,
  isExited: boolean,
  isInvertedColors: boolean,
  isDeathIlluminating: boolean,
  lightsOn: boolean,
  globalLightOverride?: number,
  hasKeyYellow: boolean,
  hasKeyRed: boolean,
  hasKeyBlue: boolean,
  levelIndex: number,
  /**
   * The actual time elapsed from the start of the level
   */
  actualTimeElapsed: number,
  /**
   * The time elapsed since the player started moving
   */
  timeElapsed: number,
  timeSinceLastMove: number,
  timeSinceLastTeleport: number,
  timeSinceHurt: number,
  timeSinceHurtForgiveness: number,
  timeSinceLastInput: number,
  timeSinceInvincibleStart: number,
  timeSinceElectrocutionStart: number,
  timeSinceBurnStart: number,
  timeSinceButtonPressChanged: number,
  timeSinceLungeStart: number,
  /**
   * Time elapsed since the player initiated a reversal (via the Reversible pickup)
   */
  timeSinceReverseStart: number,
  timeSinceSpawnedWeightLossPillPickup: number,
  timeSinceSpawnedAnyPickup: number,
  /**
   * Time elapsed since the player would have moved into an obstacle (hit grace period).
  */
  timeSinceGraceStarted: number,
  /**
    * Time since the player was protected from a hit by armor
    */
  timeSinceArmorProtection: number,
  /**
   * The time elapsed since the player picked up armor
   */
  timeSinceArmorPickup: number,
  /**
  * The progression amount for acquiring an item: range [0, 1]
  */
  acquireProgression: number,
  lives: number,
  /**
   * The number of collisions the player has accumulated since the start of the level
   */
  collisions: number,
  /**
   * desired speed
   */
  targetSpeed: number,
  /**
   * actual speed
   */
  currentSpeed: number,
  /**
   * Speed modifier when pushing something: range [0, 1]
   */
  pushSpeedMod: number,
  /**
   * Number of snake movements (used for cycling footstep sounds)
   */
  steps: number,
  /**
   * Number of lunge steps remaining
   */
  lungeStepsRemaining: number,
  /**
   * Pity system for pickup spawns [0-1]
   */
  pity: number,
  frameCount: number,
  numTeleports: number,
  lastHurtBy: DamageType,
  nextLevel: Level | null,
  inputType: InputType,
}

export enum LightPalette {
  None = 0,
  AmberViolet,
}

export enum LightType {
  Point,
  DirectionalSpotlight,
}

export interface LightSource {
  radius: number,
  falloff: number,
  strength: number,
  type: LightType,
}

export enum PushableType {
  None = 0,
  Box1,
  Box1B,
  Box2,
  Box2B,
  Box2R,
  MirrorNE,
  MirrorNW,
  MirrorSE,
  MirrorSW,
  Yuzu,
}

export const PUSHABLE_TYPE_MAX = Math.max(...Object.values(PushableType).filter(v => typeof v === 'number')) + 1;

export interface EngineState {
  level: Level,
  difficulty: Difficulty,
  moves: DIR[], // moves that the player has queued up
  recentMoves: RecentMoves, // most recent moves that the snake has performed
  recentMoveInputs: RecentMoves, // most recent inputs that the player has performed that would result in a move. Discards duplicate move attempts.
  recentInputs: RecentMoves, // most recent player inputs (always captured, never filtered or discarded)
  recentInputTimes: RecentMoveTimings, // timing of the most recent inputs that the player has performed (always captured)
  barriers: Barrier[], // permanent structures that damage the snake
  doors: Vector[], // like barriers, except that they disappear once the player has "cleared" a level (player must still exit the level though)
  decoratives1: Vector[], // bg decorative elements
  decoratives2: Vector[], // bg decorative elements
  keys: Key[], // unlock locks
  locks: Lock[], // unlockable barriers
  passablesMap: Record<number, boolean>, // map of barriers that become passable when doors open
  barriersMap: Record<number, BarrierType>, // map of barriers (obstacles or walls that the snake can hit)
  doorsMap: Record<number, boolean>, // map of doors - blocks that disappear once conditions are met
  pickupsMap: Record<number, Pickup | null>, // map of pickup items, powerups, etc.
  nospawnsMap: Record<number, boolean>, // no-spawns are designated spots on the map where an apple cannot spawn
  keysMap: Record<number, Key | null>,
  locksMap: Record<number, Lock | null>,
  diffSelectMap: Record<number, number>, // difficulty selection map
  portals: Record<PortalChannel, Vector[]>,
  portalsMap: Record<number, Portal>,
  threatsMap: Record<number, ThreatType>,
  lasersMap: Record<number, LaserCell>,
  switchesMap: Record<number, SwitchType>,
  pipesMap: Record<number, PipeConnection>,
  pipeCapsMap: Record<number, PipeConnection>,
  flamesMap: Record<number, boolean>,
  illuminationMap: Record<number, number>,
  annotations: Record<number, MapAnnotation>,
  pipeOverrides: Record<number, PipeConnection>,
  snekDamage: Record<number, DamageType>,
  lightSources: Record<number, LightSource>,
  pushables: Record<number, PushableType>,
}

export interface Outfit {
  exclusive: WearableFrame, // pirate costume, luchador masks, etc.
  hat: WearableFrame,
  eyes: WearableFrame,
  threads: WearableFrame,
  hair: WearableFrame,
}

export interface HeldItems {
  armor: number,
  reversibles: number,
}

export interface DrawState {
  shouldDrawApples: boolean,
  shouldDrawKeysLocks: boolean,
  shouldDrawActionFG: boolean,
  shouldRecalculateLasers: boolean,
}

export interface LoopState {
  interval: NodeJS.Timeout | null,
  timePrevMs: number,
  timeAccumulatedMs: number,
  timeScale: number,
  deltaTime: number,
}

export interface Tutorial {
  needsMoveControls: boolean,
  needsRewindControls: boolean,
}

export enum ResolutionMode {
  None = 0,
  PixelPerfect,
  FillScreen,
}

export interface DebugSettings {
  easyExit: boolean,
  disableTransitions: boolean,
}

export interface BaseGameSettings {
  musicVolume: number,
  sfxVolume: number,
  isScreenShakeDisabled: boolean,
  resolutionMode: ResolutionMode,
  fullScreen: boolean,
}

export interface GameSettings extends BaseGameSettings {
  debug: DebugSettings,
  setEasyExit: (val: boolean) => void,
  setDisableTransitions: (val: boolean) => void,
}

export type LevelId = string;

export enum Achievement {
  None = 0,
  ReachSecretLevel = 10,
  ReachSecretLevelLootRoom = 20,
  ReachSecretLevelSnekadiaDark = 21,
  EnterOSTMode = 40,
  CollectAllWearableItems = 50,
  BeatAnyLevelPerfect = 60,
  BeatAnyLevelUltra = 61,
  BeatAnyLevelNoHeartsLeft = 70,
  BeatEpisode1 = 80,
  BeatEpisode2 = 90,
  BeatEpisode3 = 100,
  BeatGameAllLevelsPerfect = 110,
  BeatGameZeroDeaths = 120,
  BeatGame100PercentApples = 130,
  BeatGame = 140,
  BeatGameHard = 150,
  BeatGameUltra = 160,
  BeatGameCobra = 170,
  BeatGameUltraCobra = 180,
  BeatLevelSnekadia = 190,
  BeatLevelTechnician = 200,
  BeatLevelXFactor = 210,
  BeatLevelSurvive = 220,
  BeatLevelEndurance = 230,
  BeatLevelBaitSwitch_EarlyExit = 240,
  BeatLevelRuins_NoYellowKey = 250,
  BeatLevelRuins_PerfectAllGates = 260,
  BeatLevelSurvive_NoRedKey = 270,
  BeatLevelEndurance_NoPowerupsUsed = 280,
  BeatLevelOrdnanceVault_PerfectAllMines = 290,
  SpeedRun = 300,
  SpeedRunDeathless = 310,
  SpeedRunUltraCobra = 320,
  ArcadeScoreMillionPoints = 330,
  ArcadeSurviveOneHour = 340,
  DieFromHitWall = 350,
  DieFromHitSelf = 360,
  DieFromTrappedSelf = 361,
  DieFromHitLockedGate = 370,
  DieFromHitMine = 380,
  DieFromSpikes = 390,
  DieFromLaser = 400,
  DieFromExplosion = 410,
  DieFromSawCut = 420,
  DieFromBurn = 430,
}

export interface SaveSlotData {
  lastLevelId: string,
  lives: number,
  episode: Episode,
  gameMode: GameMode,
  difficulty: DifficultyIndex,
  wearablesUnlocked: Record<WearableFrame, boolean>,
  stats: BaseStats,
  heldItems: HeldItems,
  outfit: Outfit,
}

export enum SaveSlot {
  Unset = 0,
  Slot1,
  Slot2,
  Slot3,
}

export interface SaveData {
  isCobraModeUnlocked: boolean,
  /**
   * History of levels completed during any play session
   */
  completion: Record<LevelId, Record<DifficultyIndex, LevelCompletion>>,
  achievements: Partial<Record<Achievement, boolean>>,
  slot1: SaveSlotData | null,
  slot2: SaveSlotData | null,
  slot3: SaveSlotData | null,
}

export interface LevelCompletion {
  completed: boolean
  perfect: boolean
  bestTime: number
}

export interface EditorStoreData {
  author: string,
}

export interface Palette {
  background: string,
  playerHead: string,
  playerTail: string,
  playerTailStroke: string,
  barrier: string,
  barrierStroke: string,
  apple: string,
  appleStroke: string,
  door: string,
  doorStroke: string,
  deco1: string,
  deco1Stroke: string,
  deco2: string,
  deco2Stroke: string,
}

export interface ExtendedPalette extends Palette {
  barrierBorderLight: string,
  barrierBorderDark: string,
  passable: string,
  passableStroke: string,
  passableBorderLight: string,
  passableBorderDark: string,
}

export interface ColorReplacementPalette {
  dark: P5.Color,
  main: P5.Color,
  light: P5.Color,
  alt: P5.Color,
}

export enum TitleVariant {
  GrayBlue,
  Gray,
  Green,
  Red,
  Sand,
  Yellow,
}

export enum LevelType {
  Level = 0,
  Maze,
  WarpZone,
}

export interface Area {
  name: string;
  levels: Level[];
}

export interface Level{
  id: string,
  type?: LevelType,
  name: string,
  timeToClear: number,
  applesToClear: number,
  layout: string,
  layoutV2?: string,
  colors: ExtendedPalette,
  numApplesStart?: number,
  growthMod?: number,
  growthOverride?: number,
  extraHurtGraceTime?: number,
  snakeStartSizeOverride?: number,
  snakeStartDirectionOverride?: DIR,
  snakeSpawnPointOverride?: number,
  disableAppleSpawn?: boolean,
  disableNormalLoseMessages?: boolean,
  disableWallCollision?: boolean,
  quickExit?: boolean,
  moveAtLevelStart?: boolean,
  showTitle?: boolean,
  showQuoteOnLevelWin?: boolean,
  isWinGame?: boolean,
  playWinSound?: boolean,
  extraLoseMessages?: LoseMessage[],
  portalExitConfig?: Partial<Record<PortalChannel, PortalExitMode>>,
  // titleScene?: (p5: P5, gfx: P5.Graphics, sfx: SFXInstance, fonts: FontsInstance, callbacks: SceneCallbacks) => Scene,
  renderInstructions?: (gfx: P5 | P5.Graphics, renderer: IRenderer, state: GameState, palette: Palette) => void
  musicTrack?: MusicTrack,
  titleVariant?: TitleVariant,
  globalLight?: number,
  lightPalette?: LightPalette,
  /**
   * Start level with all lights turned off. Note - a scene must manually turn isDeathIlluminating off.
   */
  startDark?: boolean,
  nextLevelMap?: Record<number, Level>,
  appleSlowdownMod?: number,
  speedLimit?: number,
  applesModOverride?: number,
  /**
   * pickup drop config by "frame" (number of apples eaten)
   */
  pickupDropsByFrame?: Record<number, PickupDrop>,
  /**
   * general pickup drop configs by item type
   *
   * usage:
   * ```
   * pickupDrops: {
   *   [ItemDropType.Invincibility]: true, // use base likelihood (default 1)
   *   [ItemDropType.Mine]: 2, // likelihood multiplier
   *   [ItemDropType.Armor]: { 1: true, 2: true, 3: 0.5, 4: false }, // by difficulty
   * },
   * ```
   */
  pickupDrops?: Partial<Record<ItemDropType, boolean | number | Record<DifficultyIndex, boolean | number>>>,
  pickupTypes?: PickupType[],
  /**
   * coord for armor drop when all items are eaten
   */
  armorDrop?: number,
  recordProgressAsLevel?: Level,
  author?: string,
  numLocks?: number;
  /**
   * Par level finish time in milliseconds
   */
  parTime?: number;
  pipeVariant?: PipeVariant;
  /**
   * Field mutated during runtime - keep track of snek death locations (used to draw gore fx)
   */
  deathLocations?: Record<number, boolean>,
  annotations?: Record<number, MapAnnotation>,
  pipeOverrides?: Record<number, PipeConnection>,
  pushables?: Record<number, PushableType>,
}

export enum BossStateMachine {
  None = 0,
  Intro,
  Fighting,
  TakingDamage,
  Dying,
  Defeated,
}
export enum BossDamage {
  None = 0,
  Activating,
  Inflicting,
  Post,
}
export enum BossAgro {
  None = 0,
  L1,
  L2,
  L3,
  L4,
}

export enum BossIntro {
  None = 0,
  Initial,
  Quick,
}

export type BossStartArgs = [
  p5: P5,
  gfx: P5.Graphics,
  sfx: ISFX,
  es: EngineState,
  gameState: GameState,
  player: PlayerState,
  segments: ICollection & IVectorList,
  difficulty: DifficultyIndex,
  musicPlayer: IMusicPlayer,
  fonts: FontsInstance,
  spriteRenderer: ISpriteRenderer,
  callbacks: SceneCallbacks,
  renderLoop: () => void,
];

export interface Boss {
  getStateMachine: () => BossStateMachine,
  getHP: () => number;
  intro: (...args: BossStartArgs) => Scene,
  quickIntro: (...args: BossStartArgs) => Scene,
  start: () => void,
  cleanup: () => void,
  tick: (deltaTime: number) => void,
  draw: (deltaTime: number) => void,
  // spawnNextItemOverride: () => boolean, // false=fallback to default item spawn
}

export interface IRenderer {
  reset: () => void
  tick: () => void
  drawBackground: (color: string, gfxBG: P5.Graphics, gfxFG: P5.Graphics) => void
  drawStaticGraphics: (gfx: P5.Graphics) => void
  invalidateStaticCache: () => void
  clearGraphicalComponent: (component: P5.Graphics) => void
  drawGraphicalComponent: (component: P5.Graphics, x: number, y: number) => void
  drawGraphicalComponentStatic: (gfx: P5.Graphics, component: P5.Graphics, x: number, y: number) => void
  drawSquare: (x: number, y: number, background: string, lineColor: string, options: DrawSquareOptions) => void
  drawSquareStatic: (gfx: P5.Graphics, x: number, y: number, background: string, lineColor: string, options: DrawSquareOptions) => void
  drawSquareCustom: (component: P5 | P5.Graphics, x: number, y: number, background: string, lineColor: string, options: DrawSquareOptions) => void
  drawSquareBorder: (x: number, y: number, mode: 'light' | 'dark', strokeColor: string, overrideColor: boolean) => void
  drawSquareBorderStatic: (gfx: P5.Graphics, x: number, y: number, mode: 'light' | 'dark', strokeColor: string, overrideColor: boolean) => void
  drawSquareBorderCustom: (component: P5 | P5.Graphics, x: number, y: number, mode: 'light' | 'dark', strokeColor: string, overrideColor: boolean) => void
  drawX: (x: number, y: number, color: string, blockDivisions: number) => void
  drawXStatic: (gfx: P5.Graphics, x: number, y: number, color: string, blockDivisions: number) => void
  drawXCustom: (component: P5 | P5.Graphics, x: number, y: number, color: string, blockDivisions: number) => void
  drawBasicSquare: (x: number, y: number, color: P5.Color, size: number) => void
  drawCaptureMode: () => void
  drawPlayerMoveArrows: (gfx: P5 | P5.Graphics, vec: Vector, currentMove: DIR) => void
  drawTutorialMoveControls: (gfx: P5 | P5.Graphics) => void
  drawTutorialRewindControls: (gfx: P5 | P5.Graphics, playerPosition: Vector, canRewind: boolean) => void
  drawTutorialTurnControls: (gfx: P5 | P5.Graphics, x: number, y: number) => void
  drawSprintControls: (gfx: P5 | P5.Graphics, x: number, y: number) => void
  drawDifficultySelect: (gfx: P5 | P5.Graphics, backgroundColor: string) => void
  drawDifficultySelectCobra: (gfx: P5 | P5.Graphics, backgroundColor: string) => void
  drawRightUI: (gfx: P5 | P5.Graphics, armorCount: number, reversablesCount: number) => void
  drawPortal: (portal: Portal, showDeathColours: boolean, options: DrawSquareOptions) => void
}

export interface ISpriteRenderer {
  loadImages: () => void
  loadEditorImages: () => void
  setThemedAppleImage: (palette: ExtendedPalette) => void,
  setThemedBorderImages: (palette: ExtendedPalette) => void,
  setThemedDoorImage: (palette: ExtendedPalette) => void,
  setThemedSegmentImage: (background: string, lineColor: string) => void,
  drawImage3x3: (image: Image, x: number, y: number, rotation?: number, alpha?: number, screenshakeMul?: number, frame?: number, frames?: number) => void,
  drawImage3x3Custom: (gfx: P5 | P5.Graphics, image: Image, x: number, y: number, rotation?: number, alpha?: number, screenshakeMul?: number, frame?: number, frames?: number) => void,
  drawImage3x3Static: (gfx: P5 | P5.Graphics, image: Image, x: number, y: number, rotation?: number, alpha?: number, screenshakeMul?: number, frame?: number, frames?: number) => void,
  drawSpritesheetAnim3x3: (gfx: P5 | P5.Graphics, sprite: SpritesheetImage | SpritesheetRange, x: number, y: number, elapsed?: number) => void,
  drawSpritesheetAnim3x3Static: (gfx: P5 | P5.Graphics, image: SpritesheetImage | SpritesheetRange, x: number, y: number, elapsed?: number) => void,
  drawSprite3x3: (gfx: P5 | P5.Graphics, image: SpritesheetImage, x: number, y: number, frame?: number, rotation?: number, alpha?: number) => void,
  drawSprite3x3Static: (gfx: P5 | P5.Graphics, image: SpritesheetImage, x: number, y: number, frame?: number) => void,
  drawSpritesheetAnim1x1: (gfx: P5 | P5.Graphics, sprite: SpritesheetImage | SpritesheetRange, x: number, y: number, elapsed?: number, rotation?: number, alpha?: number, screenshakeMul?: number) => void,
  drawSpritesheetAnim1x1Static: (...args: Parameters<ISpriteRenderer['drawSpritesheetAnim1x1']>) => void,
  drawSprite1x1: (gfx: P5 | P5.Graphics, image: SpritesheetImage, x: number, y: number, frame?: number, rotation?: number, alpha?: number, screenshakeMul?: number) => void,
  drawSprite1x1Static: (gfx: P5 | P5.Graphics, image: SpritesheetImage, x: number, y: number, frame?: number, rotation?: number, alpha?: number, screenshakeMul?: number) => void,
  drawImage1x1Static: (...args: Parameters<ISpriteRenderer['drawImage1x1']>) => void,
  drawImage1x1: (gfx: P5 | P5.Graphics, image: Image, x: number, y: number, rotation?: number, alpha?: number, screenshakeMul?: number, frame?: number, frames?: number) => void,
  drawImage: (image: Image, x: number, y: number, gfx: P5 | P5.Graphics, alpha?: number, offset?: number, rotation?: number) => void,
  drawImageStatic: (gfx: P5 | P5.Graphics, image: Image, x: number, y: number, alpha?: number, offset?: number) => void,
  getImageWidth: (image: Image) => number,
  getImageHeight: (image: Image) => number,
  drawSpritesheetAnim: (gfx: P5 | P5.Graphics, image: Image, x: number, y: number, frames: number, timePerFrame: number, elapsed: number) => void,
}

export interface DrawSquareOptions {
  is3d?: boolean,
  size?: number,
  rotation?: number,
  strokeSize?: number,
  optimize?: boolean,
  screenshakeMul?: number,
}

export enum KeyChannel {
  Yellow,
  Red,
  Blue,
}

export interface Key {
  channel: KeyChannel,
  position: Vector,
}

export interface Lock extends Key {
  coord: number,
}

export enum BarrierType {
  Unset = 0,
  Default,
  Skull,
  SkullThemed,
  Indent,
  IndentThemed,
  FireTile,
  Flat,
  FlatThemed,
  Pyramid,
  PyramidThemed,
  ExitSign,
  Radar,
  ComputerChip,
  MetalPlate,
  Panel0,
  Panel1,
  Panel2,
  Panel3,
  Panel4,
  Panel5,
  Brick,
  BrickWhite,
  BrickThemed,
  Stone,
  StoneThemed,
  PanelWhite,
  CompPanel,
  GrateWhite,
  GrateYellow,
  Ruby,
  FanDuct,
  ExhaustPlate,
  MetalPlate2,
  Glass,
  PanelCircuit0,
  PanelCircuit1,
  PanelMolten0,
  PanelMolten1,
  PanelLight,
  PanelSciBox,
  PanelSciPillar,
  WarningLight,
}
export const BARRIER_TYPE_MAX = Math.max(...Object.values(BarrierType).filter(v => typeof v === 'number')) + 1;

export interface Barrier {
  type: BarrierType,
  vec: Vector,
}

export enum SwitchType {
  None = 0,
  Button,
}
export const SWITCH_TYPE_MAX = Math.max(...Object.values(SwitchType).filter(v => typeof v === 'number')) + 1;

export enum PipeVariant {
  None = 0,
  Green,
  Orange,
  White,
  Cobalt,
  Flat,
  Themed1,
  Themed2,
  Themed3,
}

export const FLAG_NORTH = 1;
export const FLAG_SOUTH = 2;
export const FLAG_WEST = 4;
export const FLAG_EAST = 8;

// note - ordering based on bitmask
export enum PipeConnection {
  Unset = 0,
  // Neighbor bitmask
  // ------  EWSN
  N,    // 0b0001
  S,    // 0b0010
  NS,   // 0b0011
  W,    // 0b0100
  NW,   // 0b0101
  SW,   // 0b0110
  NSW,  // 0b0111
  E,    // 0b1000
  NE,   // 0b1001
  SE,   // 0b1010
  NSE,  // 0b1011
  WE,   // 0b1100
  NWE,  // 0b1101
  SWE,  // 0b1110
  NSWE, // 0b1111
  Barrier,
  Door,
  DoorOpen,
  Cap,
  Island, // special case - no neighbors
}

export enum MapAnnotation {
  None = 0,
  L1,
  L2,
  L3,
  L4,
  L5,
  L6,
  L7,
  L8,
  L9,
  LA,
  ForceDirN,
  ForceDirS,
  ForceDirW,
  ForceDirE,
  Exit,
}

export interface LevelPickup {
  type: PickupType,
  vec: Vector,
}

export interface LevelThreat {
  type: ThreatType,
  vec: Vector,
}

export interface LevelSwitch {
  type: SwitchType,
  vec: Vector,
}

export enum ThreatType {
  None = 0,
  Mine,
  Bomb,
  LaserDiode,
  ExplodableBarrel,
  Barricade,
  Spikes,
  WallSpikes,
  Saw,
  Flamethrower,
  ElectricCoil,
}
export const THREAT_TYPE_MAX = Math.max(...Object.values(ThreatType).filter(v => typeof v === 'number')) + 1;

export enum ThreatFlag {
  // note - max bitmask flag is 1 << 31
  None = 0,
  Crit = 1 << 0,
  SiblingN = 1 << 1,
  SiblingS = 1 << 2,
  SiblingW = 1 << 3,
  SiblingE = 1 << 4,
  Activating = 1 << 5,
  NoDamage = 1 << 6,
  VariantA = 1 << 10,
  VariantB = 1 << 11,
  VariantC = 1 << 12,
  VariantD = 1 << 13,
}

export enum LaserType {
  None = 0,
  Red,
  Blue,
  Warn,
}

export interface LaserCell {
  orientation: Orientation,
  type: LaserType,
  coordDiodeA: number,
  coordDiodeB: number,
  damageActive: boolean,
}

export enum FloodFillTile {
  None,
  Passable,
  Barrier,
  BarrierSkull,
  BarrierSkullThemed,
  BarrierIndent,
  BarrierIndentThemed,
  BarrierFireTile,
  BarrierFlat,
  BarrierFlatThemed,
  BarrierPyramid,
  BarrierPyramidThemed,
  BarrierExitSign,
  BarrierRadar,
  BarrierComputerChip,
  BarrierMetalPlate,
  BarrierPanel0,
  BarrierPanel1,
  BarrierPanel2,
  BarrierPanel3,
  BarrierPanel4,
  BarrierPanel5,
  BarrierBrick,
  BarrierBrickWhite,
  BarrierBrickThemed,
  BarrierStone,
  BarrierStoneThemed,
  BarrierPanelWhite,
  BarrierCompPanel,
  BarrierGrateWhite,
  BarrierGrateYellow,
  BarrierRuby,
  BarrierFanDuct,
  BarrierExhaustPlate,
  BarrierMetalPlate2,
  BarrierGlass,
  BarrierPanelCircuit0,
  BarrierPanelCircuit1,
  BarrierPanelMolten0,
  BarrierPanelMolten1,
  BarrierPanelLight,
  BarrierPanelSciBox,
  BarrierPanelSciPillar,
  BarrierWarningLight,
  Door,
  Deco1,
  Deco2,
  Apple,
  Portal0,
  Portal1,
  Portal2,
  Portal3,
  Portal4,
  Portal5,
  Portal6,
  Portal7,
  Portal8,
  Portal9,
  KeyYellow,
  KeyRed,
  KeyBlue,
  LockYellow,
  LockRed,
  LockBlue,
  Nospawn,
  ThreatMine,
  ThreatBomb,
  ThreatLaserDiode,
  ThreatExplodableBarrel,
  ThreatBarricade,
  ThreatSpikes,
  ThreatWallSpikes,
  ThreatSaw,
  ThreatFlamethrower,
  ThreatElectricCoil,
  PickupInvincibility,
  PickupReversibility,
  PickupArmor,
  PickupHealthPack,
  PickupWeightLossPill,
  SwitchButton,
  Pipe,
  PushableBox1,
  PushableBox1B,
  PushableBox2,
  PushableBox2B,
  PushableBox2R,
  PushableMirrorNE,
  PushableMirrorNW,
  PushableMirrorSE,
  PushableMirrorSW,
  PushableYuzu,
};

export enum Initiator {
  None = 0,
  UI,
  User,
  TitleScreen,
  SettingsMenu,
  LevelSelectMenu,
  MainMenu,
}

export interface NewGameArgs {
  levelId: string,
  episode: number,
  gameMode: number,
}

type ArguableInputAction = (
  | InputAction.NewGame
  | InputAction.LoadGame
  | InputAction.WarpToLevel
  | InputAction.SetDifficulty
);

export type CallAction = {
  (action: InputAction.NewGame, p0: NewGameArgs): void,
  (action: InputAction.LoadGame, p0: SaveSlotData): void,
  (action: InputAction.WarpToLevel, p0: string): void,
  (action: InputAction.SetDifficulty, p0: DifficultyIndex): void,
  (action: Exclude<InputAction, ArguableInputAction>): void,
};

export enum InputAction {
  None = 0,
  ForceRerender,
  HideStartScreen,
  ShowTitleScreen,
  HideTitleScreen,
  ConfirmGotoTitleScreen,
  ConfirmQuitGame,
  ShowSettingsMenu,
  HideSettingsMenu,
  ShowLevelSelectMenu,
  HideLevelSelectMenu,
  ShowMainMenu,
  HideMainMenu,
  ShowSaveSlotMenu,
  HideSaveSlotMenu,
  ShowGameModeMenu,
  HideGameModeMenu,
  ShowWearablesMenu,
  HideWearablesMenu,
  ShowInGameUI,
  HideInGameUI,
  RetryLevel,
  NewGame,
  LoadGame,
  WarpToLevel,
  SetDifficulty,
  ToggleCasualMode,
  ToggleCobraMode,
  ToggleScreenshakeDisabled,
  TogglePixelPerfect,
  ToggleFullScreen,
  ShowLeaderboard,
  EnterQuoteMode,
  EnterOstMode,
  ProceedToNextReplayClip,
  Pause,
  UnPause,
  ButtonBlinkOn,
  ButtonBlinkOff,
  StartMoving,
  StartRewinding,
  GotoCommunityPage,
  TestAudio,
  ConfirmResetCurrentSaveSlot,
  ResetCurrentSaveSlot,
  CancelResetCurrentSaveSlot,
}

export interface EditorOptions {
  name: string,
  timeToClear: number, // default: 60
  applesToClear: number, // default: 20
  numApplesStart: number, // default: 3
  disableAppleSpawn: boolean, // default: false
  spawnInvincibilityPickups: boolean, // default: false
  spawnMines: boolean, // default: false
  spawnBombs: boolean, // default: false
  spawnBarrels: boolean, // default: false
  spawnLasers: boolean, // default: false
  snakeStartSize: number, // default: START_SNAKE_SIZE
  growthMod: number, // default: 1
  extraHurtGraceTime: number, // default: 0
  globalLight: number, // default: 1
  pipeVariant: PipeVariant,
  palette: Palette,
  portalExitConfig: Record<PortalChannel, PortalExitMode>,
  musicTrack: MusicTrack,
  showAnnotations: boolean,
  showNospawns: boolean,
  showLighting: boolean,
}

export type Maybe<T> = T | null | undefined;

export interface EditorData {
  applesMap: Record<number, Maybe<boolean>>,
  threatsMap: Record<number, Maybe<ThreatType>>,
  switchesMap: Record<number, Maybe<SwitchType>>,
  pipesMap: Record<number, Maybe<boolean>>,
  pushables: Record<number, Maybe<PushableType>>,
  pickupsMap: Record<number, PickupType>,
  barriersMap: Record<number, Maybe<BarrierType>>,
  decoratives1Map: Record<number, Maybe<boolean>>,
  decoratives2Map: Record<number, Maybe<boolean>>,
  doorsMap: Record<number, Maybe<boolean>>,
  keysMap: Record<number, Maybe<KeyChannel>>,
  locksMap: Record<number, Maybe<KeyChannel>>,
  nospawnsMap: Record<number, Maybe<boolean>>,
  passablesMap: Record<number, Maybe<boolean>>,
  portalsMap: Record<number, Maybe<PortalChannel>>,
  annotations: Record<number, MapAnnotation>,
  pipeOverrides: Record<number, PipeConnection>,
  playerSpawnPosition: Vector,
  startDirection: DIR,
  localFilePath: string,
}

export interface EditorDataSlice {
  coord: number,
  apple: Maybe<boolean>,
  threat: Maybe<ThreatType>,
  switch: Maybe<SwitchType>,
  pipe: Maybe<boolean>,
  pickup: Maybe<PickupType>,
  pushable: Maybe<PushableType>,
  barrier: Maybe<BarrierType>,
  deco1: Maybe<boolean>,
  deco2: Maybe<boolean>,
  door: Maybe<boolean>,
  key: Maybe<KeyChannel>,
  lock: Maybe<KeyChannel>,
  nospawn: Maybe<boolean>,
  passable: Maybe<boolean>,
  portal: Maybe<PortalChannel>,
  annotation: Maybe<MapAnnotation>,
  pipeOverride: Maybe<PipeConnection>,
  playerSpawnPosition: Vector,
  startDirection: DIR,
}

export interface LevelData {
  barriers: Barrier[],
  doors: Vector[],
  apples: Vector[],
  threats: LevelThreat[],
  pickups: LevelPickup[],
  switches: LevelSwitch[],
  pipes: Vector[],
  fireTiles: Vector[],
  decoratives1: Vector[],
  decoratives2: Vector[],
  nospawns: Vector[],
  portals: Record<PortalChannel, Vector[]>,
  playerSpawnPosition: Vector,
  keys: Key[],
  locks: Lock[],
  barriersMap: Record<number, BarrierType>,
  passablesMap: Record<number, boolean>,
  doorsMap: Record<number, boolean>,
  decoratives1Map: Record<number, boolean>,
  decoratives2Map: Record<number, boolean>,
  nospawnsMap: Record<number, boolean>,
  keysMap: Record<number, Key>,
  locksMap: Record<number, Lock>,
  portalsMap: Record<number, Portal>,
  diffSelectMap: Record<number, number>,
}

export type LoseMessage = [string] | [string, GetShouldShowLoseMessage];
export type GetShouldShowLoseMessage = (state: GameState, stats: Stats, difficultyIndex: DifficultyIndex) => boolean;

export interface Quote {
  message: string[]
  author?: string
}

export interface FontsInstance {
  variants: FontVariants
  load: () => void
}

export interface FontVariants {
  miniMood: P5.Font
  zicons: P5.Font
  casual: P5.Font
}

export interface ISFX {
  play: (sound: keyof SoundVariants, volume?: number) => void
  playLoop: (sound: keyof SoundVariants, volume?: number) => void
  stop: (sound: keyof SoundVariants) => void
  stopAll: () => void
  load: () => void
  isPlaying: (sound: keyof SoundVariants) => boolean
}

export interface IMusicPlayer {
  setVolume: (volume: number) => void,
  getVolume: () => void,
  isPlaying: (track?: MusicTrack) => boolean,
  play: (track?: MusicTrack, volume?: number, createAnalyser?: boolean, trackElapsed?: boolean) => Promise<AudioInfo>,
  stopAllTracks: (args?: { exclude?: MusicTrack[], unload?: boolean }) => void,
  pause: (track?: MusicTrack) => void,
  halfSpeed: (track?: MusicTrack) => void,
  normalSpeed: (track?: MusicTrack) => void,
  setPlaybackRate: (track: MusicTrack | undefined, rate: number) => void,
  getPlaybackRate: (track: MusicTrack | undefined) => number,
  setLowpassFrequency: (normalizedFreq: number) => void,
  getLowpassFrequency: () => number,
  getTimeElapsed: (track: MusicTrack | undefined) => number,
  load: (track: MusicTrack | undefined) => void,
}


export enum Sound {
  acquirePrey = 'acquirePrey',
  acquireShield = 'acquireShield',
  acquireHealth = 'acquireHealth',
  acquireEpicItem = 'acquireEpicItem',
  acquireEpicItem2 = 'acquireEpicItem2',
  acquireLegendaryItem = 'acquireLegendaryItem',
  alarm = 'alarm',
  alarm2 = 'alarm2',
  burn = 'burn',
  death = 'death',
  doorOpen = 'doorOpen',
  doorOpenHuge = 'doorOpenHuge',
  eat = 'eat',
  electrocuteLoop = 'electrocuteLoop',
  guitarRiff1 = 'guitarRiff1',
  guitarRiff2 = 'guitarRiff2',
  hurt1 = 'hurt1',
  hurt2 = 'hurt2',
  hurt3 = 'hurt3',
  hurtSave = 'hurtSave',
  invincibleLoop = 'invincibleLoop',
  moveStart = 'moveStart',
  pickup = 'pickup',
  pickupInvincibility = 'pickupInvincibility',
  pipe = 'pipe',
  push = 'push',
  rewindLoop = 'rewindLoop',
  shieldSpawn = 'shieldSpawn',
  spawnPickup = 'spawnPickup',
  step1 = 'step1',
  step2 = 'step2',
  stab = 'stab',
  switch = 'switch',
  switch2 = 'switch2',
  switchOff = 'switchOff',
  uiBlip = 'uiBlip',
  uiChip = 'uiChip',
  uiChipLoop = 'uiChipLoop',
  uiConfirm = 'uiConfirm',
  unlock = 'unlock',
  unlockAbility = 'unlockAbility',
  warp = 'warp',
  waterSplash = 'waterSplash',
  winGame = 'winGame',
  winLevel = 'winLevel',
  xplode = 'xplode',
  xplode3 = 'xplode3',
  xplodeLong = 'xplodeLong',
  xpound = 'xpound',
}

export interface SfxSound {
  play: () => void
  stop: () => void
  volume: ((volume?: number) => number)
  loop: ((val?: boolean) => boolean)
  playing: () => boolean
}

export interface AudioInfo {
  path: string,
  /**
   * duration in seconds
   */
  durationMs: number,
  loop: boolean,
}

// export type SoundVariants = Record<keyof typeof Sound, Howl>
export type SoundVariants = Record<keyof typeof Sound, SfxSound>


export enum MusicTrack {
  None = '__NO_TRACK__',
  simpleTime = '01-simpletime5.wav',
  conquerer = '02-conquerer.wav',
  transient = '03-transient-4-LOOP.wav',
  lordy = '04-lordy.wav',
  champion = '05-champion-2.wav',
  dangerZone = '06-dangerzone-2.wav',
  aqueduct = '07-aqueduct.wav',
  creeplord = '08-creeplord-2.wav',
  moneymaker = '09-snekmoney5.wav',
  factorio = '10-factorio2.wav',
  observer = '11-observer.wav',
  skycastle = '12-skycastle.wav',
  shopkeeper = '13-shopkeeper-storyteller.wav',
  stonemaze = '14-stoneways-clausterphobia-2.wav',
  woorb = '15-woorb.wav',
  gravy = '16-gravy.wav',
  lostcolony = '17-lost-colony.wav',
  reconstitute = '18-reconstitute.wav',
  ascension = '19-ascension.wav',
  backrooms = '20-dillema.wav',
  slyguy = '21-slyguy.wav',
  overture = '22-snek-overture.wav',
  whimsey = '31-whimsey.mp3',
  drone = '00-drone.wav',
  full_simpleTime = '01-simpletime5-full.wav',
  full_transient = '03-transient-4-FULL.wav',
  full_dangerZone = '06-dangerzone-FULL.wav',
  full_creeplord = '08-creeplord-FULL-2.wav',
  full_slyguy = '21-slyguy-FULL.wav',
  full_moneymaker = '09-snekmoney-FULL3.wav',
  slime_dangerman = '90-dangerman_180.mp3',
  slime_exitmusic = '91-exitmusic_245.mp3',
  slime_megacreep = '92-megacreep_120.mp3',
  slime_monsterdance = '93-monsterdance_150.mp3',
  slime_rollcredits = '94-rollcredits_110.mp3',
}

export type UnlockedMusicTracks = Record<MusicTrack, boolean>

export interface AnimationData {
  frames: number,
  timePerFrame: number,
  /**
   * Set explicit time per each frame. Array length must match number of frames.
   */
  durations?: number[],
  /**
   * Whether animation plays once and stops on the last frame. Default=false
   */
  oneShot?: boolean,
  /**
   * Specify which frame to cycle back to for animation loop
   */
  loopFrameOffset?: number,
  /**
   * Specify explicit frame width
   */
  frameWidth?: number,
  /**
   * Specify explicit frame height
   */
  frameHeight?: number,
}

export interface AnimationDataForRange extends AnimationData {
  src: SpritesheetImage,
  offset: number,
}

export enum Image {
  __TEST__ = '__TEST__',
  ThemedAppleSheet = '__apple-sheet-rendered-at-runtime__',
  ThemedBarrierSkull = '__barrier-skull-rendered-at-runtime__',
  ThemedBarrierIndent = '__barrier-indent-rendered-at-runtime__',
  ThemedBarrierFlat = '__barrier-flat-rendered-at-runtime__',
  ThemedBarrierPyramid = '__barrier-pyramid-rendered-at-runtime__',
  ThemedBarrierBrick = '__barrier-bricks-rendered-at-runtime__',
  ThemedBarrierStone = '__barrier-stone-rendered-at-runtime__',
  ThemedPortalColumns = '__barrier-portal-columns-rendered-at-runtime__',
  ThemedPipes1 = '__pipes1-rendered-at-runtime__',
  ThemedPipes2 = '__pipes2-rendered-at-runtime__',
  ThemedPipes3 = '__pipes3-rendered-at-runtime__',
  ThemedPipeCap1 = '__pipecap1-rendered-at-runtime__',
  ThemedPipeCap2 = '__pipecap2-rendered-at-runtime__',
  ThemedPipeCap3 = '__pipecap3-rendered-at-runtime__',
  ThemedDoor = '__door-rendered-at-runtime__',
  ThemedDoorAlt = '__door-alt-rendered-at-runtime__',
  ThemedSegmentNE = '__segment-ne-rendered-at-runtime__',
  ThemedSegmentSE = '__segment-se-rendered-at-runtime__',
  ThemedSegmentSW = '__segment-sw-rendered-at-runtime__',
  ThemedSegmentNW = '__segment-nw-rendered-at-runtime__',
  ThemedSegmentMortalRuin = '__segment-mortal-ruin-rendered-at-runtime__',
  ThemedButtN = '__butt-n-rendered-at-runtime__',
  ThemedButtW = '__butt-w-rendered-at-runtime__',
  ThemedButtS = '__butt-s-rendered-at-runtime__',
  ThemedButtE = '__butt-e-rendered-at-runtime__',
  AppleTemplateSheet = 'snek-apple-sheet.png',
  SnekHead = 'snek-head.png',
  SnekHeadDead = 'snek-head-dead.png',
  SegmentsSheet = 'snek-segments-sheet.png',
  SnekButt = 'snek-butt.png',
  ControlsKeyboardMove = 'controls-keyboard-move2.png',
  ControlsKeyboardTurn = 'controls-keyboard-uturn-sheet.png',
  ControlsKeyboardDelete = 'controls-keyboard-delete.png',
  ControlsKeyboardSprint = 'controls-keyboard-sprint.png',
  ControlsGamepadMove = 'controls-gamepad-move.png',
  ControlsGamepadTurn = 'controls-gamepad-turn.png',
  ControlsGamepadRewind = 'controls-gamepad-rewind.png',
  ControlsGamepadSprint = 'controls-gamepad-sprint.png',
  ControlsMouseLeft = 'controls-mouse-left.png',
  KeySheet = 'snek-key2.png',
  LockSheet = 'snek-lock.png',
  Shield = 'snek-shield.png',
  ShieldSpawn = 'snek-shield-spawn.png',
  PickupArrows = 'pickup-arrows.png',
  UIKeysSheet = 'snek-smkey2-sheet.png',
  UIShieldSheet = 'snek-shield-sm.png',
  UILocked = 'ui-locked.png',
  UIFlamesheet = 'ui-flame-sheet-2.png',
  Darken = 'darken2.png',
  EditorSelection = 'editor-selection.png',
  EditorSelectionBlue = 'editor-selection-blue.png',
  EditorSelectionRed = 'editor-selection-red.png',
  EditorAnnotationsSheet = 'editor-annotations.png',
  MineSheet = 'snek-mine-sheet.png',
  ThreatSheet16 = 'snek-threats-16.png',
  ThreatSheet48 = 'snek-threats-48.png',
  ButtonSheet = 'snek-button.png',
  ThreatWallSpikesSheet = 'snek-threat-wall-blades.png',
  ThreatSawSheet = 'snek-threat-saw-blade-16.png',
  ThreatFlameSheet = 'snek-threat-flame.png',
  ExplosionSheet = 'snek-explosion-sheet.png',
  Explosion3Sheet = 'snek-explosion-3.png',
  SmokeSheet = 'snek-smoke.png',
  BigSmokeSheet = 'snek-smoke-big.png',
  PuffSheet = 'snek-puff.png',
  WearablesSheet = 'snek-wearables.png',
  DoorLightSheet = 'snek-door-light-sheet.png',
  DoorOpenSheet = 'snek-door-open.png',
  PreyGrubSheet = 'snek-prey-grub.png',
  PreyAntSheet = 'snek-prey-ant.png',
  PreyMouseSheet = 'snek-prey-mouse.png',
  PreyGrasshopperSheet = 'snek-prey-grasshopper.png',
  FireSheet = 'snek-fire6.png',
  TileSheet16 = 'snek-tiles-16.png',
  TileSheet48 = 'snek-tiles-48.png',
  PipesSheet = 'snek-pipes.png',
  PickupsSheet = 'snek-pickups.png',
  Pickups2Sheet = 'snek-pickups-2.png',
  PickupOutlineYellowSheet = 'snek-pickup-outline-yellow.png',
  PickupOutlineBlueSheet = 'snek-pickup-outline-blue.png',
  Points500 = 'snek-points-500.png',
  Points1000 = 'snek-points-1000.png',
  Points2000 = 'snek-points-2000.png',
  Points5000 = 'snek-points-5000.png',
  Points10000 = 'snek-points-10000.png',
  BossComponents = 'snek-boss-components.png',
  BossTechnician = 'snek-boss-technician.png',
  BossHealthbar = 'snek-boss-healthbar.png',
  WarningLight = 'snek-warning-light.png',
  PushableSheet = 'snek-box.png',
}

export type ThemedImage =
  | Image.ThemedAppleSheet
  | Image.ThemedBarrierIndent
  | Image.ThemedBarrierSkull
  | Image.ThemedBarrierFlat
  | Image.ThemedBarrierPyramid
  | Image.ThemedBarrierBrick
  | Image.ThemedBarrierStone
  | Image.ThemedPortalColumns
  | Image.ThemedDoor
  | Image.ThemedDoorAlt
  | Image.ThemedSegmentNE
  | Image.ThemedSegmentSE
  | Image.ThemedSegmentSW
  | Image.ThemedSegmentNW
  | Image.ThemedSegmentMortalRuin
  | Image.ThemedButtN
  | Image.ThemedButtW
  | Image.ThemedButtS
  | Image.ThemedButtE
  | Image.ThemedPipes1
  | Image.ThemedPipes2
  | Image.ThemedPipes3
  | Image.ThemedPipeCap1
  | Image.ThemedPipeCap2
  | Image.ThemedPipeCap3
;

// a range of sprites selected from a larger spritesheet
export enum SpritesheetRange {
  None = 1000, // segment test
  DiodeCrit,
  DiodeBlue,
  DiodeRed,
  LaserBlue,
  LaserRed,
  Bomb,
  BombCrit,
  Barrel,
  BarrelFireA,
  BarrelFireB,
  BarrelRupture,
  BarricadeDeploy,
  BarricadeRetract,
  Spikes,
  WallSpikesDeploy,
  WallSpikesRetract,
  WallSpikesDeathOverlay,
  SawActive,
  SawOff,
  FireTile,
  FlamethrowerActive,
  FlamethrowerOff,
  BigSmokeActive,
  BigSmokeOff,
  Burn,
  BossTileCircuitOff,
  BossTileCircuitWeak,
  BossTileCircuitHit,
  BossTechnicianIdle,
  BossTechnicianHurt,
  ElectricCoil,
  BossHPMain,
  BossHPDissolve,
  BossHPEmpty,
  WarningLightOn,
  Yuzu,
}
export const SPRITESHEET_RANGE_MAX = Math.max(...Object.values(SpritesheetRange).filter(v => typeof v === 'number')) + 1;

export type SpritesheetImage =
  | Image.__TEST__
  | Image.ThemedAppleSheet
  | Image.ThemedPipes1
  | Image.ThemedPipes2
  | Image.ThemedPipes3
  | Image.DoorOpenSheet
  | Image.KeySheet
  | Image.LockSheet
  | Image.SegmentsSheet
  | Image.MineSheet
  | Image.ExplosionSheet
  | Image.Explosion3Sheet
  | Image.SmokeSheet
  | Image.BigSmokeSheet
  | Image.PuffSheet
  | Image.FireSheet
  | Image.TileSheet16
  | Image.TileSheet48
  | Image.PipesSheet
  | Image.PickupsSheet
  | Image.Pickups2Sheet
  | Image.UIKeysSheet
  | Image.WearablesSheet
  | Image.DoorLightSheet
  | Image.PreyGrubSheet
  | Image.PreyAntSheet
  | Image.PreyMouseSheet
  | Image.PreyGrasshopperSheet
  | Image.Points500
  | Image.Points1000
  | Image.Points2000
  | Image.Points5000
  | Image.Points10000
  | Image.Shield
  | Image.ShieldSpawn
  | Image.PickupOutlineYellowSheet
  | Image.PickupOutlineBlueSheet
  | Image.UIShieldSheet
  | Image.ThreatSheet16
  | Image.ThreatSheet48
  | Image.ButtonSheet
  | Image.ThreatWallSpikesSheet
  | Image.ThreatSawSheet
  | Image.ThreatFlameSheet
  | Image.EditorAnnotationsSheet
  | Image.BossComponents
  | Image.BossTechnician
  | Image.BossHealthbar
  | Image.ControlsKeyboardTurn
  | Image.WarningLight
  | Image.PushableSheet
;

export enum Threat48Frame {
  None = 0,
  RedTarget0,
  RedTarget1,
  RedTarget2,
  YellowTarget0,
  YellowTarget1,
  YellowTarget2,
  Barrel,
  BarrelFireA0,
  BarrelFireA1,
  BarrelFireA2,
  BarrelFireA3,
  BarrelFireB0,
  BarrelFireB1,
  BarrelFireB2,
  BarrelFireB3,
  BarrelRupture0,
  BarrelRupture1,
  BarrelRupture2,
  BarrelRupture3,
  Burn0,
  Burn1,
  Burn2,
  Burn3,
}
export const FRAME_COUNT_THREAT_48 = Math.max(...Object.values(Threat48Frame).filter(v => typeof v === 'number'));

export enum Tile16Frame {
  None = 0,
  Skull,
  SkullThemed,
  Indent,
  IndentThemed,
  Flat,
  FlatThemed,
  Pyramid,
  PyramidThemed,
  Door1Themed,
  Door2Themed,
  GlassOverlay,
  ExitSign,
  Radar,
  ComputerChip,
  MetalPlate,
  Panel0,
  Panel1,
  Panel2,
  Panel3,
  Panel4,
  Panel5,
  Brick,
  BrickWhite,
  BrickThemed,
  Stone,
  StoneThemed,
  StoneBlue,
  PanelWhite,
  CompPanel,
  GrateWhite,
  GrateYellow,
  Ruby,
  FanDuct,
  FanDuct2,
  ExhaustPlate,
  MetalPlate2,
  Glass,
  PanelCircuit0,
  PanelCircuit1,
  PanelMolten0,
  PanelMolten1,
  PanelLightOff,
  PanelLightOn,
  PanelSciBox,
  PanelSciPillar,
}

export enum Threat16Frame {
  None = 0,
  DiodeOff,
  DiodeCrit0,
  DiodeCrit1,
  DiodeLightRed,
  DiodeLightBlue,
  DiodeRed0,
  DiodeRed1,
  DiodeRed2,
  DiodeRed3,
  DiodeBlue0,
  DiodeBlue1,
  DiodeBlue2,
  DiodeBlue3,
  LaserRed0,
  LaserRed1,
  LaserRed2,
  LaserRed3,
  LaserBlue0,
  LaserBlue1,
  LaserBlue2,
  LaserBlue3,
  ClawMount,
  ClawArm,
  ClawOpen,
  ClawClosed,
  Bomb0,
  Bomb1,
  Bomb2,
  Bomb3,
  BombCrit0,
  BombCrit1,
  BombCrit2,
  BombCrit3,
  FlamethrowerActive,
  FlamethrowerOff,
  WarningSignYellow,
  WarningSignRed0,
  WarningSignRed1,
  ElectricCoil0,
  ElectricCoil1,
  ElectricCoil2,
  ElectricCoil3,
  Bolt1,
  Bolt2,
  Bolt3,
  BoltMid1,
  BoltMid2,
  BoltMid3,
}
export const FRAME_COUNT_THREAT_16 = Math.max(...Object.values(Threat16Frame).filter(v => typeof v === 'number'));

export enum ButtonSheetFrame {
  None = 0,
  Button1Ready,
  Button1Off,
  Button2Ready,
  Button2Off,
  BarricadeActive0,
  BarricadeActive1,
  BarricadeActive2,
  BarricadeCollapse0,
  BarricadeCollapse1,
  BarricadeCollapse2,
  SpikeDeathOverlay,
  SpikeBlood,
  SpikeBloodRetracted,
  SpikeRetracted,
  SpikeActive0,
  SpikeActive1,
  SpikeActive2,
  SpikeActive3,
  SpikeActive4,
  SpikeActive5,
}

export enum ThreatWallSpikesFrame {
  None = 0,
  Retracted,
  Active0,
  Active1,
  Active2,
  Active3,
  Active4,
  Active5,
  Active6,
  Active7,
  Active8,
  Active9,
  Retract0,
  Retract1,
  Retract2,
  Retract3,
  DeathOverlay,
  Blood,
}

export enum ThreatSawFrame {
  None = 0,
  Retracted,
  Active0,
  Active1,
  Active2,
  Active3,
  Active4,
  Active5,
  Active6,
  Active7,
  Active8,
  Retract0,
  Retract1,
}

export enum ThreatFlameFrame {
  None = 0,
  Start0,
  Start1,
  Active0,
  Active1,
  Active2,
  Active3,
  Off0,
  Off1,
  Off2,
  Off3,
}

export enum SegmentFrame {
  None = 0,
  Test,
  Path,
  SkelSegment1,
  SkelSegment2,
  SkelSegTurn,
  SkelHead,
  Carnage,
  SegmentB,
  SegmentDark,
  SegmentE,
  ButtE,
  ButtN,
  ButtW,
  ButtS,
}

export enum WearableFrame {
  None = 0,
  CowboyHat,
  ChefHat,
  IndianaJonesHat,
  Sunglasses,
  Monocle,
  TechVisor,
  Glasses,
  Aviators,
  _ThinGlasses,
  Mustache,
  BanditMask,
  PirateOutfit,
  CatEars,
  Horns,
  NinjaBlue,
  NinjaPurple,
  BaseballCap,
  VikingHelmet,
  LuchadoreMaskRed,
  LuchadoreMaskBlue,
  MexicanBlanket,
  RoyalCape,
  Crown,
  Cone,
  Crusher,
  CrusherSeg1,
  CrusherSeg2,
}

export enum BossComponentFrame {
  None = 0,
  TileCircuitOff,
  TileCircuitWeak0,
  TileCircuitWeak1,
  TileCircuitWeak2,
  TileCircuitWeak3,
  TileCircuitHit0,
  TileCircuitHit1,
}

export enum PushableFrame {
  None = 0,
  Box1,
  Box1B,
  Box2,
  Box2B,
  Box2R,
  _unused_mirror_1,
  MirrorWood,
  MirrorMetal,
  Yuzu1,
  Yuzu2,
}

export enum WearableType {
  None = 0,
  Exclusive, // pirate costume, luchador masks, etc.
  Hat,
  Eyes,
  Threads,
  Hair,
}

export enum ExplosionType {
  None = 0,
  Small = 1,
  Large = 2,
}

export enum SmokeType {
  None = 0,
  Small = 1,
  Large = 2,
  LargeDissipate = 3,
}

export interface Scene {
  draw: () => void
  keyPressed: (event?: object) => void
  cleanup: () => void
  action: () => IEnumerator
}

export interface SceneCallbacks {
  readonly onSceneStart?: () => void
  readonly onSceneEnded?: () => void
  readonly onEscapePress?: () => void
}

export interface SceneCachedBindings {
  readonly draw: () => void
  readonly keyPressed: (event?: object) => void
}

export enum ReplayMode {
  Disabled = 'Disabled',
  Capture = 'Capture',
  Playback = 'Playback',
}

export interface Replay {
  mode: ReplayMode,
  levelId?: string,
  levelIndex: number,
  levelName: string,
  difficulty: Difficulty,
  applesToSpawn: [number, number][],
  positions: Record<number, [number, number]>
  timeCaptureStarted: string,
  shouldProceedToNextClip: boolean,
  lastFrame: number,
}

export enum PortalExitMode {
  InvertDirection,
  SameDirection,
}

interface XMove { type: 'x', x: number }
interface YMove { type: 'y', y: number }
export type SnekMove  = XMove | YMove;

export interface Portal {
  position: Vector
  link?: Vector
  exitMode: PortalExitMode
  channel: PortalChannel
  group: number
  hash: number,
  index: number,
}

export type PortalChannel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export enum UINavDir {
  Prev,
  Next,
  Up,
  Down,
  Left,
  Right,
}

export type UINavEventHandler = (navDir: UINavDir) => boolean;
export type UIInteractHandler = () => boolean;
export type UICancelHandler = () => boolean;

export interface UIHandler {
  handleUINavigation: UINavEventHandler,
  handleUIInteract: UIInteractHandler,
  handleUICancel: UICancelHandler,
}

export interface GraphicalComponents {
  deco1: P5.Graphics,
  deco2: P5.Graphics,
  barrier: P5.Graphics,
  barrierPassable: P5.Graphics,
  door: P5.Graphics,
  apple: P5.Graphics,
  snakeHead: P5.Graphics,
  snakeSegment: P5.Graphics,
}

export interface EditorGraphicalComponents extends GraphicalComponents {
  nospawn: P5.Graphics,
}

export interface ParticleSystem2 {
  emit: (x: number, y: number) => void,
  opt1: EmitterOptions,
  opt2?: EmitterOptions,
  opt3?: EmitterOptions,
}

export interface IGateUnlockParticleSystem2 {
  emit: (x: number, y: number, channel: KeyChannel) => void,
}

export interface EmitterOptions {
  gradientIndex: number,
  originOffset: number,
  lifetime: number,
  burst: number,
  spawnDelay: number,
  spawnOverTime: number,
  speed: number,
  speedVariance: number,
  scaleStart: number,
  scaleEnd: number,
  scaleVariance: number,
  loop: boolean,
  orbit: number,
  randomizeSpawnPos?: boolean,
  easingFnc?: (x: number) => number,
}

export enum ItemDropType {
  None = 0,
  Invincibility,
  Armor,
  Mine,
  Bomb,
  ExplodableBarrel,
  LaserDiode,
  Spikes,
  HealthPack,
  WeightLossPill,
  Reversibility,
  Pickup,
}

export enum PickupRarity {
  None = 0,
  Common, // 100
  Rare, // 500
  Epic, // 2000
  Legendary, // 5000
  Galactic, // 10000
}

export enum PickupType {
  None = 0,
  // --- snek-pickups.ase ---
  Invincibility,
  Reversibility,
  Armor,
  HealthPack,
  WeightLossPill,
  // common items
  Cheese,
  Carrot,
  Potato,
  Tomato,
  Onion,
  Cabbage,
  Broccoli,
  Mushroom,
  BreadLoaf,
  Cucumber,
  // rare items
  Pretzel,
  Taco,
  Drumstick,
  Burger,
  PizzaSlice,
  HotDog,
  Egg,
  Fries,
  Candy,
  ChocolateBar,
  Popsicle,
  Lollipop,
  Muffin,
  Croisant,
  Baguette,
  Cupcake,
  Donut,
  // epic items
  Banana,
  Watermelon,
  Mango,
  Grapes,
  Kiwi,
  Orange,
  Cherries,
  Pear,
  Peach,
  Lemon,
  Lime,
  // legendary items
  Strawberry,
  GoldenApple,
  RainbowCake,
  Sushi,
  Milkshake,
  ChiliPepper,
  // --- snek-pickups-2.ase ---
  __PICKUPS2_OFFSET__,
  // sweet treats
  CherryPie,
  ChocolateCake,
  Cheesecake,
  PumpkinMuffin,
  ChocolateMuffin,
  ChocolateCupcake,
  BigCake,
  NeopolitanIceCream,
  Popsicle2,
  ChocolatePopsicle,
  Cupcake2,
  StrawberryIceCreamCone,
  Donut2,
  Donut3,
  Peppermint,
  CandyGreen,
  Oreo,
  Cookie,
  ChocolateBar2,
  Nouget,
  Pie1, // dutch apple
  Pie2, // pecan
  Pie3, // pumpkin
  Pie4,
  Pie5,
  // meats
  Meat1,
  Meat2,
  Meat3,
  Meat4,
  Meat5,
  Meat6,
  Meat7,
  Meat8,
  Meat9,
  Bone,
  // vegetables
  Turnip,
  Eggplant,
  Mushroom2,
  Vidalia1,
  Vidalia2,
  Pickle,
  Mushroom3,
  Tomato2,
  Lettuce,
  Carrot2,
  Garlic,
  Celery,
  PotatoSprouts,
  Mint,
  Jalapeño,
  Habañero,
  ChiliPepper2,
  Burger2,
  Taco2,
  Burrito,
  PizzaSlice2,
  PizzaPie,
  Quiche1,
  Quiche2,
  Sushi2,
  Dish1,
  Dish2,
  BowlSoup,
  Steak,
  FishPurple,
  ShrimpRaw,
  ShrimpCooked,
  Shishkabob,
  Fish1,
  Fish2,
  Fish3,
  Tuna,
  Eel,
  Cheese2,
  Egg2,
  BreadLoaf2,
  Cracker,
  Peanut,
  Chestnut,
  Walnut,
  Coconut,
  Honeypot,
  Butter,
  Salt,
  // fruits
  BananaBunch,
  Apple,
  AppleGreen,
  Strawberry2,
  Grapes2, // green
  Grapes3, // red
  Watermelon2,
  Pear2,
  Orange2,
  // drinks
  Milk,
  Cocktail,
  Cappuccino,
  Coffee,
  Latte,
  WaterVase,
  Beer1,
  Beer2,
  // potions
  PotionGreen,
  PotionRed,
  PotionHealth,
}
export const PICKUP_TYPE_MAX = Math.max(...Object.values(PickupType).filter(v => typeof v === 'number')) + 1;

export enum PreyType {
  None = 0,
  Grub,
  FieldMouse,
  Ant,
  Grasshopper,
}

export interface PreySpawn {
  /**
   * Define prey spawns - drops are by num apples eaten, not frame
   */
  dropsByFrame: Record<number, PreyType> | undefined,
}

export interface WithLifetime<T> {
  lifetime: number,
  type: T,
}

export interface Pickup extends WithLifetime<PickupType> {}

export interface PickupDrop {
  likelihood: number,
  type: ItemDropType,
}

export interface ICollection {
  existsAt: (x: number, y: number) => boolean,
  existsAtCoord: (coord: number) => boolean,
  getClosestTraversalDistance: (x: number, y: number) => number,
  getIndexAtCoord: (coord: number) => number,
}

export interface ILengthable {
  length: number,
}

export interface IPreyList extends ICollection, ILengthable {
  add: (x: number, y: number, preyType: PreyType) => boolean,
  tick: (deltaTime: number) => boolean,
  wasAtCoord: (coord: number, timeWindow: number) => number,
  getTypeByCoord: (coord: number) => PreyType,
  remove: (x: number, y: number) => void
  removeByCoord: (coord: number) => void,
  hasFlagAt: (x: number, y: number, flag: number) => boolean,
  addFlagAt: (x: number, y: number, flag: number) => void,
  hasFlagForAny: (flag: number) => boolean,
}

export interface IAppleList extends ICollection, IRemovable, ILengthable {
  add: (x: number, y: number) => void,
}

export interface IVectorList extends ICollection {
  add: (x: number, y: number) => void,
  addVec: (vec: Vector) => void,
  remove: (index: number) => void,
  containsCoord: (coord: number) => boolean,
  length: number,
  setVec: (index: number, vec: Vector | undefined) => void,
  get: (index: number) => (Vector | undefined),
  every: (predicate: (vec: Vector) => boolean) => boolean,
}

export enum RemovalReason {
  None = 0,
  LifetimeExpired,
  PickedUp,
  Explode,
  Overwrite,
}

export interface IRemovableWithReason {
  remove: (x: number, y: number, reason: RemovalReason) => void,
  removeByCoord: (coord: number, reason: RemovalReason) => void,
}

export interface IRemovable {
  remove: (x: number, y: number) => void,
  removeByCoord: (coord: number) => void,
}

export interface IFlaggable {
  enabledAt: (x: number, y: number) => boolean,
  hasFlagAt: (x: number, y: number, flag: number) => boolean,
  addFlagAt: (x: number, y: number, flag: number) => void,
  removeFlagAt: (x: number, y: number, flag: number) => void,
  bulkAddFlag: (flag: number) => void;
  bulkRemoveFlag: (flag: number) => void;
}

export interface IAnimationList extends ICollection, IFlaggable, IRemovableWithReason {
  readonly length: number,
  setName: (incoming: string) => void,
  reset: () => void,
  fillFromMap: (map: Record<number, boolean>, lifetime: number, img: SpritesheetImage | SpritesheetRange) => void,
  getLength: () => number,
  getMaxLength: () => number,
  getNumTimesDidChange: () => number,
  forEach: (iteratee: (coord: number) => void) => void,
  tick: (deltaTime: number) => boolean,
  add: (x: number, y: number, lifetime: number, img: SpritesheetImage | SpritesheetRange, type?: number, opts?: AddAnimationListItemOptions) => void,
  restart: (x: number, y: number) => void,
  removeByCoord: (coord: number, reason: RemovalReason) => void,
  remove: (x: number, y: number, reason: RemovalReason) => void,
  existsAtVec: (vec: Vector) => boolean,
  existsAtCoord: (coord: number, type?: number) => boolean,
  getIndexAtCoord: (coord: number) => number,
  getIndex: (x: number, y: number) => number,
  existsAt: (x: number, y: number, type?: number) => boolean,
  enabledAt: (x: number, y: number) => boolean,
  enable: (x: number, y: number) => void,
  disable: (x: number, y: number) => void,
  getElapsedByVec: (vec: Vector) => number,
  getElapsedByCoord: (coord: number) => number,
  getElapsed: (x: number, y: number) => number,
  getFrame: (x: number, y: number) => number,
  getLifetime: (x: number, y: number) => number,
  setLifetimeByCoord: (coord: number, lifetime: number) => void,
  setLifetime: (x: number, y: number, lifetime: number) => void,
  setSprite: (x: number, y: number, img: SpritesheetImage | SpritesheetRange) => void,
  getTimeRemaining: (x: number, y: number) => number,
  getClosestTraversalDistance: (x: number, y: number) => number,
  getTypeByCoord: (coord: number) => number,
  getType: (x: number, y: number) => number,
  hasFlagAt: (x: number, y: number, flag: number) => boolean,
  addFlagAt: (x: number, y: number, flag: number) => void,
  removeFlagAt: (x: number, y: number, flag: number) => void,
  bulkAddFlag: (flag: number) => void,
  bulkRemoveFlag: (flag: number) => void,
}

export interface AddAnimationListItemOptions {
  /**
   * Optional caller-provided flags to set per animation item.
   */
  flags?: number,
  /**
   * Whether animation is playing. Default=true
   *
   * When false, tick() does not increment elapsed time unless disabledImg is provided.
   */
  enabled?: boolean,
  /**
   * Optional image to use as a replacement when disabled. Otherwise, nothing will show.
   */
  disabledImg?: SpritesheetImage | SpritesheetRange,
  /**
   * Set true to replace an existing element when adding a new element.
   */
  replaceExisting?: boolean,
  /**
   * Optional initial elapsed time.
   */
  elapsed?: number,
}

export interface AStarSearchOptions {
  seed?: number,
  minWeight?: number,
  maxWeight?: number,
  ignoreThreats?: boolean,
  ignoreObstacles?: boolean,
  sightRange?: number,
  allowDiagonals?: boolean,
}

export interface IAStar {
  reset: () => void,
  setSnekCoord: (coord: number) => void,
  setWall: (x: number, y: number) => void,
  removeWall: (x: number, y: number) => void,
  setObstacle: (x: number, y: number) => void,
  removeObstacle: (x: number, y: number) => void,
  setWallByCoord: (coord: number) => void,
  getNextPathCoord: (fromCoord: number) => void,
  getNextDirX: (fromCoord: number) => number,
  getFinalPathCoord: () => void,
  fleeFromCoord: (coord: number, opts?: AStarSearchOptions) => void,
  fleeFrom: (x: number, y: number, opts?: AStarSearchOptions) => void,
  search: (startx: number, starty: number, endx: number, endy: number, opts?: AStarSearchOptions) => boolean,
  debugPrint: () => void,
}

export interface ICoroutines {
  exists : (id: string) => boolean,
  start : (enumerator: IEnumerator) => string,
  stop : (id: string | null | undefined) => void,
  stopAll : () => void,
  tick : () => void,
  waitForTime : (durationMs: number, callback?: (t: number) => void, allowSkip?: boolean) => IEnumerator,
  waitForAnyKey : (callback?: () => void) => IEnumerator,
  waitForEnterKey : (callback?: () => void) => IEnumerator,
}

export interface Context {
  p5: P5,
  es: EngineState,
  state: GameState,
  loopState: LoopState,
  replay: Replay,
  tutorial: Tutorial,
  drawState: DrawState,
  boss: { current: Boss | null },
  stats: Stats,
  astar: IAStar,
  renderer: IRenderer,
  spriteRenderer: ISpriteRenderer,
  coroutines: ICoroutines,
  sfx: ISFX,
  musicPlayer: IMusicPlayer,
  player: PlayerState,
  heldItems: HeldItems,
  segments: IVectorList,
  apples: IAppleList,
  threats: IAnimationList,
  explosions: IAnimationList,
  shields: IAnimationList,
  shieldSpawns: IAnimationList,
  pickupOutlines: IAnimationList,
  pointsAnim: IAnimationList,
  doorsOpening: IAnimationList,
  fireTiles: IAnimationList,
  lights: IAnimationList,
  puffs: IAnimationList,
  smoke: IAnimationList,
  preyList: IPreyList,
  preySpawn: PreySpawn,

  appleParticleSystem: ParticleSystem2,
  gateUnlockParticleSystem: IGateUnlockParticleSystem2,
  impactParticleSystem: ParticleSystem2,

  startExitParticles: () => void,
  playSound: (sound: Sound, volume?: number, force?: boolean) => void,
  startScreenShake: (magnitude?: number, normalizedTime?: number, timeScale?: number, force?: boolean) => void,
  proceedToNextReplayClip: () => void,
  flashScreen(extraDuration?: number): void,
  renderHeartsUI: () => void,
  renderScoreUI: () => void,
  renderDifficultyUI: () => void,
  renderLevelName: () => void,
  maybeGameOver: () => void,
  onLevelExitStart: () => void,
  onLevelExitFinish: () => void,

  startAction: (enumerator: IEnumerator, actionKey: Action, force?: boolean) => void,
  stopAction: (actionKey: Action) => void,
  clearAction: (actionKey: Action) => void,
  actionRunning: (actionKey: Action) => boolean,
}

export enum SNEKALYTICS_EVENT_TYPE {
  DEATH = 'DEATH',
  WARP = 'WARP',
  WIN_LEVEL = 'WIN_LEVEL',
  WIN_GAME = 'WIN_GAME',
  NEW_GAME = 'NEW_GAME',
  LOAD_GAME = 'LOAD_GAME',
  QUIT_GAME = 'QUIT_GAME',
}
