import type { Vector } from "p5";
import { DIR, GameMode, KeyChannel, Lock, RemovalReason, Sound, ThreatFlag, ThreatType } from "@/types";
import { Context } from "./context";
import { byCoord, checkCollision, COLLISION_MASK_EXCLUDE_PIPES, coordToVec, dirToUnitVector, getCoordIndex, getDifficultyFromIndex, isWithinBlockDistance, outOfBoundsCoord, recalculateLasersMap } from "@/utils";
import { GRIDCOUNT_X, GRIDCOUNT_Y } from "@/constants";
import { getIsStartLevel } from "@/levels/levelUtils";
import { chooseSpawnLocation, spawnExplosionAt, spawnPuffAt } from "./spawning";

export function anySwitchPressed(ctx: Context): boolean {
  const {
    es,
    state,
    player,
    segments,
    preyList,
  } = ctx;
  if (state.isButtonPressed && (state.isExitingLevel || state.isExited)) {
    return true;
  }
  for (let coord = 0; coord < GRIDCOUNT_X * GRIDCOUNT_Y; coord++) {
    if (!es.switchesMap[coord]) continue;
    if (getCoordIndex(player.position) === coord) return true;
    if (segments.existsAtCoord(coord)) return true;
    if (preyList.existsAtCoord(coord)) return true;
    if (es.pushables[coord]) return true;
  }
  return false;
}

export function checkSwitchPressedAtPlayerPosition(ctx: Context): boolean {
  const {
    es,
    state,
    player,
  } = ctx;
  if ((state.isExitingLevel || state.isExited)) {
    return false;
  }
  for (let coord = 0; coord < GRIDCOUNT_X * GRIDCOUNT_Y; coord++) {
    if (!es.switchesMap[coord]) continue;
    if (getCoordIndex(player.position) === coord) return true;
  }
  return false;
}

export function handleSwitches(ctx: Context) {
  const {
    es,
    state,
    drawState,
    segments,
    threats,
    player,
    playSound,
  } = ctx;
  const pressed = anySwitchPressed(ctx);
  if (pressed && !state.isButtonPressed) {
    state.isButtonPressed = true;
    state.timeSinceButtonPressChanged = 0;
    for (let coord = 0; coord < GRIDCOUNT_X * GRIDCOUNT_Y; coord++) {
      if (false
        || es.threatsMap[coord] === ThreatType.Barricade
        || es.threatsMap[coord] === ThreatType.Spikes
        || es.threatsMap[coord] === ThreatType.WallSpikes
        || es.threatsMap[coord] === ThreatType.Saw
        || es.threatsMap[coord] === ThreatType.Flamethrower
      ) {
        byCoord(coord)(threats.disable);
      }
    }
    playSound(Sound.switch, 0.9);
    drawState.shouldDrawActionFG = true;
  } else if (pressed && state.isButtonPressed && player.didMoveLastFrame && checkSwitchPressedAtPlayerPosition(ctx) && state.timeSinceButtonPressChanged > 600) {
    playSound(Sound.switch2, 0.9);
  } else if (!pressed && state.isButtonPressed) {
    state.isButtonPressed = false;
    state.timeSinceButtonPressChanged = 0;
    for (let coord = 0; coord < GRIDCOUNT_X * GRIDCOUNT_Y; coord++) {
      if (false
        || es.threatsMap[coord] === ThreatType.Barricade
        || es.threatsMap[coord] === ThreatType.Spikes
        || es.threatsMap[coord] === ThreatType.WallSpikes
        || es.threatsMap[coord] === ThreatType.Saw
        || es.threatsMap[coord] === ThreatType.Flamethrower
      ) {
        byCoord(coord)(threats.enable);
      }
    }
    playSound(Sound.switchOff, 0.9);
    drawState.shouldDrawActionFG = true;
  }
  // if segment is over a barricade when button is released, keep resetting that cell's elapsed time until segment leaves.
  if (!state.isButtonPressed) {
    for (let coord = 0; coord < GRIDCOUNT_X * GRIDCOUNT_Y; coord++) {
      if (es.threatsMap[coord] === ThreatType.Barricade && segments.existsAtCoord(coord)) {
        byCoord(coord)(threats.restart);
      }
    }
  }
}

