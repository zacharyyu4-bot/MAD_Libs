import React from 'react';
import { WordItem } from '../../types/game';
import { DOODLE_MAP } from '../doodles/DoodlePaths';
import { resolveDoodleId } from '../DoodleIcon';
import { RigPoseFrame } from './rigChoreography';
import { useCustomDoodleAsset } from '../../hooks/useCustomDoodleAsset';

interface StickActorProps {
  subject: WordItem;
  pose: RigPoseFrame;
  inkColor: string;
  splashColor?: string;
  scale: number;
  opacity: number;
}

/** Character-specific thick-marker head accessories so every subject is instantly recognizable */
const HeadAccessory: React.FC<{ subject: WordItem; inkColor: string; mouthOpen: number }> = ({
  subject,
  inkColor,
  mouthOpen,
}) => {
  const id = subject.id;
  const customAssetSrc = useCustomDoodleAsset(id);
  const headImageSrc = subject.visual.type === 'image' ? subject.visual.value : customAssetSrc;

  if (headImageSrc) {
    return (
      <g>
        <image
          href={headImageSrc}
          x="-24"
          y="-24"
          width="48"
          height="48"
          preserveAspectRatio="xMidYMid meet"
        />
      </g>
    );
  }

  const renderMouth = (cx: number, cy: number) =>
    mouthOpen > 0.2 ? (
      <ellipse
        cx={cx}
        cy={cy}
        rx={4 + mouthOpen * 3}
        ry={3 + mouthOpen * 5}
        fill="#EF4444"
        stroke={inkColor}
        strokeWidth="2.5"
      />
    ) : (
      <path d={`M ${cx - 4} ${cy} Q ${cx} ${cy + 4} ${cx + 4} ${cy}`} strokeWidth="2.8" />
    );

  // Built-in distinctive accessories
  if (id === 'sub-dog') {
    return (
      <>
        <path d="M -14 -4 C -24 -2, -24 14, -14 14" strokeWidth="4.5" />
        <path d="M 10 -12 C 18 -14, 22 0, 14 6" strokeWidth="4.5" />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <circle cx="5" cy="-3" r="2.2" fill={inkColor} stroke="none" />
        <ellipse cx="14" cy="2" rx="3.2" ry="2.4" fill={inkColor} stroke="none" />
        {renderMouth(9, 7)}
      </>
    );
  }

  if (id === 'sub-cat') {
    return (
      <>
        <path d="M -12 -10 L -15 -24 L -3 -15" strokeWidth="4.2" />
        <path d="M 3 -15 L 14 -24 L 13 -10" strokeWidth="4.2" />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <circle cx="5" cy="-3" r="2.2" fill={inkColor} stroke="none" />
        <path d="M 12 1 L 22 -1 M 12 5 L 22 6" strokeWidth="2.4" />
        {renderMouth(8, 6)}
      </>
    );
  }

  if (id === 'sub-robot') {
    return (
      <>
        <line x1="0" y1="-16" x2="0" y2="-26" strokeWidth="4" />
        <circle cx="0" cy="-28" r="3.5" fill="#F59E0B" />
        <rect x="-15" y="-15" width="30" height="28" rx="6" fill="#FAFAF7" />
        <circle cx="-4" cy="-3" r="2.6" fill={inkColor} stroke="none" />
        <circle cx="7" cy="-3" r="2.6" fill={inkColor} stroke="none" />
        {renderMouth(3, 6)}
      </>
    );
  }

  if (id === 'sub-alien') {
    return (
      <>
        <path d="M -6 -15 L -13 -27 M 6 -15 L 13 -27" strokeWidth="3.8" />
        <circle cx="-14" cy="-28" r="3" fill="#22C55E" />
        <circle cx="14" cy="-28" r="3" fill="#22C55E" />
        <ellipse cx="0" cy="0" rx="14" ry="16" fill="#FAFAF7" />
        <ellipse cx="-4" cy="-2" rx="3.5" ry="5" fill={inkColor} stroke="none" />
        <ellipse cx="7" cy="-2" rx="3.5" ry="5" fill={inkColor} stroke="none" />
        {renderMouth(2, 8)}
      </>
    );
  }

  if (id === 'sub-dinosaur') {
    return (
      <>
        <path d="M -16 -6 L -22 -11 M -16 2 L -23 0" stroke="#22C55E" strokeWidth="4" />
        <path d="M -14 -12 C 0 -18, 22 -12, 22 -2 C 22 6, 12 12, -12 12 C -18 8, -18 -8, -14 -12 Z" fill="#FAFAF7" />
        <circle cx="6" cy="-5" r="2.3" fill={inkColor} stroke="none" />
        {renderMouth(12, 4)}
      </>
    );
  }

  if (id === 'sub-panda') {
    return (
      <>
        <circle cx="-12" cy="-13" r="6" fill={inkColor} />
        <circle cx="11" cy="-13" r="6" fill={inkColor} />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <ellipse cx="5" cy="-3" rx="4" ry="5" fill={inkColor} stroke="none" />
        <circle cx="6" cy="-4" r="1.4" fill="#FFFFFF" stroke="none" />
        {renderMouth(9, 6)}
      </>
    );
  }

  if (id === 'sub-unicorn') {
    return (
      <>
        <path d="M 6 -14 L 18 -29 L 13 -11" fill="#FDE047" stroke="#D97706" strokeWidth="3.2" />
        <path d="M -13 -8 L -21 -4 M -14 0 L -22 4" stroke="#EC4899" strokeWidth="4" />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <circle cx="6" cy="-3" r="2.2" fill={inkColor} stroke="none" />
        {renderMouth(10, 6)}
      </>
    );
  }

  if (id === 'sub-frog') {
    return (
      <>
        <circle cx="-6" cy="-15" r="6.5" fill="#FAFAF7" />
        <circle cx="8" cy="-15" r="6.5" fill="#FAFAF7" />
        <circle cx="-5" cy="-15" r="2.2" fill={inkColor} stroke="none" />
        <circle cx="9" cy="-15" r="2.2" fill={inkColor} stroke="none" />
        <ellipse cx="0" cy="1" rx="16" ry="12" fill="#FAFAF7" />
        {renderMouth(6, 4)}
      </>
    );
  }

  if (id === 'sub-monkey') {
    return (
      <>
        <circle cx="-16" cy="-1" r="5.5" fill="#FAFAF7" />
        <circle cx="16" cy="-1" r="5.5" fill="#FAFAF7" />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <circle cx="5" cy="-3" r="2.2" fill={inkColor} stroke="none" />
        {renderMouth(8, 6)}
      </>
    );
  }

  if (id === 'sub-penguin') {
    return (
      <>
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <path d="M 13 -2 L 24 2 L 13 6 Z" fill="#F59E0B" stroke={inkColor} strokeWidth="2.8" />
        <circle cx="6" cy="-4" r="2.2" fill={inkColor} stroke="none" />
      </>
    );
  }

  if (id === 'sub-grandma') {
    return (
      <>
        <circle cx="-11" cy="-15" r="6.5" fill="#FAFAF7" />
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <circle cx="7" cy="-2" r="5" fill="none" strokeWidth="2.8" />
        <circle cx="7" cy="-2" r="1.6" fill={inkColor} stroke="none" />
        {renderMouth(8, 7)}
      </>
    );
  }

  if (id === 'sub-astronaut') {
    return (
      <>
        <circle cx="0" cy="0" r="17" fill="#FAFAF7" />
        <rect x="-2" y="-8" width="16" height="12" rx="5" fill="#E0F2FE" strokeWidth="3" />
        <circle cx="8" cy="-2" r="1.8" fill={inkColor} stroke="none" />
      </>
    );
  }

  if (id === 'sub-teacher') {
    return (
      <>
        <circle cx="0" cy="0" r="15" fill="#FAFAF7" />
        <rect x="2" y="-6" width="10" height="7" rx="2" fill="none" strokeWidth="2.5" />
        <circle cx="7" cy="-2.5" r="1.6" fill={inkColor} stroke="none" />
        {renderMouth(7, 7)}
      </>
    );
  }

  if (id === 'sub-octopus') {
    return (
      <>
        <ellipse cx="0" cy="-2" rx="16" ry="15" fill="#FAFAF7" />
        <circle cx="4" cy="-3" r="2.3" fill={inkColor} stroke="none" />
        <circle cx="11" cy="-3" r="2.3" fill={inkColor} stroke="none" />
        {renderMouth(8, 5)}
      </>
    );
  }

  // If a matched hand-drawn doodle (like pizza, apple, toilet, sofa, or Fry word) is used as the Subject, draw it right as the stick figure's hilarious head!
  const matchedDoodleId = resolveDoodleId(subject);
  if (matchedDoodleId && DOODLE_MAP[matchedDoodleId]) {
    return (
      <g>
        <circle cx="0" cy="0" r="18" fill="#FAFAF7" stroke={inkColor} strokeWidth="3.2" />
        <g
          transform="translate(-15, -15) scale(0.47)"
          fill="none"
          stroke={inkColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {DOODLE_MAP[matchedDoodleId]}
        </g>
      </g>
    );
  }

  // Zero-emoji hand-drawn character head with word badge for abstract/custom subjects!
  return (
    <>
      <circle cx="0" cy="0" r="17" fill="#FAFAF7" />
      <circle cx="-4" cy="-5" r="2.2" fill={inkColor} stroke="none" />
      <circle cx="6" cy="-5" r="2.2" fill={inkColor} stroke="none" />
      {renderMouth(2, 5)}
    </>
  );
};

/** Held prop attached right to the stick-figure's hand/paw */
const HeldPropGraphic: React.FC<{ prop: RigPoseFrame['heldProp']; inkColor: string }> = ({
  prop,
  inkColor,
}) => {
  if (prop === 'brush') {
    return (
      <g transform="translate(0, 20) rotate(-35)">
        <line x1="0" y1="0" x2="22" y2="-10" stroke={inkColor} strokeWidth="4" />
        <path d="M 22 -10 C 28 -16, 34 -12, 30 -5 Z" fill="#EC4899" stroke={inkColor} strokeWidth="2.5" />
      </g>
    );
  }
  if (prop === 'sponge') {
    return (
      <g transform="translate(0, 20)">
        <rect x="-6" y="-5" width="16" height="11" rx="3" fill="#FDE047" stroke={inkColor} strokeWidth="2.8" />
      </g>
    );
  }
  if (prop === 'mic') {
    return (
      <g transform="translate(0, 20) rotate(-30)">
        <line x1="0" y1="0" x2="12" y2="-12" stroke={inkColor} strokeWidth="4" />
        <circle cx="15" cy="-15" r="5.5" fill="#94A3B8" stroke={inkColor} strokeWidth="2.8" />
      </g>
    );
  }
  return null;
};

export const StickActor: React.FC<StickActorProps> = ({
  subject,
  pose,
  inkColor,
  splashColor,
  scale,
  opacity,
}) => {
  const isQuadruped = subject.bodyRig === 'quadruped';
  // Bigger, bolder cartoon scale for kids!
  const baseScale = scale * 1.18;

  return (
    <g
      transform={`translate(${pose.actorX}, ${pose.actorY}) rotate(${pose.actorRotate}, 0, -40) scale(${
        baseScale * pose.actorScaleX
      }, ${baseScale * pose.actorScaleY})`}
      stroke={inkColor}
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={opacity}
    >
      {/* Optional soft crayon color aura for color/effect adjectives */}
      {splashColor && (
        <ellipse
          cx="0"
          cy={isQuadruped ? -38 : -54}
          rx="36"
          ry={isQuadruped ? 28 : 42}
          fill={splashColor}
          stroke="none"
          opacity="0.72"
        />
      )}

      {isQuadruped ? (
        /* ==================== QUADRUPED STICK-ANIMAL RIG ==================== */
        <g transform={`translate(0, -34) rotate(${pose.rearUpAngle}, -16, 4)`}>
          {/* Wagging Tail */}
          <g transform={`translate(-24, -2) rotate(${pose.tailAngle})`}>
            <path d="M 0 0 Q -14 -8 -18 -20" strokeWidth="4.8" />
          </g>

          {/* Back Legs (2-segment) */}
          <g transform={`translate(-20, 2) rotate(${pose.backLegLAngle})`}>
            <line x1="0" y1="0" x2="0" y2="17" />
            <line x1="0" y1="17" x2="-3" y2="32" />
          </g>
          <g transform={`translate(-14, 2) rotate(${pose.backLegRAngle})`}>
            <line x1="0" y1="0" x2="0" y2="17" />
            <line x1="0" y1="17" x2="3" y2="32" />
          </g>

          {/* Horizontal Spine */}
          <path d="M -24 0 Q 0 -4 22 0" strokeWidth="6" />

          {/* Front Legs (2-segment + optional held prop) */}
          <g transform={`translate(16, 2) rotate(${pose.frontLegLAngle})`}>
            <line x1="0" y1="0" x2="0" y2="17" />
            <line x1="0" y1="17" x2="-2" y2="32" />
          </g>
          <g transform={`translate(22, 2) rotate(${pose.frontLegRAngle})`}>
            <line x1="0" y1="0" x2="0" y2="17" />
            <line x1="0" y1="17" x2="3" y2="32" />
            <HeldPropGraphic prop={pose.heldProp} inkColor={inkColor} />
          </g>

          {/* Neck + Expressive Animal Head */}
          <line x1="21" y1="0" x2="28" y2="-13" strokeWidth="5.2" />
          <g transform={`translate(32, -22) rotate(${pose.headTilt})`}>
            <HeadAccessory subject={subject} inkColor={inkColor} mouthOpen={pose.mouthOpen} />
          </g>
        </g>
      ) : (
        /* ==================== BIPED STICK-FIGURE RIG ==================== */
        <g transform="translate(0, -44)">
          {/* Playful Flipnote-style mini cape/tail for flair */}
          {subject.id === 'sub-dinosaur' && (
            <path d="M -2 0 Q -22 8 -34 -4" strokeWidth="5.5" />
          )}
          {subject.id === 'sub-astronaut' && (
            <rect x="-15" y="-30" width="11" height="22" rx="3" fill="#FAFAF7" strokeWidth="3.8" />
          )}

          {/* Left Leg (Thigh + Shin) */}
          <g transform={`rotate(${pose.legLAngle})`}>
            <line x1="0" y1="0" x2="0" y2="23" />
            <g transform={`translate(0, 23) rotate(${pose.shinLAngle})`}>
              <line x1="0" y1="0" x2="0" y2="21" />
              <line x1="0" y1="21" x2="8" y2="21" />
            </g>
          </g>

          {/* Right Leg (Thigh + Shin) */}
          <g transform={`rotate(${pose.legRAngle})`}>
            <line x1="0" y1="0" x2="0" y2="23" />
            <g transform={`translate(0, 23) rotate(${pose.shinRAngle})`}>
              <line x1="0" y1="0" x2="0" y2="21" />
              <line x1="0" y1="21" x2="8" y2="21" />
            </g>
          </g>

          {/* Upper Body (Torso + Arms + Head) */}
          <g transform={`rotate(${pose.torsoLean})`}>
            {/* Torso */}
            <line x1="0" y1="0" x2="0" y2="-36" strokeWidth="5.8" />

            {/* Left Arm (Upper + Forearm) */}
            <g transform={`translate(0, -30) rotate(${pose.armLAngle})`}>
              <line x1="0" y1="0" x2="0" y2="19" />
              <g transform={`translate(0, 19) rotate(${pose.forearmLAngle})`}>
                <line x1="0" y1="0" x2="0" y2="18" />
              </g>
            </g>

            {/* Right Arm (Upper + Forearm + Held Prop) */}
            <g transform={`translate(0, -30) rotate(${pose.armRAngle})`}>
              <line x1="0" y1="0" x2="0" y2="19" />
              <g transform={`translate(0, 19) rotate(${pose.forearmRAngle})`}>
                <line x1="0" y1="0" x2="0" y2="18" />
                <HeldPropGraphic prop={pose.heldProp} inkColor={inkColor} />
              </g>
            </g>

            {/* Head */}
            <g transform={`translate(0, -52) rotate(${pose.headTilt})`}>
              <HeadAccessory subject={subject} inkColor={inkColor} mouthOpen={pose.mouthOpen} />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
