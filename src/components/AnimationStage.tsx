import React, { useEffect, useState } from 'react';
import {
  AdjEffectType,
  PlaceSceneType,
  SentenceDraft,
  TimeMoodType,
  VerbActionType,
} from '../types/game';
import { DOODLE_MAP } from './doodles/DoodlePaths';
import { DoodleIcon, resolveDoodleId } from './DoodleIcon';
import {
  evaluateActionPose,
  evaluateIdlePose,
  RigPoseFrame,
} from './stickrig/rigChoreography';
import { StickActor } from './stickrig/StickActor';
import { useCustomDoodleAsset } from '../hooks/useCustomDoodleAsset';

interface AnimationStageProps {
  draft: SentenceDraft;
  playCount: number;
  isPlaying: boolean;
  caption?: string;
}

const ACTION_DURATION_MS = 2000;
const ACTION_FPS = 12; // Classic 2D On-Twos hand-drawn animation rhythm (eye-friendly)
const IDLE_FPS = 8; // Calm, gentle breathing idle

function getAdjSketchMeta(effect?: AdjEffectType): {
  scale: number;
  inkColor: string;
  splashColor?: string;
  opacity: number;
  doodleTag?: string;
} {
  switch (effect) {
    case 'giant':
      return { scale: 1.32, inkColor: '#1E293B', opacity: 1 };
    case 'tiny':
      return { scale: 0.65, inkColor: '#1E293B', opacity: 1 };
    case 'sleepy':
      return { scale: 1, inkColor: '#475569', opacity: 0.95, doodleTag: 'Zzz' };
    case 'stinky':
      return { scale: 1, inkColor: '#1E293B', splashColor: '#BBF7D0', opacity: 1, doodleTag: '~~~' };
    case 'purple':
      return { scale: 1, inkColor: '#6B21A8', splashColor: '#E9D5FF', opacity: 1 };
    case 'rainbow':
      return { scale: 1.04, inkColor: '#1E293B', splashColor: '#FBCFE8', opacity: 1, doodleTag: '★' };
    case 'icy':
      return { scale: 1, inkColor: '#0E7490', splashColor: '#CFFAFE', opacity: 1, doodleTag: '*' };
    case 'fiery':
      return { scale: 1.04, inkColor: '#B91C1C', splashColor: '#FED7AA', opacity: 1, doodleTag: 'HOT!' };
    case 'bouncy':
      return { scale: 1.04, inkColor: '#1E293B', splashColor: '#FEF08A', opacity: 1 };
    case 'invisible':
      return { scale: 1, inkColor: '#94A3B8', opacity: 0.32 };
    case 'golden':
      return { scale: 1.05, inkColor: '#A16207', splashColor: '#FEF08A', opacity: 1, doodleTag: '✦' };
    case 'angry':
      return { scale: 1.06, inkColor: '#991B1B', splashColor: '#FECACA', opacity: 1, doodleTag: '!' };
    default:
      return { scale: 1, inkColor: '#0F172A', opacity: 1 };
  }
}

function getComicSfx(action: VerbActionType): { word: string; color: string } {
  switch (action) {
    case 'consume':
      return { word: 'CHOMP!!', color: '#EF4444' };
    case 'launch':
      return { word: 'KABOOM!', color: '#F59E0B' };
    case 'affection':
      return { word: 'MWAH! ♥', color: '#EC4899' };
    case 'chase':
      return { word: 'ZOOM!!', color: '#3B82F6' };
    case 'bounce_on':
      return { word: 'BOING!!', color: '#10B981' };
    case 'paint':
      return { word: 'SPLAT!!', color: '#A855F7' };
    case 'wash':
      return { word: 'SPLASH!', color: '#06B6D4' };
    case 'wear':
      return { word: 'TA-DA!!', color: '#F59E0B' };
    case 'fly_with':
      return { word: 'WHEEE!!', color: '#06B6D4' };
    case 'swim':
      return { word: 'SPLISH!', color: '#3B82F6' };
    case 'sleep':
      return { word: 'ZZZ...', color: '#6366F1' };
    case 'laugh':
      return { word: 'HAHAHA!', color: '#EC4899' };
    case 'tumble':
      return { word: 'WHOA!!', color: '#F59E0B' };
    case 'sing_to':
      return { word: 'LA LA ♪', color: '#6366F1' };
    default:
      return { word: 'POP!!', color: '#F59E0B' };
  }
}

