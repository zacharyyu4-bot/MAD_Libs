import { BodyRigType, VerbActionType } from '../../types/game';

export interface RigPoseFrame {
  actorX: number;
  actorY: number;
  actorScaleX: number; // Cartoon squash & stretch!
  actorScaleY: number;
  actorRotate: number; // Full body tilt / somersault / lie down
  torsoLean: number;
  headTilt: number;
  mouthOpen: number; // 0..1.4

  // Biped joint angles
  armLAngle: number;
  forearmLAngle: number;
  armRAngle: number;
  forearmRAngle: number;
  legLAngle: number;
  shinLAngle: number;
  legRAngle: number;
  shinRAngle: number;

  // Quadruped joint angles
  frontLegLAngle: number;
  frontLegRAngle: number;
  backLegLAngle: number;
  backLegRAngle: number;
  tailAngle: number;
  rearUpAngle: number;

  // Object state
  objX: number;
  objY: number;
  objScaleX: number;
  objScaleY: number;
  objRotate: number;
  objOpacity: number;

  // Props & comic overlays
  heldProp: 'none' | 'brush' | 'sponge' | 'mic';
  showSfx: boolean;
  sfxX: number;
  sfxY: number;
  showImpact: boolean;
  impactX: number;
  impactY: number;
  smearArc: boolean;
  cameraShakeX: number;
  cameraShakeY: number;
  effectType:
    | 'none'
    | 'crumbs'
    | 'hearts'
    | 'bubbles'
    | 'notes'
    | 'speed'
    | 'splat'
    | 'stars'
    | 'zzz'
    | 'water';
}

const DEFAULT_ACTOR_X = 180;
const DEFAULT_OBJ_X = 425;
const GROUND_Y = 194;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