export function handleKeyPickup(ctx: Context) {
  const {
    es,
    state,
    drawState,
    player,
    playSound,
  } = ctx;
  // if player is on top of a key, pick it up!
  const index = getCoordIndex(player.position);
  const key = es.keysMap[index];
  if (!key) return;
  if (key.channel === KeyChannel.Yellow) {
    state.hasKeyYellow = true;
    es.keys = es.keys.filter(key => key.channel !== KeyChannel.Yellow);
  } else if (key.channel === KeyChannel.Red) {
    state.hasKeyRed = true;
    es.keys = es.keys.filter(key => key.channel !== KeyChannel.Red);
  } else if (key.channel === KeyChannel.Blue) {
    state.hasKeyBlue = true;
    es.keys = es.keys.filter(key => key.channel !== KeyChannel.Blue);
  }
  es.keysMap[index] = null;
  playSound(Sound.pickup, 0.35);
  drawState.shouldDrawKeysLocks = true;
}

export function handleUnlock(ctx: Context) {
  const { es, state, player } = ctx;
  if (!state.hasKeyYellow && !state.hasKeyRed && !state.hasKeyBlue) {
    return;
  }
  for (let i = 0; i < es.locks.length; i++) {
    if (state.hasKeyYellow && es.locks[i].channel === KeyChannel.Yellow && isWithinBlockDistance(es.locks[i].position, player.position, 1)) {
      unlockGate(ctx, es.locks[i]);
      return;
    }
    if (state.hasKeyRed && es.locks[i].channel === KeyChannel.Red && isWithinBlockDistance(es.locks[i].position, player.position, 1)) {
      unlockGate(ctx, es.locks[i]);
      return;
    }
    if (state.hasKeyBlue && es.locks[i].channel === KeyChannel.Blue && isWithinBlockDistance(es.locks[i].position, player.position, 1)) {
      unlockGate(ctx, es.locks[i]);
      return;
    }
  }
}

function unlockGate(ctx: Context, lockTriggered: Lock) {
  const {
    es,
    threats,
    drawState,
    gateUnlockParticleSystem,
    playSound,
    startScreenShake,
  } = ctx;
  playSound(Sound.doorOpenHuge);
  startScreenShake(0.7, 0.5);
  const group: Record<number, boolean> = {}
  const directionsToCheck: Vector[] = [
    dirToUnitVector(DIR.LEFT),
    dirToUnitVector(DIR.RIGHT),
    dirToUnitVector(DIR.UP),
    dirToUnitVector(DIR.DOWN),
  ]
  const addTouchingLocksToGroup = (lock: Lock) => {
    group[lock.coord] = true;
    for (let i = 0; i < directionsToCheck.length; i++) {
      const index = getCoordIndex(lock.position.copy().add(directionsToCheck[i]));
      if (!group[index] && es.locksMap[index] && es.locksMap[index].channel === lockTriggered.channel) {
        addTouchingLocksToGroup(es.locksMap[index]);
      }
    }
  }
  addTouchingLocksToGroup(lockTriggered);
  const coords = Object.keys(group).map(coordKey => parseInt(coordKey, 10));
  es.locks = es.locks.filter((lock) => {
    if (coords.includes(lock.coord)) {
      es.locksMap[lock.coord] = null;
      gateUnlockParticleSystem.emit(lock.position.x, lock.position.y, lock.channel);
      return false;
    }
    return true;
  });
  drawState.shouldDrawKeysLocks = true;
  drawState.shouldDrawActionFG = true;
  recalculateLasersMap(es, threats);
}

export function handleDifficultySelect(ctx: Context) {
  const { es, player } = ctx;
  if (!getIsStartLevel(ctx.es.level)) return;
  const index = getCoordIndex(player.position);
  const difficultyIndex = es.diffSelectMap[index];
  if (difficultyIndex === undefined) return;
  es.difficulty = getDifficultyFromIndex(difficultyIndex);
}