const MinimalScenery: React.FC<{ scene: PlaceSceneType }> = ({ scene }) => (
  <g stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    {scene === 'park' && (
      <>
        <path d="M 62 194 L 62 142 M 62 142 C 40 140 38 106 62 102 C 86 106 84 140 62 142" />
        <path d="M 534 194 L 534 150 M 534 150 C 514 148 512 120 534 116 C 556 120 554 148 534 150" />
      </>
    )}
    {scene === 'moon' && (
      <>
        <circle cx="80" cy="60" r="14" />
        <path d="M 52 66 Q 80 50 110 56" />
        <path d="M 500 50 L 504 58 L 512 60 L 504 62 L 500 70 L 496 62 L 488 60 L 496 58 Z" />
      </>
    )}
    {scene === 'bathtub' && (
      <>
        <path d="M 20 184 Q 55 174 90 184 T 160 184 T 230 184 T 300 184 T 370 184 T 440 184 T 510 184 T 580 184" stroke="#7DD3FC" />
        <circle cx="74" cy="122" r="11" stroke="#7DD3FC" />
        <circle cx="520" cy="112" r="13" stroke="#7DD3FC" />
      </>
    )}
    {scene === 'classroom' && (
      <rect x="200" y="34" width="200" height="76" rx="6" />
    )}
    {scene === 'castle' && (
      <>
        <path d="M 42 194 L 42 110 L 58 110 L 58 124 L 74 124 L 74 110 L 92 110 L 92 194" />
        <path d="M 508 194 L 508 110 L 524 110 L 524 124 L 540 124 L 540 110 L 558 110 L 558 194" />
      </>
    )}
    {scene === 'beach' && (
      <path d="M 0 176 Q 60 168 120 176 T 240 176 T 360 176 T 480 176 T 600 176" stroke="#7DD3FC" />
    )}
    {scene === 'jungle' && (
      <>
        <path d="M 52 194 Q 40 132 72 90 M 72 90 Q 38 82 26 106 M 72 90 Q 98 78 110 102" />
        <path d="M 546 194 Q 558 136 524 94 M 524 94 Q 496 82 486 104 M 524 94 Q 558 84 570 104" />
      </>
    )}
  </g>
);

const SketchTimeIcon: React.FC<{ mood: TimeMoodType }> = ({ mood }) => (
  <g transform="translate(534, 16) scale(0.72)" fill="none" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    {mood === 'midnight' ? (
      <>
        <path d="M38 12 C24 14, 18 28, 26 42 C32 50, 46 48, 50 40 C38 42, 30 32, 38 12 Z" stroke="#4F46E5" />
        <path d="M48 16 L50 20 L54 22 L50 24 L48 28 L46 24 L42 22 L46 20 Z" stroke="#F59E0B" />
      </>
    ) : mood === 'rainy' || mood === 'stormy' ? (
      <>
        <path d="M16 32 C10 32, 10 22, 18 20 C20 12, 34 10, 38 18 C48 16, 52 32, 44 32 Z" />
        <path d="M22 40 L19 48 M32 40 L29 48 M42 40 L39 48" stroke="#3B82F6" />
      </>
    ) : mood === 'snowy' ? (
      <>
        <line x1="32" y1="12" x2="32" y2="52" stroke="#06B6D4" />
        <line x1="12" y1="32" x2="52" y2="32" stroke="#06B6D4" />
        <line x1="18" y1="18" x2="46" y2="46" stroke="#06B6D4" />
        <line x1="46" y1="18" x2="18" y2="46" stroke="#06B6D4" />
      </>
    ) : (
      <>
        <circle cx="32" cy="32" r="10" stroke="#F59E0B" />
        <path d="M32 10 L32 16 M32 48 L32 54 M10 32 L16 32 M48 32 L54 32 M17 17 L21 21 M43 43 L47 47 M47 17 L43 21 M21 43 L17 47" stroke="#F59E0B" />
      </>
    )}
  </g>
);