function easeInOut(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function basePose(): RigPoseFrame {
  return {
    actorX: DEFAULT_ACTOR_X,
    actorY: GROUND_Y,
    actorScaleX: 1,
    actorScaleY: 1,
    actorRotate: 0,
    torsoLean: 0,
    headTilt: 0,
    mouthOpen: 0,
    armLAngle: 24,
    forearmLAngle: -20,
    armRAngle: -24,
    forearmRAngle: -28,
    legLAngle: 15,
    shinLAngle: 6,
    legRAngle: -15,
    shinRAngle: 4,
    frontLegLAngle: 8,
    frontLegRAngle: -8,
    backLegLAngle: 10,
    backLegRAngle: -10,
    tailAngle: 0,
    rearUpAngle: 0,
    objX: DEFAULT_OBJ_X,
    objY: GROUND_Y - 36,
    objScaleX: 1,
    objScaleY: 1,
    objRotate: 0,
    objOpacity: 1,
    heldProp: 'none',
    showSfx: false,
    sfxX: 300,
    sfxY: 66,
    showImpact: false,
    impactX: 380,
    impactY: 145,
    smearArc: false,
    cameraShakeX: 0,
    cameraShakeY: 0,
    effectType: 'none',
  };
}

/** Calm, cheerful breathing idle pose (evaluated at 8 FPS, gentle on kids' eyes) */
export function evaluateIdlePose(elapsedSec: number): RigPoseFrame {
  const p = basePose();
  const breath = Math.sin(elapsedSec * 2.6);
  const tailWave = Math.sin(elapsedSec * 5);

  p.actorScaleX = 1 - breath * 0.03;
  p.actorScaleY = 1 + breath * 0.035;
  p.torsoLean = breath * 2.5;
  p.headTilt = breath * 4;
  p.armLAngle = 22 + breath * 6;
  p.armRAngle = -24 - breath * 7;
  p.tailAngle = tailWave * 22;
  p.objY = GROUND_Y - 36 + Math.sin(elapsedSec * 2.2 + 1) * 2;
  return p;
}

/**
 * Big, exaggerated, slapstick 12 FPS cartoon choreography for kids!
 * Uses Disney-style anticipation, squash-and-stretch, overshoot & comic effects.
 */
export function evaluateActionPose(
  action: VerbActionType,
  rawT: number,
  rig: BodyRigType
): RigPoseFrame {
  const t = clamp01(rawT);
  const p = basePose();

  switch (action) {
    case 'consume': {
      if (t < 0.3) {
        // Exaggerated eager bounding hop toward food!
        const u = easeInOut(t / 0.3);
        const hop = Math.abs(Math.sin(u * Math.PI * 2.5));
        p.actorX = lerp(DEFAULT_ACTOR_X, 326, u);
        p.actorY = GROUND_Y - hop * 22;
        p.actorScaleX = 1 - hop * 0.14;
        p.actorScaleY = 1 + hop * 0.18;
        p.torsoLean = 20;
        p.mouthOpen = 0.4 + hop * 0.4;
        p.legLAngle = Math.sin(u * Math.PI * 5) * 44;
        p.legRAngle = -Math.sin(u * Math.PI * 5) * 44;
        p.armLAngle = -65;
        p.armRAngle = -80;
        p.frontLegLAngle = Math.sin(u * Math.PI * 5) * 42;
        p.backLegLAngle = -Math.sin(u * Math.PI * 5) * 42;
      } else if (t < 0.78) {
        // HUGE cartoon chomp-chomp-chomp with squash & stretch!
        const u = (t - 0.3) / 0.48;
        const chomp = Math.abs(Math.sin(u * Math.PI * 3));
        p.actorX = 326 + chomp * 26;
        p.actorScaleX = 1 + chomp * 0.22;
        p.actorScaleY = 1 - chomp * 0.16;
        p.torsoLean = 28 + chomp * 18;
        p.headTilt = 16 + chomp * 26;
        p.mouthOpen = 0.4 + chomp * 1.0;
        p.armLAngle = -75;
        p.forearmLAngle = -45;
        p.armRAngle = -90;
        p.forearmRAngle = -40;
        p.rearUpAngle = rig === 'quadruped' ? -18 * chomp : 0;
        p.tailAngle = Math.sin(u * Math.PI * 8) * 48;

        const remaining = Math.max(0.05, 1 - u * 1.05);
        p.objX = DEFAULT_OBJ_X - u * 34;
        p.objScaleX = remaining * (1 + chomp * 0.25);
        p.objScaleY = remaining * (1 - chomp * 0.2);
        p.objRotate = chomp * -28;
        p.objOpacity = u > 0.85 ? 0 : 1;

        p.showSfx = chomp > 0.35;
        p.sfxX = 365;
        p.sfxY = 58;
        p.effectType = 'crumbs';
      } else {
        // Big proud belly-bounce back!
        const u = easeInOut((t - 0.78) / 0.22);
        const belly = Math.sin(u * Math.PI);
        p.actorX = lerp(326, DEFAULT_ACTOR_X, u);
        p.actorScaleX = 1 + belly * 0.28;
        p.actorScaleY = 1 - belly * 0.14;
        p.torsoLean = -18 * belly;
        p.headTilt = -16 * belly;
        p.objOpacity = Math.max(0, (u - 0.5) * 2);
      }
      return p;
    }

    case 'launch': {
      // Xiao Xiao martial-arts dash -> deep coil -> EXPLOSIVE KICK + smear + camera shake!
      if (t < 0.22) {
        const u = easeInOut(t / 0.22);
        const step = Math.abs(Math.sin(u * Math.PI * 2));
        p.actorX = lerp(DEFAULT_ACTOR_X, 310, u);
        p.actorY = GROUND_Y - step * 18;
        p.actorScaleX = 1.1;
        p.actorScaleY = 0.92;
        p.torsoLean = 32 * u;
        p.legLAngle = Math.sin(u * Math.PI * 4) * 52;
        p.legRAngle = -Math.sin(u * Math.PI * 4) * 52;
        p.armLAngle = -55;
        p.armRAngle = 65;
      } else if (t < 0.40) {
        // Deep coiled anticipation (low crouch, leg & arms pulled way back)
        const u = easeInOut((t - 0.22) / 0.18);
        p.actorX = 310 - u * 30;
        p.actorY = GROUND_Y + u * 4;
        p.actorScaleX = 1 + u * 0.24;
        p.actorScaleY = 1 - u * 0.24;
        p.torsoLean = -36 * u;
        p.headTilt = 14 * u;
        p.legLAngle = -22 * u;
        p.shinLAngle = 42 * u;
        p.legRAngle = 86 * u;
        p.shinRAngle = 78 * u;
        p.armLAngle = 85 * u;
        p.armRAngle = -85 * u;
        p.rearUpAngle = rig === 'quadruped' ? -42 * u : 0;
        p.frontLegRAngle = -72 * u;
      } else if (t < 0.86) {
        // SNAP IMPACT + KICK ARC SMEAR + OBJECT ROCKETS!
        const u = (t - 0.40) / 0.46;
        const snap = easeInOut(Math.min(1, u * 5.5));
        const isHitWindow = u < 0.22;

        p.actorX = 280 + snap * 54;
        p.actorY = GROUND_Y - Math.sin(snap * Math.PI) * 14;
        p.actorScaleX = lerp(1.24, 0.88, snap);
        p.actorScaleY = lerp(0.76, 1.16, snap);
        p.torsoLean = lerp(-36, -44, snap);
        p.headTilt = -12;
        p.legLAngle = 28;
        p.shinLAngle = 12;
        p.legRAngle = lerp(86, -112, snap);
        p.shinRAngle = lerp(78, -8, snap);
        p.armLAngle = 95;
        p.armRAngle = -105;
        p.rearUpAngle = rig === 'quadruped' ? lerp(-42, -52, snap) : 0;
        p.frontLegRAngle = lerp(-72, -105, snap);

        p.smearArc = u < 0.26;
        p.showImpact = isHitWindow;
        p.impactX = 396;
        p.impactY = 142;
        if (isHitWindow) {
          const shakeDir = Math.floor(u * 40) % 2 === 0 ? 1 : -1;
          p.cameraShakeX = shakeDir * 6;
          p.cameraShakeY = -shakeDir * 4;
        }

        // Object rockets diagonally with high spin & stretch!
        p.objX = DEFAULT_OBJ_X + u * 290;
        p.objY = GROUND_Y - 36 - Math.sin(u * Math.PI * 0.9) * 180;
        p.objRotate = u * 1080;
        p.objScaleX = u < 0.12 ? 0.65 : lerp(1.32, 0.38, u);
        p.objScaleY = u < 0.12 ? 1.38 : lerp(0.68, 0.38, u);
        p.objOpacity = u > 0.84 ? 0 : 1;

        p.showSfx = u < 0.72;
        p.sfxX = 415;
        p.sfxY = 58;
        p.effectType = 'stars';
      } else {
        const u = easeInOut((t - 0.86) / 0.14);
        p.actorX = lerp(334, DEFAULT_ACTOR_X, u);
        p.objOpacity = u;
      }
      return p;
    }

    case 'affection': {
      if (t < 0.28) {
        const u = easeInOut(t / 0.28);
        const hop = Math.abs(Math.sin(u * Math.PI * 3));
        p.actorX = lerp(DEFAULT_ACTOR_X, 344, u);
        p.actorY = GROUND_Y - hop * 26;
        p.torsoLean = 22;
        p.armLAngle = -85 * u;
        p.armRAngle = -105 * u;
      } else if (t < 0.82) {
        const u = (t - 0.28) / 0.54;
        const squeeze = Math.sin(u * Math.PI * 4);
        p.actorX = 344 + squeeze * 12;
        p.actorScaleX = 1 + squeeze * 0.18;
        p.actorScaleY = 1 - squeeze * 0.14;
        p.torsoLean = 26;
        p.headTilt = 22 + squeeze * 10;
        p.armLAngle = -95;
        p.forearmLAngle = -50;
        p.armRAngle = -110;
        p.forearmRAngle = -40;
        p.rearUpAngle = rig === 'quadruped' ? -38 : 0;
        p.tailAngle = Math.sin(u * Math.PI * 10) * 52;

        p.objX = DEFAULT_OBJ_X - 24;
        p.objY = GROUND_Y - 40 - Math.abs(squeeze) * 18;
        p.objScaleX = 1.18 + squeeze * 0.16;
        p.objScaleY = 0.85 - squeeze * 0.14;

        p.showSfx = true;
        p.sfxX = 375;
        p.sfxY = 52;
        p.effectType = 'hearts';
      } else {
        const u = easeInOut((t - 0.82) / 0.18);
        p.actorX = lerp(344, DEFAULT_ACTOR_X, u);
        p.objX = lerp(DEFAULT_OBJ_X - 24, DEFAULT_OBJ_X, u);
      }
      return p;
    }

    case 'chase': {
      // High-intensity Xiao Xiao sprint with 44° forward dash, rapid strides & speed streaks!
      const sprint = Math.sin(t * Math.PI * 12);
      const strideLift = Math.abs(sprint);
      const loopX = Math.sin(t * Math.PI * 2);
      p.actorX = 240 + loopX * 160;
      p.actorY = GROUND_Y - strideLift * 28;
      p.actorScaleX = 1.16 - strideLift * 0.08;
      p.actorScaleY = 0.88 + strideLift * 0.12;
      p.torsoLean = 44;
      p.headTilt = -14;
      p.armLAngle = sprint * 88;
      p.forearmLAngle = -82;
      p.armRAngle = -sprint * 88;
      p.forearmRAngle = -82;
      p.legLAngle = -sprint * 76;
      p.shinLAngle = Math.max(0, sprint * 75);
      p.legRAngle = sprint * 76;
      p.shinRAngle = Math.max(0, -sprint * 75);
      p.frontLegLAngle = sprint * 72;
      p.frontLegRAngle = -sprint * 64;
      p.backLegLAngle = -sprint * 72;
      p.backLegRAngle = sprint * 64;
      p.tailAngle = -34 + sprint * 32;

      p.objX = p.actorX + 118;
      p.objY = GROUND_Y - 38 - Math.abs(Math.cos(t * Math.PI * 12)) * 38;
      p.objRotate = Math.sin(t * Math.PI * 12) * 32;
      p.showSfx = t > 0.08 && t < 0.92;
      p.sfxX = Math.max(80, p.actorX - 52);
      p.sfxY = 60;
      p.effectType = 'speed';
      return p;
    }

    case 'bounce_on': {
      // Deep coiled squat -> acrobatic flip leap -> SLAM & BOING with camera shake!
      if (t < 0.18) {
        const u = easeInOut(t / 0.18);
        p.actorScaleX = 1 + u * 0.48;
        p.actorScaleY = 1 - u * 0.42;
        p.torsoLean = 32 * u;
        p.armLAngle = 82 * u;
        p.armRAngle = 82 * u;
        p.legLAngle = 35 * u;
        p.shinLAngle = 55 * u;
      } else if (t < 0.48) {
        const u = (t - 0.18) / 0.30;
        p.actorX = lerp(DEFAULT_ACTOR_X, DEFAULT_OBJ_X, easeInOut(u));
        p.actorY = GROUND_Y - Math.sin(u * Math.PI) * 155 - u * 44;
        p.actorRotate = u * 360;
        p.actorScaleX = 0.76;
        p.actorScaleY = 1.34;
        p.armLAngle = -155;
        p.armRAngle = -155;
        p.legLAngle = -36;
        p.legRAngle = 36;
      } else if (t < 0.78) {
        const u = (t - 0.48) / 0.30;
        const boing = Math.abs(Math.sin(u * Math.PI * 2));
        const isSlam = u < 0.22;
        p.actorX = DEFAULT_OBJ_X;
        p.actorY = GROUND_Y - 38 - boing * 72;
        p.actorScaleX = 1.32 - boing * 0.46;
        p.actorScaleY = 0.70 + boing * 0.50;
        p.armLAngle = -148;
        p.armRAngle = -148;

        p.showImpact = isSlam;
        p.impactX = DEFAULT_OBJ_X;
        p.impactY = GROUND_Y - 22;
        if (isSlam) {
          const shakeDir = Math.floor(u * 40) % 2 === 0 ? 1 : -1;
          p.cameraShakeX = shakeDir * 4;
          p.cameraShakeY = 5;
        }

        // Flattens object like a cartoon pancake on slam!
        p.objScaleX = 1.92 - boing * 0.58;
        p.objScaleY = 0.24 + boing * 0.48;
        p.objY = GROUND_Y - 16;
        p.showSfx = true;
        p.sfxX = DEFAULT_OBJ_X;
        p.sfxY = 44;
        p.effectType = 'stars';
      } else {
        const u = easeInOut((t - 0.78) / 0.22);
        p.actorX = lerp(DEFAULT_OBJ_X, DEFAULT_ACTOR_X, u);
        p.actorY = GROUND_Y - Math.sin(u * Math.PI) * 85;
        p.actorRotate = -u * 360;
        p.objScaleX = lerp(1.3, 1, u);
        p.objScaleY = lerp(0.7, 1, u);
      }
      return p;
    }

    case 'fly_with': {
      // Flaps arms wildly & zooms in a giant sky arc!
      const flap = Math.sin(t * Math.PI * 14);
      const arc = Math.sin(t * Math.PI);
      p.actorX = lerp(110, 490, t);
      p.actorY = GROUND_Y - arc * 125 + Math.sin(t * Math.PI * 4) * 14;
      p.actorRotate = 22 + flap * 6;
      p.armLAngle = -95 + flap * 55;
      p.armRAngle = -95 - flap * 55;
      p.legLAngle = 35;
      p.legRAngle = 20;
      p.frontLegLAngle = -55 + flap * 45;
      p.backLegLAngle = 45;
      p.showSfx = t > 0.15 && t < 0.85;
      p.sfxX = p.actorX;
      p.sfxY = Math.max(40, p.actorY - 88);
      p.effectType = 'speed';
      return p;
    }

    case 'swim': {
      // Cartoon breaststroke bobbing through wavy water!
      const stroke = Math.sin(t * Math.PI * 8);
      p.actorX = lerp(140, 450, t);
      p.actorY = GROUND_Y - 26 + Math.sin(t * Math.PI * 6) * 16;
      p.actorRotate = 72;
      p.armLAngle = -120 + stroke * 65;
      p.armRAngle = -120 - stroke * 65;
      p.legLAngle = stroke * 35;
      p.legRAngle = -stroke * 35;
      p.showSfx = t > 0.15 && t < 0.88;
      p.sfxX = p.actorX;
      p.sfxY = 66;
      p.effectType = 'water';
      return p;
    }

    case 'sleep': {
      // Flops right down on the floor with giant snoring belly & ZZZ!
      const fallT = easeInOut(Math.min(1, t / 0.25));
      const snore = Math.sin(t * Math.PI * 4);
      p.actorX = 230;
      p.actorY = lerp(GROUND_Y, GROUND_Y - 12, fallT);
      p.actorRotate = lerp(0, -86, fallT);
      p.actorScaleX = 1 + (t > 0.25 ? snore * 0.14 : 0);
      p.actorScaleY = 1 - (t > 0.25 ? snore * 0.08 : 0);
      p.mouthOpen = t > 0.25 ? 0.4 + Math.abs(snore) * 0.5 : 0;
      p.showSfx = t > 0.25;
      p.sfxX = 285;
      p.sfxY = 74;
      p.effectType = 'zzz';
      return p;
    }

    case 'laugh': {
      // Doubles over shaking & hopping hysterically!
      const shake = Math.sin(t * Math.PI * 10);
      const hop = Math.abs(Math.sin(t * Math.PI * 6));
      p.actorX = 250 + shake * 14;
      p.actorY = GROUND_Y - hop * 28;
      p.actorScaleX = 1 + hop * 0.16;
      p.actorScaleY = 1 - hop * 0.12;
      p.torsoLean = -16 + shake * 24;
      p.headTilt = -20 + shake * 22;
      p.mouthOpen = 0.8 + hop * 0.5;
      p.armLAngle = -135 + shake * 25;
      p.armRAngle = -135 - shake * 25;
      p.showSfx = true;
      p.sfxX = 280;
      p.sfxY = 52;
      p.effectType = 'stars';
      return p;
    }

    case 'tumble': {
      // Full 360° cartwheel / somersault across the stage!
      const bounce = Math.abs(Math.sin(t * Math.PI * 3));
      p.actorX = lerp(130, 440, easeInOut(t));
      p.actorY = GROUND_Y - 26 - bounce * 75;
      p.actorRotate = t * 720;
      p.armLAngle = -140;
      p.armRAngle = -140;
      p.legLAngle = 45;
      p.legRAngle = -45;
      p.showSfx = t > 0.15 && t < 0.85;
      p.sfxX = p.actorX;
      p.sfxY = 48;
      p.effectType = 'stars';
      return p;
    }

    case 'paint':
    case 'wash': {
      const isPaint = action === 'paint';
      p.heldProp = isPaint ? 'brush' : 'sponge';
      if (t < 0.25) {
        const u = easeInOut(t / 0.25);
        p.actorX = lerp(DEFAULT_ACTOR_X, 326, u);
        p.actorY = GROUND_Y - Math.abs(Math.sin(u * Math.PI * 2)) * 16;
      } else if (t < 0.85) {
        const u = (t - 0.25) / 0.6;
        const scrub = Math.sin(u * Math.PI * 8);
        p.actorX = 326;
        p.actorScaleX = 1 + Math.abs(scrub) * 0.12;
        p.torsoLean = 18 + scrub * 12;
        p.armRAngle = -88 + scrub * 48;
        p.forearmRAngle = -30 + scrub * 24;
        p.rearUpAngle = rig === 'quadruped' ? -30 : 0;
        p.frontLegRAngle = -78 + scrub * 35;
        p.objRotate = scrub * 18;
        p.objScaleX = 1 + Math.abs(scrub) * 0.15;
        p.showSfx = true;
        p.sfxX = 395;
        p.sfxY = 56;
        p.effectType = isPaint ? 'splat' : 'bubbles';
      } else {
        const u = easeInOut((t - 0.85) / 0.15);
        p.actorX = lerp(326, DEFAULT_ACTOR_X, u);
      }
      return p;
    }

    case 'wear': {
      if (t < 0.25) {
        const u = easeInOut(t / 0.25);
        p.actorX = lerp(DEFAULT_ACTOR_X, 330, u);
        p.actorY = GROUND_Y - Math.abs(Math.sin(u * Math.PI * 2)) * 18;
      } else if (t < 0.5) {
        const u = easeInOut((t - 0.25) / 0.25);
        p.actorX = 330;
        p.armLAngle = lerp(-20, -165, u);
        p.armRAngle = lerp(-20, -165, u);
        p.objX = lerp(DEFAULT_OBJ_X, 330, u);
        p.objY = lerp(GROUND_Y - 36, rig === 'quadruped' ? GROUND_Y - 115 : GROUND_Y - 142, u);
        p.objScaleX = lerp(1, 0.88, u);
        p.objScaleY = lerp(1, 0.88, u);
      } else if (t < 0.86) {
        const u = (t - 0.5) / 0.36;
        const hop = Math.abs(Math.sin(u * Math.PI * 3));
        p.actorX = 300;
        p.actorY = GROUND_Y - hop * 22;
        p.actorScaleX = 1 - hop * 0.1;
        p.actorScaleY = 1 + hop * 0.14;
        p.armLAngle = -150;
        p.armRAngle = -150;
        p.objX = 300;
        p.objY = (rig === 'quadruped' ? GROUND_Y - 112 : GROUND_Y - 140) - hop * 24;
        p.objScaleX = 0.88;
        p.objScaleY = 0.88;
        p.showSfx = true;
        p.sfxX = 300;
        p.sfxY = 38;
        p.effectType = 'stars';
      } else {
        const u = easeInOut((t - 0.86) / 0.14);
        p.actorX = lerp(300, DEFAULT_ACTOR_X, u);
        p.objX = lerp(300, DEFAULT_OBJ_X, u);
        p.objY = lerp(GROUND_Y - 132, GROUND_Y - 36, u);
      }
      return p;
    }

    case 'sing_to':
    default: {
      const sway = Math.sin(t * Math.PI * 5);
      const bounce = Math.abs(sway);
      p.heldProp = 'mic';
      p.actorX = 225;
      p.actorY = GROUND_Y - bounce * 16;
      p.actorScaleX = 1 - bounce * 0.08;
      p.actorScaleY = 1 + bounce * 0.12;
      p.torsoLean = -16 + sway * 16;
      p.headTilt = -18 + sway * 16;
      p.mouthOpen = 0.45 + bounce * 0.8;
      p.armRAngle = -92 + sway * 22;
      p.forearmRAngle = -50;
      p.armLAngle = 65 - sway * 25;
      p.rearUpAngle = rig === 'quadruped' ? -32 + sway * 10 : 0;
      p.objRotate = sway * 24;
      p.objY = GROUND_Y - 38 - bounce * 18;
      p.showSfx = t > 0.08 && t < 0.92;
      p.sfxX = 315;
      p.sfxY = 58;
      p.effectType = 'notes';
      return p;
    }
  }
}