export function handleSetNextLevel(ctx: Context) {
  const { es, state, player } = ctx;
  if (state.gameMode === GameMode.Arcade) return;
  const nextLevel = es.level.nextLevelMap?.[getCoordIndex(player.position)];
  if (!nextLevel) return;
  state.nextLevel = nextLevel;
}

export function handleMovePushables(ctx: Context): boolean {
  const { es, state, player, threats, apples } = ctx;
  const checkpos = player.position;
  const dir = player.direction;
  const coord = getCoordIndex(checkpos);
  const nextpos = checkpos.copy().add(dirToUnitVector(dir));
  const nextcoord = getCoordIndex(nextpos);
  if (outOfBoundsCoord(coord)) {
    return false;
  }
  if (outOfBoundsCoord(nextcoord)) {
    return false;
  }
  if (!es.pushables[coord] && !es.pushables[nextcoord]) {
    state.isMovingPushable = false;
  }
  if (!es.pushables[coord]) {
    return false;
  }
  if (es.pushables[nextcoord]) {
    return false;
  }
  if (checkCollision(ctx, nextpos, COLLISION_MASK_EXCLUDE_PIPES)) {
    state.isMovingPushable = false;
    return false;
  }
  // remove any threat that may exist at location
  if (es.threatsMap[nextcoord]) {
    threats.addFlagAt(nextpos.x, nextpos.y, ThreatFlag.NoDamage);
    threats.removeByCoord(nextcoord, RemovalReason.Explode);
  }
  // move key to new location
  if (es.keysMap[nextcoord]) {
    const spawncoord = chooseSpawnLocation(ctx, nextcoord, spawncoord => (true
      && !es.keysMap[spawncoord]
      && !es.pickupsMap[spawncoord]
    ));
    if (spawncoord === -1) {
      es.keys = es.keys.filter(key => getCoordIndex(key.position) !== nextcoord);
      es.keysMap[nextcoord] = null;
      spawnExplosionAt(ctx, nextpos.x, nextpos.y);
    } else {
      const key = es.keys.find(key => getCoordIndex(key.position) === nextcoord);
      const spawnpos = coordToVec(spawncoord);
      es.keysMap[spawncoord] = es.keysMap[nextcoord];
      es.keysMap[nextcoord] = null;
      key.position.set(spawnpos);
      spawnPuffAt(ctx, nextpos.x, nextpos.y);
      spawnPuffAt(ctx, spawnpos.x, spawnpos.y);
    }
    ctx.drawState.shouldDrawKeysLocks = true;
    ctx.drawState.shouldDrawActionFG = true;
  }
  // move apple / pickup to new location
  if (apples.existsAtCoord(nextcoord) || es.pickupsMap[nextcoord]) {
    const spawncoord = chooseSpawnLocation(ctx, nextcoord, spawncoord => (true
      && !es.keysMap[spawncoord]
      && !es.pickupsMap[spawncoord]
    ));
    if (spawncoord === -1) {
      es.pickupsMap[nextcoord] = null;
      apples.removeByCoord(nextcoord);
      spawnExplosionAt(ctx, nextpos.x, nextpos.y);
    } else {
      const spawnpos = coordToVec(spawncoord);
      es.pickupsMap[spawncoord] = es.pickupsMap[nextcoord];
      es.pickupsMap[nextcoord] = null;
      apples.removeByCoord(nextcoord);
      apples.add(spawnpos.x, spawnpos.y);
      spawnPuffAt(ctx, nextpos.x, nextpos.y);
      spawnPuffAt(ctx, spawnpos.x, spawnpos.y);
    }
    ctx.drawState.shouldDrawApples = true;
    ctx.drawState.shouldDrawActionFG = true;
  }
  // move pushable
  es.pushables[nextcoord] = es.pushables[coord];
  es.pushables[coord] = undefined;
  state.isMovingPushable = true;
  return true;
}