const ComicParticles: React.FC<{ pose: RigPoseFrame; frameIdx: number }> = ({ pose, frameIdx }) => {
  if (pose.effectType === 'none') return null;
  const jitter = (frameIdx % 2 === 0 ? 1 : -1) * 3;

  if (pose.effectType === 'crumbs') {
    return (
      <g fill="#F59E0B" stroke="#1E293B" strokeWidth="2">
        <circle cx={pose.objX - 18} cy={pose.objY - 12 + jitter} r="3.5" />
        <circle cx={pose.objX + 14} cy={pose.objY - 22 - jitter} r="3" />
        <circle cx={pose.objX - 6} cy={pose.objY - 28 + jitter} r="2.5" />
      </g>
    );
  }
  if (pose.effectType === 'hearts') {
    return (
      <g stroke="#EC4899" fill="#FBCFE8" strokeWidth="2.5">
        <path transform={`translate(${pose.sfxX - 24}, ${pose.sfxY + 18 + jitter}) scale(0.5)`} d="M12 21 C12 21 2 14 2 7 C2 3 6 1 9 3 C11 4 12 6 12 6 C12 6 13 4 15 3 C18 1 22 3 22 7 C22 14 12 21 12 21 Z" />
        <path transform={`translate(${pose.sfxX + 18}, ${pose.sfxY + 12 - jitter}) scale(0.45)`} d="M12 21 C12 21 2 14 2 7 C2 3 6 1 9 3 C11 4 12 6 12 6 C12 6 13 4 15 3 C18 1 22 3 22 7 C22 14 12 21 12 21 Z" />
      </g>
    );
  }
  if (pose.effectType === 'bubbles') {
    return (
      <g stroke="#06B6D4" fill="#ECFEFF" strokeWidth="2.5">
        <circle cx={pose.objX - 24} cy={pose.objY - 24 + jitter} r="8" />
        <circle cx={pose.objX + 20} cy={pose.objY - 34 - jitter} r="6" />
        <circle cx={pose.objX + 2} cy={pose.objY - 46 + jitter} r="5" />
      </g>
    );
  }
  if (pose.effectType === 'splat') {
    return (
      <g fill="none" strokeWidth="4" strokeLinecap="round">
        <path d={`M ${pose.objX - 22} ${pose.objY - 12} Q ${pose.objX} ${pose.objY - 26 + jitter} ${pose.objX + 20} ${pose.objY - 8}`} stroke="#EC4899" />
        <path d={`M ${pose.objX - 16} ${pose.objY + 10} Q ${pose.objX + 4} ${pose.objY - 4 - jitter} ${pose.objX + 22} ${pose.objY + 12}`} stroke="#3B82F6" />
      </g>
    );
  }
  if (pose.effectType === 'notes') {
    return (
      <g stroke="#6366F1" strokeWidth="2.8" fill="none" strokeLinecap="round">
        <path d={`M ${pose.actorX + 52} ${pose.actorY - 96 + jitter} L ${pose.actorX + 52} ${pose.actorY - 118 + jitter} L ${pose.actorX + 68} ${pose.actorY - 122 + jitter} L ${pose.actorX + 68} ${pose.actorY - 102 + jitter}`} />
        <circle cx={pose.actorX + 48} cy={pose.actorY - 95 + jitter} r="4" fill="#6366F1" />
        <circle cx={pose.actorX + 64} cy={pose.actorY - 101 + jitter} r="4" fill="#6366F1" />
      </g>
    );
  }
  if (pose.effectType === 'speed') {
    return (
      <g stroke="#64748B" strokeWidth="3" strokeLinecap="round">
        <line x1={pose.actorX - 58} y1={pose.actorY - 52 + jitter} x2={pose.actorX - 28} y2={pose.actorY - 52 + jitter} />
        <line x1={pose.actorX - 68} y1={pose.actorY - 34 - jitter} x2={pose.actorX - 34} y2={pose.actorY - 34 - jitter} />
      </g>
    );
  }
  if (pose.effectType === 'zzz') {
    return (
      <g fill="#6366F1" fontWeight="900">
        <text x={pose.actorX + 22} y={pose.actorY - 46 + jitter} fontSize="16">Z</text>
        <text x={pose.actorX + 36} y={pose.actorY - 64 - jitter} fontSize="22">Z</text>
        <text x={pose.actorX + 54} y={pose.actorY - 84 + jitter} fontSize="28">Z</text>
      </g>
    );
  }
  if (pose.effectType === 'water') {
    return (
      <g stroke="#3B82F6" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d={`M ${pose.actorX - 40} 184 Q ${pose.actorX - 20} ${172 + jitter} ${pose.actorX} 184 T ${pose.actorX + 40} 184`} />
        <circle cx={pose.actorX - 24} cy={pose.actorY - 38 + jitter} r="5" />
        <circle cx={pose.actorX + 26} cy={pose.actorY - 46 - jitter} r="4" />
      </g>
    );
  }
  return (
    <g stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round">
      <path d={`M ${pose.sfxX - 42} ${pose.sfxY + 14} L ${pose.sfxX - 24} ${pose.sfxY + 22}`} />
      <path d={`M ${pose.sfxX + 42} ${pose.sfxY + 14} L ${pose.sfxX + 24} ${pose.sfxY + 22}`} />
      <path d={`M ${pose.sfxX} ${pose.sfxY - 26} L ${pose.sfxX} ${pose.sfxY - 38}`} />
    </g>
  );
};

const NounObjectGraphic: React.FC<{
  noun: NonNullable<SentenceDraft['noun']>;
  customAssetSrc: string | null;
  inkColor: string;
}> = ({ noun, customAssetSrc, inkColor }) => {
  const nounImg = noun.visual.type === 'image' ? noun.visual.value : customAssetSrc;
  if (nounImg) {
    return (
      <image
        href={nounImg}
        x="-34"
        y="-34"
        width="68"
        height="68"
        preserveAspectRatio="xMidYMid meet"
      />
    );
  }
  const nounDoodleId = resolveDoodleId(noun);
  if (nounDoodleId && DOODLE_MAP[nounDoodleId]) {
    return (
      <g
        transform="translate(-38, -38) scale(1.18)"
        fill="none"
        stroke={inkColor}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {DOODLE_MAP[nounDoodleId]}
      </g>
    );
  }
  return (
    <g>
      <rect
        x="-36"
        y="-24"
        width="72"
        height="48"
        rx="14"
        fill="#FFFFFF"
        stroke={inkColor}
        strokeWidth="4.4"
      />
      <text
        x="0"
        y="6"
        textAnchor="middle"
        fontSize="14"
        fontWeight="900"
        fill={inkColor}
      >
        {noun.text.slice(0, 7)}
      </text>
    </g>
  );
};

export const AnimationStage: React.FC<AnimationStageProps> = ({
  draft,
  playCount,
  isPlaying,
  caption,
}) => {
  const placeScene: PlaceSceneType = draft.place?.placeScene || 'park';
  const timeMood: TimeMoodType = draft.time?.timeMood || 'morning';
  const verbAction: VerbActionType = draft.verb?.verbAction || 'consume';
  const rigType = draft.subject?.bodyRig || 'biped';
  const advStyle = draft.adverb?.adverbStyle;
  const prepPos = draft.preposition?.prepPosition;

  const actionDurationMs =
    advStyle === 'fast' || advStyle === 'wild'
      ? 1150
      : advStyle === 'slow' || advStyle === 'gentle'
      ? 3100
      : ACTION_DURATION_MS;

  const sfxScale = advStyle === 'loud' ? 1.32 : advStyle === 'quiet' ? 0.74 : 1;

  const subAdj = getAdjSketchMeta(draft.subjectAdj?.adjEffect);
  const rawNounAdj = getAdjSketchMeta(draft.nounAdj?.adjEffect);
  const nounAdj = draft.nounAdj?.adjEffect
    ? rawNounAdj
    : { ...rawNounAdj, inkColor: '#2563EB' }; // Single electric-blue accent on white paper!
  const comicSfx = getComicSfx(verbAction);
  const nounCustomAssetSrc = useCustomDoodleAsset(draft.noun?.id);

  const hasSubject = Boolean(draft.subject);
  const hasNoun = Boolean(draft.noun);
  const hasAllCore = Boolean(draft.subject && draft.verb && draft.noun);

  const [pose, setPose] = useState<RigPoseFrame>(() => evaluateIdlePose(0));
  const [frameIdx, setFrameIdx] = useState(0);

  // 12 FPS stepped animation loop during action playback; calm 8 FPS breathing when idle
  useEffect(() => {
    if (isPlaying && hasAllCore) {
      const startTime = performance.now();
      let stepCount = 0;
      setPose(evaluateActionPose(verbAction, 0, rigType));
      setFrameIdx(0);

      const timer = window.setInterval(() => {
        stepCount += 1;
        const elapsed = performance.now() - startTime;
        const t = Math.min(1, elapsed / actionDurationMs);
        setPose(evaluateActionPose(verbAction, t, rigType));
        setFrameIdx(stepCount);
      }, Math.round(1000 / ACTION_FPS));

      return () => window.clearInterval(timer);
    }

    // Calm 8 FPS gentle breathing idle
    const idleStart = performance.now();
    let idleStep = 0;
    const idleTimer = window.setInterval(() => {
      idleStep += 1;
      const elapsedSec = (performance.now() - idleStart) / 1000;
      setPose(evaluateIdlePose(elapsedSec));
      setFrameIdx(idleStep);
    }, Math.round(1000 / IDLE_FPS));

    return () => window.clearInterval(idleTimer);
  }, [isPlaying, hasAllCore, playCount, verbAction, rigType, actionDurationMs]);

  return (
    <div
      className={`relative w-full h-56 md:h-64 rounded-3xl overflow-hidden border-3 border-slate-900 shadow-[4px_5px_0_rgba(15,23,42,0.16)] transition-colors duration-500 ${
        timeMood === 'midnight' ? 'bg-[#F1F5F9]' : 'bg-white'
      }`}
    >
      {/* Top-Left Minimalist Sketchbook Tag */}
      <div className="absolute top-3 left-4 z-20 flex items-center gap-1.5 bg-white/95 px-3 py-1 rounded-full text-xs font-extrabold text-slate-800 border-2 border-slate-300 shadow-2xs">
        {draft.place && <DoodleIcon word={draft.place} className="w-4 h-4 text-slate-800" />}
        <span>{draft.place?.zh ?? '手繪火柴人舞台'}</span>
        {draft.time && (
          <>
            <span className="opacity-40">•</span>
            <span>{draft.time.zh}</span>
          </>
        )}
        <span className="text-[10px] text-blue-600 font-bold ml-1">INK • 12 FPS</span>
      </div>

      {!hasSubject && !hasNoun ? (
        <div className="h-full flex items-center justify-center pb-8">
          <div className="text-center bg-white px-5 py-3 rounded-2xl border-2 border-dashed border-slate-300">
            <p className="text-sm font-extrabold text-slate-600">
              ✏️ 點選下方彩色樂高積木，火柴人舞台就會演出爆笑動畫喔！
            </p>
          </div>
        </div>
      ) : (
        <svg
          viewBox="0 0 600 240"
          className="w-full h-full select-none"
          preserveAspectRatio="xMidYMax meet"
        >
          <defs>
            {/* Hand-drawn rough ink marker edge filter */}
            <filter id="ink-brush" x="-8%" y="-8%" width="116%" height="116%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.065"
                numOctaves="2"
                seed="3"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="1.8"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>

            {/* Halftone dot-matrix mask for Flipnote-style ground reflection */}
            <clipPath id="ground-reflection-clip">
              <rect x="0" y="195" width="600" height="45" />
            </clipPath>
            <pattern id="halftone-dots" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.15" fill="white" />
            </pattern>
            <mask id="reflection-mask">
              <rect x="0" y="195" width="600" height="45" fill="url(#halftone-dots)" opacity="0.5" />
            </mask>
          </defs>

          <g transform={`translate(${pose.cameraShakeX}, ${pose.cameraShakeY})`}>
            {/* Minimal Pencil Scenery */}
            <MinimalScenery scene={placeScene} />

            {/* Hand-Drawn Time Icon */}
            <SketchTimeIcon mood={timeMood} />

            {/* Preposition Spatial Visual Prop */}
            {prepPos === 'under' && (
              <g stroke="#2563EB" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85">
                <line x1="115" y1="54" x2="485" y2="54" />
                <line x1="130" y1="54" x2="130" y2="194" strokeDasharray="8 6" />
                <line x1="470" y1="54" x2="470" y2="194" strokeDasharray="8 6" />
              </g>
            )}
            {prepPos === 'in' && (
              <rect
                x="110"
                y="46"
                width="380"
                height="148"
                rx="14"
                fill="none"
                stroke="#2563EB"
                strokeWidth="4"
                strokeDasharray="10 6"
                opacity="0.8"
              />
            )}
            {(prepPos === 'on' || prepPos === 'above') && (
              <rect
                x="125"
                y="184"
                width="350"
                height="10"
                rx="4"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="3"
              />
            )}

            {/* Main Ink-Brushed Actors & Interactive Object Layer */}
            <g filter="url(#ink-brush)">
              {/* Reactive Object / Noun Doodle (Single Electric Blue Accent) */}
              {draft.noun && (
                <g
                  transform={`translate(${pose.objX}, ${pose.objY}) rotate(${pose.objRotate}) scale(${
                    pose.objScaleX * nounAdj.scale
                  }, ${pose.objScaleY * nounAdj.scale})`}
                  opacity={pose.objOpacity * nounAdj.opacity}
                >
                  {nounAdj.splashColor && (
                    <circle cx="0" cy="0" r="30" fill={nounAdj.splashColor} opacity="0.78" />
                  )}
                  <NounObjectGraphic
                    noun={draft.noun}
                    customAssetSrc={nounCustomAssetSrc}
                    inkColor={nounAdj.inkColor}
                  />
                  {nounAdj.doodleTag && (
                    <text
                      x="24"
                      y="-24"
                      fontSize="14"
                      fontWeight="900"
                      fill={nounAdj.inkColor}
                    >
                      {nounAdj.doodleTag}
                    </text>
                  )}
                </g>
              )}

              {/* 12 FPS Articulated Biped / Quadruped Stick Actor (Bold Ink Black) */}
              {draft.subject && (
                <g>
                  <StickActor
                    subject={draft.subject}
                    pose={pose}
                    inkColor={subAdj.inkColor}
                    splashColor={subAdj.splashColor}
                    scale={subAdj.scale}
                    opacity={subAdj.opacity}
                  />
                  {subAdj.doodleTag && (
                    <text
                      x={pose.actorX + 26}
                      y={pose.actorY - 98}
                      fontSize="15"
                      fontWeight="900"
                      fill={subAdj.inkColor}
                    >
                      {subAdj.doodleTag}
                    </text>
                  )}
                </g>
              )}

              {/* Xiao Xiao Kick Smear Arc */}
              {pose.smearArc && (
                <path
                  d={`M ${pose.actorX + 18} ${pose.actorY - 12} Q ${pose.actorX + 86} ${
                    pose.actorY - 46
                  } ${pose.actorX + 68} ${pose.actorY - 96}`}
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              )}

              {/* Action Impact Starburst */}
              {pose.showImpact && (
                <g
                  transform={`translate(${pose.impactX}, ${pose.impactY})`}
                  stroke="#2563EB"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                >
                  <line x1="-24" y1="-16" x2="-10" y2="-6" />
                  <line x1="-28" y1="6" x2="-12" y2="3" />
                  <line x1="12" y1="-18" x2="26" y2="-28" />
                  <line x1="14" y1="10" x2="28" y2="20" />
                  <line x1="0" y1="-28" x2="0" y2="-12" />
                </g>
              )}
            </g>

            {/* Crisp Ground Line (Xiao Xiao / Flipnote style!) */}
            <line x1="0" y1="194" x2="600" y2="194" stroke="#0F172A" strokeWidth="3.8" />

            {/* Synchronized Halftone Ground Reflection */}
            <g clipPath="url(#ground-reflection-clip)" mask="url(#reflection-mask)">
              <g transform="translate(0, 388) scale(1, -1)" filter="url(#ink-brush)">
                {draft.noun && (
                  <g
                    transform={`translate(${pose.objX}, ${pose.objY}) rotate(${pose.objRotate}) scale(${
                      pose.objScaleX * nounAdj.scale
                    }, ${pose.objScaleY * nounAdj.scale})`}
                    opacity={pose.objOpacity * nounAdj.opacity}
                  >
                    <NounObjectGraphic
                      noun={draft.noun}
                      customAssetSrc={nounCustomAssetSrc}
                      inkColor={nounAdj.inkColor}
                    />
                  </g>
                )}

                {draft.subject && (
                  <StickActor
                    subject={draft.subject}
                    pose={pose}
                    inkColor={subAdj.inkColor}
                    splashColor={subAdj.splashColor}
                    scale={subAdj.scale}
                    opacity={subAdj.opacity}
                  />
                )}
              </g>
            </g>

            {/* Comic Particles & Action Sound-Effect Word */}
            <ComicParticles pose={pose} frameIdx={frameIdx} />
            {pose.showSfx && (
              <g
                transform={`translate(${pose.sfxX}, ${pose.sfxY}) rotate(${
                  frameIdx % 2 === 0 ? -5 : 4
                }) scale(${sfxScale})`}
              >
                <rect
                  x="-52"
                  y="-18"
                  width="104"
                  height="32"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#2563EB"
                  strokeWidth="3.2"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="900"
                  fill="#2563EB"
                >
                  {advStyle === 'quiet' ? comicSfx.word.toLowerCase() : comicSfx.word}
                </text>
              </g>
            )}
          </g>
        </svg>
      )}

      {/* Caption Bar on top of white floor */}
      {caption && (
        <div className="absolute bottom-2 inset-x-4 z-20 flex justify-center">
          <div className="bg-slate-900/90 text-white text-sm md:text-base font-extrabold tracking-wide px-4 py-0.5 rounded-full shadow-xs truncate max-w-full">
            {caption}
          </div>
        </div>
      )}
    </div>
  );
};
