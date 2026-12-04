import React from 'react';

/**
 * 70 minimalist hand-drawn storybook line-art SVGs (viewBox 0 0 64 64).
 * Designed with round strokes so they look charming both as black-ink sketches
 * on white drawing paper and as crisp line icons inside colored Lego bricks.
 */
export const DOODLE_MAP: Record<string, React.ReactNode> = {
  // ==================== SUBJECTS (14) ====================
  'sub-dog': (
    <>
      <path d="M18 24 C12 20, 8 30, 14 38" />
      <path d="M46 24 C52 20, 56 30, 50 38" />
      <ellipse cx="32" cy="34" rx="16" ry="15" />
      <circle cx="26" cy="31" r="2" fill="currentColor" stroke="none" />
      <circle cx="38" cy="31" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="32" cy="37" rx="3.5" ry="2.5" fill="currentColor" stroke="none" />
      <path d="M27 42 Q32 46 37 42" />
      <path d="M32 44 L32 49 Q35 51 35 47" stroke="#EF4444" />
    </>
  ),
  'sub-cat': (
    <>
      <path d="M16 28 L14 12 L26 20" />
      <path d="M48 28 L50 12 L38 20" />
      <ellipse cx="32" cy="35" rx="17" ry="15" />
      <circle cx="25" cy="33" r="2" fill="currentColor" stroke="none" />
      <circle cx="39" cy="33" r="2" fill="currentColor" stroke="none" />
      <path d="M30 37 L34 37 L32 40 Z" fill="currentColor" />
      <path d="M27 42 Q32 45 37 42" />
      <path d="M8 34 L17 35 M9 40 L17 39 M47 35 L56 34 M47 39 L55 40" />
    </>
  ),
  'sub-robot': (
    <>
      <line x1="32" y1="10" x2="32" y2="18" />
      <circle cx="32" cy="8" r="3" />
      <rect x="16" y="18" width="32" height="26" rx="6" />
      <circle cx="25" cy="29" r="3" />
      <circle cx="39" cy="29" r="3" />
      <rect x="23" y="36" width="18" height="4" rx="2" />
      <path d="M10 28 L16 28 M48 28 L54 28" />
      <path d="M22 44 L22 54 M42 44 L42 54" />
    </>
  ),
  'sub-alien': (
    <>
      <path d="M24 17 L18 9 M40 17 L46 9" />
      <circle cx="17" cy="8" r="2.5" />
      <circle cx="47" cy="8" r="2.5" />
      <path d="M16 32 C16 18, 48 18, 48 32 C48 44, 38 52, 32 52 C26 52, 16 44, 16 32 Z" />
      <ellipse cx="25" cy="33" rx="4.5" ry="3" transform="rotate(15 25 33)" fill="currentColor" />
      <ellipse cx="39" cy="33" rx="4.5" ry="3" transform="rotate(-15 39 33)" fill="currentColor" />
      <path d="M27 43 Q32 46 37 43" />
    </>
  ),
  'sub-dinosaur': (
    <>
      <path d="M22 14 C36 12, 46 16, 46 25 C46 30, 38 32, 32 32 L32 46 C32 52, 22 54, 16 50 L10 54" />
      <path d="M18 48 L18 56 M28 48 L28 56" />
      <path d="M32 36 L40 38" />
      <circle cx="38" cy="20" r="2" fill="currentColor" stroke="none" />
      <path d="M36 27 L45 27" />
      <path d="M20 18 L16 22 M18 26 L14 30 M18 34 L14 38" />
    </>
  ),
  'sub-panda': (
    <>
      <circle cx="17" cy="18" r="6" fill="currentColor" />
      <circle cx="47" cy="18" r="6" fill="currentColor" />
      <circle cx="32" cy="35" r="17" />
      <ellipse cx="25" cy="33" rx="4.5" ry="5.5" transform="rotate(-15 25 33)" fill="currentColor" />
      <ellipse cx="39" cy="33" rx="4.5" ry="5.5" transform="rotate(15 39 33)" fill="currentColor" />
      <circle cx="25.5" cy="32" r="1.3" fill="#FFFFFF" stroke="none" />
      <circle cx="38.5" cy="32" r="1.3" fill="#FFFFFF" stroke="none" />
      <ellipse cx="32" cy="40" rx="3" ry="2" fill="currentColor" stroke="none" />
      <path d="M28 45 Q32 48 36 45" />
    </>
  ),
  'sub-penguin': (
    <>
      <path d="M20 48 C18 24, 22 12, 32 12 C42 12, 46 24, 44 48 C42 54, 22 54, 20 48 Z" />
      <path d="M24 44 C24 30, 27 24, 32 24 C37 24, 40 30, 40 44" />
      <circle cx="27" cy="20" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="37" cy="20" r="1.8" fill="currentColor" stroke="none" />
      <path d="M29 24 L35 24 L32 29 Z" stroke="#F59E0B" />
      <path d="M18 30 L11 38 M46 30 L53 38" />
      <path d="M24 53 L21 56 M40 53 L43 56" stroke="#F59E0B" />
    </>
  ),
  'sub-monkey': (
    <>
      <circle cx="13" cy="31" r="5" />
      <circle cx="51" cy="31" r="5" />
      <circle cx="32" cy="33" r="16" />
      <path d="M20 35 C20 26, 28 24, 32 28 C36 24, 44 26, 44 35 C44 44, 20 44, 20 35 Z" />
      <circle cx="27" cy="31" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="37" cy="31" r="1.8" fill="currentColor" stroke="none" />
      <path d="M27 39 Q32 43 37 39" />
      <path d="M30 16 Q33 10 37 15" />
    </>
  ),
  'sub-unicorn': (
    <>
      <path d="M34 22 L43 8 L40 24" stroke="#F59E0B" />
      <path d="M22 24 C22 18, 30 16, 38 22 C46 28, 48 36, 42 42 C36 46, 26 44, 24 52" />
      <path d="M24 22 L16 26 M22 28 L14 34 M22 35 L16 40" stroke="#EC4899" />
      <circle cx="35" cy="30" r="2" fill="currentColor" stroke="none" />
      <path d="M40 37 Q43 39 45 36" />
    </>
  ),
  'sub-octopus': (
    <>
      <path d="M18 32 C18 16, 46 16, 46 32 C46 38, 18 38, 18 32 Z" />
      <circle cx="27" cy="28" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="28" r="2" fill="currentColor" stroke="none" />
      <path d="M29 33 Q32 36 35 33" />
      <path d="M21 36 C16 44, 12 46, 14 52" />
      <path d="M28 37 C26 45, 24 50, 26 54" />
      <path d="M36 37 C38 45, 40 50, 38 54" />
      <path d="M43 36 C48 44, 52 46, 50 52" />
    </>
  ),
  'sub-grandma': (
    <>
      <circle cx="32" cy="13" r="6" />
      <circle cx="32" cy="34" r="15" />
      <circle cx="26" cy="33" r="4.5" />
      <circle cx="38" cy="33" r="4.5" />
      <line x1="30.5" y1="33" x2="33.5" y2="33" />
      <path d="M27 42 Q32 46 37 42" />
      <path d="M18 28 C22 22, 42 22, 46 28" />
    </>
  ),
  'sub-teacher': (
    <>
      <circle cx="32" cy="24" r="11" />
      <circle cx="28" cy="23" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="36" cy="23" r="1.5" fill="currentColor" stroke="none" />
      <path d="M29 28 Q32 31 35 28" />
      <path d="M16 52 C16 40, 48 40, 48 52" />
      <path d="M46 42 L56 26" />
      <path d="M29 41 L32 48 L35 41" />
    </>
  ),
  'sub-astronaut': (
    <>
      <circle cx="32" cy="30" r="16" />
      <rect x="21" y="22" width="22" height="14" rx="6" />
      <circle cx="28" cy="29" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="36" cy="29" r="1.5" fill="currentColor" stroke="none" />
      <path d="M20 46 L44 46 L46 56 L18 56 Z" />
      <line x1="32" y1="14" x2="32" y2="9" />
    </>
  ),
  'sub-frog': (
    <>
      <circle cx="22" cy="20" r="6" />
      <circle cx="42" cy="20" r="6" />
      <circle cx="22" cy="20" r="2" fill="currentColor" stroke="none" />
      <circle cx="42" cy="20" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="32" cy="36" rx="18" ry="13" />
      <path d="M20 37 Q32 45 44 37" />
      <path d="M16 46 L12 52 M48 46 L52 52" />
    </>
  ),

  // ==================== VERBS (12) ====================
  'verb-eat': (
    <>
      <circle cx="32" cy="32" r="16" />
      <path d="M20 33 Q32 44 44 33 Z" />
      <path d="M25 34 L25 38 M32 34 L32 39 M39 34 L39 38" />
      <path d="M12 18 L12 46 M9 18 L9 27 M15 18 L15 27" />
      <path d="M52 18 L52 46 M52 18 C56 22, 56 30, 52 34" />
    </>
  ),
  'verb-kick': (
    <>
      <path d="M16 18 L24 34 L42 28" />
      <path d="M40 24 L47 26 L44 33" />
      <circle cx="50" cy="18" r="5" />
      <path d="M36 14 L42 12 M39 20 L44 19" stroke="#EF4444" />
    </>
  ),
  'verb-hug': (
    <>
      <path d="M14 34 C14 22, 26 22, 32 30 C38 22, 50 22, 50 34 C50 44, 32 54, 32 54 C32 54, 14 44, 14 34 Z" stroke="#EF4444" />
      <path d="M10 38 C16 32, 24 36, 26 42" />
      <path d="M54 38 C48 32, 40 36, 38 42" />
    </>
  ),
  'verb-kiss': (
    <>
      <path d="M14 34 C20 26, 28 28, 32 32 C36 28, 44 26, 50 34 C44 44, 20 44, 14 34 Z" stroke="#EC4899" />
      <path d="M18 34 Q32 37 46 34" stroke="#EC4899" />
      <path d="M46 18 C46 14, 52 14, 52 18 C52 22, 46 25, 46 25 C46 25, 40 22, 40 18 C40 14, 46 14, 46 18 Z" stroke="#EF4444" />
    </>
  ),
  'verb-chase': (
    <>
      <circle cx="38" cy="16" r="5" />
      <path d="M36 22 L30 34 L42 40 L38 52" />
      <path d="M30 34 L20 44" />
      <path d="M24 26 L36 26 L46 22" />
      <path d="M10 24 L18 24 M8 32 L16 32 M10 40 L16 40" stroke="#F59E0B" />
    </>
  ),
  'verb-jump-on': (
    <>
      <path d="M14 48 Q32 10 50 44" strokeDasharray="4 4" />
      <path d="M44 44 L51 45 L51 38" />
      <ellipse cx="32" cy="52" rx="16" ry="4" />
    </>
  ),
  'verb-paint': (
    <>
      <path d="M16 48 L44 20 L49 25 L21 53 Z" />
      <path d="M44 20 C48 12, 54 12, 54 18 C54 22, 50 24, 49 25" stroke="#EC4899" />
      <path d="M14 50 C10 52, 10 56, 16 56" stroke="#3B82F6" />
      <circle cx="20" cy="20" r="3" stroke="#F59E0B" />
      <circle cx="30" cy="14" r="2.5" stroke="#22C55E" />
    </>
  ),
  'verb-wash': (
    <>
      <circle cx="24" cy="36" r="11" />
      <circle cx="43" cy="24" r="8" />
      <circle cx="44" cy="44" r="6" />
      <path d="M20 31 A6 6 0 0 1 26 29" />
      <path d="M40 21 A4 4 0 0 1 44 20" />
    </>
  ),
  'verb-wear': (
    <>
      <path d="M10 42 L54 42" />
      <path d="M18 42 L22 18 L42 18 L46 42" />
      <line x1="20" y1="34" x2="44" y2="34" stroke="#F59E0B" />
    </>
  ),
  'verb-throw': (
    <>
      <path d="M12 46 Q28 14 52 24" strokeDasharray="5 4" />
      <circle cx="52" cy="24" r="5" />
      <path d="M14 48 L22 44 M18 52 L24 49" />
    </>
  ),
  'verb-sing-to': (
    <>
      <path d="M24 44 L24 18 L46 14 L46 38" />
      <circle cx="19" cy="44" r="5" />
      <circle cx="41" cy="38" r="5" />
      <path d="M24 24 L46 20" />
    </>
  ),
  'verb-lick': (
    <>
      <path d="M16 26 Q32 34 48 26" />
      <path d="M24 30 L24 44 C24 52, 40 52, 40 44 L40 30" stroke="#EC4899" />
      <line x1="32" y1="32" x2="32" y2="45" stroke="#EC4899" />
    </>
  ),

  // ==================== NOUNS (14) ====================
  'noun-apple': (
    <>
      <path d="M32 22 C22 16, 12 24, 14 36 C16 48, 24 54, 32 50 C40 54, 48 48, 50 36 C52 24, 42 16, 32 22 Z" />
      <path d="M32 22 Q33 13 38 10" />
      <path d="M33 16 Q42 12 44 18 Q38 20 33 16 Z" stroke="#22C55E" />
    </>
  ),
  'noun-pizza': (
    <>
      <path d="M14 18 L52 30 L22 54 Z" />
      <path d="M14 18 Q22 12 30 16 Q42 20 52 30" />
      <circle cx="28" cy="30" r="3" stroke="#EF4444" />
      <circle cx="36" cy="34" r="3" stroke="#EF4444" />
      <circle cx="26" cy="41" r="2.5" stroke="#EF4444" />
    </>
  ),
  'noun-banana': (
    <>
      <path d="M16 44 C26 52, 48 44, 50 18 C46 16, 44 18, 42 24 C38 36, 26 42, 16 40 Z" />
      <path d="M48 16 L51 12" />
    </>
  ),
  'noun-sofa': (
    <>
      <rect x="14" y="20" width="36" height="16" rx="4" />
      <rect x="8" y="28" width="8" height="18" rx="3" />
      <rect x="48" y="28" width="8" height="18" rx="3" />
      <rect x="16" y="36" width="32" height="10" rx="2" />
      <line x1="14" y1="46" x2="14" y2="52" />
      <line x1="50" y1="46" x2="50" y2="52" />
    </>
  ),
  'noun-homework': (
    <>
      <rect x="16" y="10" width="32" height="44" rx="3" />
      <line x1="22" y1="20" x2="42" y2="20" />
      <line x1="22" y1="28" x2="42" y2="28" />
      <line x1="22" y1="36" x2="36" y2="36" />
      <path d="M36 42 L41 47 L48 38" stroke="#EF4444" />
    </>
  ),
  'noun-sock': (
    <>
      <path d="M24 12 L40 12 L40 34 C40 40, 48 42, 46 49 C44 54, 34 54, 24 46 C20 42, 24 34, 24 34 Z" />
      <line x1="24" y1="19" x2="40" y2="19" stroke="#EF4444" />
      <path d="M14 22 Q10 18 14 14 M10 30 Q6 26 10 22" stroke="#22C55E" />
    </>
  ),
  'noun-toilet': (
    <>
      <rect x="16" y="12" width="14" height="22" rx="2" />
      <path d="M18 34 L50 34 C50 46, 38 50, 26 48 L22 54 L42 54" />
      <line x1="12" y1="18" x2="16" y2="18" />
    </>
  ),
  'noun-icecream': (
    <>
      <path d="M22 32 L42 32 L32 56 Z" />
      <path d="M20 32 C16 24, 22 18, 28 20 C30 12, 42 14, 42 22 C48 22, 48 32, 42 32" />
      <circle cx="34" cy="12" r="2.5" stroke="#EF4444" />
    </>
  ),
  'noun-umbrella': (
    <>
      <path d="M10 34 C12 16, 52 16, 54 34 Q46 30 40 34 Q32 30 24 34 Q18 30 10 34 Z" />
      <path d="M32 32 L32 50 C32 55, 24 55, 24 50" />
      <line x1="32" y1="12" x2="32" y2="18" />
    </>
  ),
  'noun-broccoli': (
    <>
      <path d="M26 36 L24 54 L40 54 L38 36" />
      <path d="M18 34 C12 28, 16 18, 24 20 C26 12, 38 12, 40 20 C48 18, 52 28, 46 34 C42 38, 22 38, 18 34 Z" />
    </>
  ),
  'noun-hamburger': (
    <>
      <path d="M14 28 C14 14, 50 14, 50 28 Z" />
      <path d="M12 34 Q18 30 24 34 Q30 38 36 34 Q42 30 52 34" stroke="#22C55E" />
      <rect x="14" y="38" width="36" height="6" rx="3" />
      <path d="M16 44 L48 44 C48 52, 16 52, 16 44 Z" />
    </>
  ),
  'noun-skateboard': (
    <>
      <path d="M10 32 L16 36 L48 36 L54 32" />
      <circle cx="22" cy="43" r="4.5" />
      <circle cx="42" cy="43" r="4.5" />
    </>
  ),
  'noun-balloon': (
    <>
      <ellipse cx="32" cy="24" rx="14" ry="17" />
      <path d="M30 41 L34 41 L32 45 Z" />
      <path d="M32 45 Q26 50 32 56" />
      <path d="M25 17 A7 7 0 0 1 30 13" />
    </>
  ),
  'noun-egg': (
    <>
      <path d="M32 10 C44 10, 50 28, 48 42 C46 52, 18 52, 16 42 C14 28, 20 10, 32 10 Z" />
      <path d="M24 22 A10 14 0 0 1 28 16" />
    </>
  ),

  // ==================== ADJECTIVES (12) ====================
  'adj-giant': (
    <>
      <path d="M12 50 L28 14 L44 50 Z" />
      <path d="M36 50 L46 28 L56 50 Z" />
      <path d="M22 28 L28 32 L34 28" />
    </>
  ),
  'adj-tiny': (
    <>
      <circle cx="28" cy="28" r="14" />
      <line x1="38" y1="38" x2="52" y2="52" />
      <circle cx="28" cy="28" r="3" fill="currentColor" />
    </>
  ),
  'adj-sleepy': (
    <>
      <path d="M14 24 L28 24 L14 38 L28 38" />
      <path d="M34 14 L46 14 L34 26 L46 26" />
      <path d="M38 36 L50 36 L38 48 L50 48" />
    </>
  ),
  'adj-stinky': (
    <>
      <path d="M20 50 Q14 40 20 30 Q26 20 20 12" />
      <path d="M32 52 Q26 42 32 32 Q38 22 32 14" />
      <path d="M44 50 Q38 40 44 30 Q50 20 44 12" />
    </>
  ),
  'adj-purple': (
    <>
      <path d="M32 12 C44 26, 48 34, 48 40 C48 49, 41 54, 32 54 C23 54, 16 49, 16 40 C16 34, 20 26, 32 12 Z" stroke="#A855F7" />
      <circle cx="32" cy="40" r="6" fill="#A855F7" stroke="none" opacity="0.45" />
    </>
  ),
  'adj-rainbow': (
    <>
      <path d="M10 46 A22 22 0 0 1 54 46" stroke="#EF4444" />
      <path d="M16 46 A16 16 0 0 1 48 46" stroke="#F59E0B" />
      <path d="M22 46 A10 10 0 0 1 42 46" stroke="#3B82F6" />
    </>
  ),
  'adj-icy': (
    <>
      <rect x="16" y="16" width="32" height="32" rx="4" stroke="#06B6D4" />
      <path d="M22 24 L30 24 M22 30 L26 30" stroke="#06B6D4" />
      <path d="M38 38 L42 34" stroke="#06B6D4" />
    </>
  ),
  'adj-spicy': (
    <>
      <path d="M32 10 C42 22, 48 30, 46 42 C44 50, 20 50, 18 42 C16 32, 24 26, 26 20 C26 26, 30 26, 32 10 Z" stroke="#EF4444" />
      <path d="M32 30 C36 36, 36 44, 32 44 C28 44, 28 36, 32 30 Z" stroke="#F59E0B" />
    </>
  ),
  'adj-bouncy': (
    <>
      <circle cx="32" cy="24" r="12" />
      <path d="M24 18 Q32 24 40 18 M24 30 Q32 24 40 30" />
      <path d="M18 44 Q25 48 32 44 Q39 48 46 44" />
      <path d="M24 52 L40 52" />
    </>
  ),
  'adj-invisible': (
    <>
      <path d="M18 52 L18 28 C18 16, 46 16, 46 28 L46 52 L40 46 L34 52 L28 46 L22 52 Z" strokeDasharray="4 4" />
      <circle cx="27" cy="29" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="29" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  'adj-golden': (
    <>
      <path d="M32 10 L36 26 L52 30 L36 34 L32 50 L28 34 L12 30 L28 26 Z" stroke="#F59E0B" />
      <path d="M48 14 L50 18 L54 20 L50 22 L48 26 L46 22 L42 20 L46 18 Z" stroke="#F59E0B" />
    </>
  ),
  'adj-angry': (
    <>
      <path d="M16 20 L28 26 L20 34" stroke="#EF4444" />
      <path d="M48 20 L36 26 L44 34" stroke="#EF4444" />
      <path d="M16 46 L28 40 L20 34" stroke="#EF4444" />
      <path d="M48 46 L36 40 L44 34" stroke="#EF4444" />
    </>
  ),

  // ==================== PLACES (10) ====================
  'place-park': (
    <>
      <path d="M32 54 L32 34" />
      <circle cx="32" cy="24" r="14" />
      <path d="M10 54 L54 54" />
    </>
  ),
  'place-moon': (
    <>
      <circle cx="32" cy="32" r="20" />
      <circle cx="25" cy="25" r="4" />
      <circle cx="39" cy="36" r="5" />
      <circle cx="26" cy="40" r="2.5" />
    </>
  ),
  'place-bathtub': (
    <>
      <path d="M10 34 L54 34 L50 48 C48 52, 16 52, 14 48 Z" />
      <path d="M16 34 L16 18 C16 14, 22 14, 24 18" />
      <circle cx="36" cy="24" r="4" />
      <circle cx="44" cy="20" r="3" />
    </>
  ),
  'place-classroom': (
    <>
      <rect x="10" y="16" width="44" height="28" rx="3" />
      <path d="M18 26 L30 26 M18 34 L38 34" />
      <path d="M22 44 L18 54 M42 44 L46 54" />
    </>
  ),
  'place-kitchen': (
    <>
      <circle cx="28" cy="34" r="14" />
      <line x1="40" y1="42" x2="54" y2="52" />
      <circle cx="28" cy="34" r="5" stroke="#F59E0B" />
    </>
  ),
  'place-jungle': (
    <>
      <path d="M30 54 Q26 36 34 22" />
      <path d="M34 22 Q20 14 12 24" />
      <path d="M34 22 Q28 10 20 12" />
      <path d="M34 22 Q48 14 54 24" />
      <path d="M34 22 Q42 10 48 12" />
    </>
  ),
  'place-castle': (
    <>
      <path d="M14 52 L14 24 L20 24 L20 30 L26 30 L26 24 L38 24 L38 30 L44 30 L44 24 L50 24 L50 52 Z" />
      <path d="M27 52 L27 40 A5 5 0 0 1 37 40 L37 52" />
      <line x1="32" y1="12" x2="32" y2="24" />
      <path d="M32 12 L42 16 L32 20" stroke="#EF4444" />
    </>
  ),
  'place-beach': (
    <>
      <path d="M10 48 Q22 42 32 48 Q42 54 54 48" stroke="#06B6D4" />
      <path d="M16 32 C20 18, 44 18, 48 32 Z" />
      <line x1="32" y1="32" x2="32" y2="46" />
    </>
  ),
  'place-zoo': (
    <>
      <rect x="12" y="18" width="40" height="34" rx="4" />
      <line x1="22" y1="18" x2="22" y2="52" />
      <line x1="32" y1="18" x2="32" y2="52" />
      <line x1="42" y1="18" x2="42" y2="52" />
    </>
  ),
  'place-bedroom': (
    <>
      <path d="M10 48 L10 26 M10 38 L54 38 L54 48" />
      <rect x="14" y="30" width="12" height="8" rx="2" />
      <path d="M26 32 L50 32 L50 38" />
    </>
  ),

  // ==================== TIMES (8) ====================
  'time-morning': (
    <>
      <path d="M10 44 L54 44" />
      <path d="M18 44 A14 14 0 0 1 46 44" stroke="#F59E0B" />
      <path d="M32 16 L32 24 M16 24 L21 29 M48 24 L43 29" stroke="#F59E0B" />
    </>
  ),
  'time-noon': (
    <>
      <circle cx="32" cy="32" r="11" stroke="#F59E0B" />
      <path d="M32 10 L32 16 M32 48 L32 54 M10 32 L16 32 M48 32 L54 32 M17 17 L21 21 M43 43 L47 47 M47 17 L43 21 M21 43 L17 47" stroke="#F59E0B" />
    </>
  ),
  'time-sunset': (
    <>
      <path d="M10 42 L54 42" />
      <path d="M20 42 A12 12 0 0 1 44 42" stroke="#F97316" />
      <path d="M14 50 L50 50" />
    </>
  ),
  'time-midnight': (
    <>
      <path d="M38 14 C24 16, 18 30, 26 44 C32 52, 46 50, 50 42 C38 44, 30 34, 38 14 Z" />
      <path d="M46 18 L48 22 L52 24 L48 26 L46 30 L44 26 L40 24 L44 22 Z" stroke="#F59E0B" />
    </>
  ),
  'time-rainy': (
    <>
      <path d="M18 34 C12 34, 10 24, 18 22 C20 14, 34 12, 38 20 C48 18, 52 34, 44 34 Z" />
      <path d="M22 42 L19 50 M32 42 L29 50 M42 42 L39 50" stroke="#3B82F6" />
    </>
  ),
  'time-snowy': (
    <>
      <line x1="32" y1="12" x2="32" y2="52" stroke="#06B6D4" />
      <line x1="12" y1="32" x2="52" y2="32" stroke="#06B6D4" />
      <line x1="18" y1="18" x2="46" y2="46" stroke="#06B6D4" />
      <line x1="46" y1="18" x2="18" y2="46" stroke="#06B6D4" />
    </>
  ),
  'time-party': (
    <>
      <path d="M14 50 L26 16 L46 36 Z" />
      <path d="M38 14 L44 10 M46 22 L54 20 M32 10 L34 6" stroke="#EC4899" />
      <circle cx="50" cy="14" r="2" fill="#F59E0B" stroke="none" />
    </>
  ),
  'time-stormy': (
    <>
      <circle cx="32" cy="34" r="16" />
      <path d="M32 24 L32 34 L40 38" />
      <path d="M16 16 L22 20 M48 16 L42 20" />
    </>
  ),

  // ==================== ADVERBS (副詞簡筆畫) ====================
  'adv-quickly': (
    <>
      <path d="M36 10 L18 34 L32 34 L26 54 L46 28 L32 28 Z" stroke="#F59E0B" />
    </>
  ),
  'adv-slowly': (
    <>
      <path d="M14 42 C14 26, 42 26, 44 42 Z" />
      <circle cx="50" cy="38" r="5" />
      <path d="M18 42 L16 50 M38 42 L40 50 M24 34 Q30 30 34 36" />
    </>
  ),
  'adv-suddenly': (
    <>
      <path d="M32 10 L36 24 L50 18 L42 32 L54 40 L38 42 L34 54 L26 42 L12 40 L22 30 L14 18 L28 24 Z" stroke="#EF4444" />
    </>
  ),
  'adv-happily': (
    <>
      <circle cx="32" cy="32" r="18" />
      <path d="M22 28 Q25 23 28 28 M36 28 Q39 23 42 28" />
      <path d="M22 36 Q32 46 42 36" stroke="#EC4899" />
    </>
  ),
  'adv-carefully': (
    <>
      <circle cx="28" cy="28" r="14" />
      <line x1="38" y1="38" x2="52" y2="52" />
      <circle cx="28" cy="28" r="5" />
    </>
  ),
  'adv-loudly': (
    <>
      <path d="M14 28 L26 28 L42 16 L42 48 L26 36 L14 36 Z" />
      <path d="M48 24 Q54 32 48 40 M52 18 Q60 32 52 46" stroke="#EF4444" />
    </>
  ),
  'adv-quietly': (
    <>
      <circle cx="32" cy="32" r="17" />
      <circle cx="25" cy="27" r="2" fill="currentColor" stroke="none" />
      <circle cx="39" cy="27" r="2" fill="currentColor" stroke="none" />
      <line x1="32" y1="34" x2="32" y2="52" strokeWidth="4" />
    </>
  ),
  'adv-wildly': (
    <>
      <path d="M12 18 Q32 10 52 18 Q32 28 16 32 Q42 38 22 46 Q36 52 30 56" stroke="#A855F7" />
    </>
  ),
  'adv-gently': (
    <>
      <path d="M16 50 C22 30, 38 14, 52 12 C48 28, 36 42, 16 50 Z" />
      <path d="M16 50 L44 20" />
    </>
  ),
  'adv-bravely': (
    <>
      <path d="M32 10 L50 18 L46 40 L32 54 L18 40 L14 18 Z" stroke="#3B82F6" />
      <path d="M32 22 L32 42 M24 32 L40 32" stroke="#F59E0B" />
    </>
  ),
  'adv-lazily': (
    <>
      <path d="M12 42 L52 42" />
      <circle cx="24" cy="34" r="6" />
      <path d="M30 38 Q42 34 48 40" />
      <path d="M38 16 L48 16 L38 26 L48 26" />
    </>
  ),
  'adv-angrily': (
    <>
      <circle cx="32" cy="34" r="16" />
      <path d="M22 26 L29 30 M42 26 L35 30" stroke="#EF4444" />
      <path d="M24 42 Q32 36 40 42" stroke="#EF4444" />
    </>
  ),
  'adv-politely': (
    <>
      <path d="M12 44 L52 44 M20 44 L24 20 L40 20 L44 44" />
      <path d="M22 36 L42 36" stroke="#F59E0B" />
    </>
  ),
  'adv-early': (
    <>
      <path d="M10 44 L54 44" />
      <path d="M18 44 A14 14 0 0 1 46 44" stroke="#F59E0B" />
    </>
  ),

  // ==================== PREPOSITIONS (介係詞空間簡筆畫) ====================
  'prep-on': (
    <>
      <rect x="14" y="34" width="36" height="18" rx="3" />
      <circle cx="32" cy="22" r="9" stroke="#10B981" />
    </>
  ),
  'prep-under': (
    <>
      <rect x="14" y="14" width="36" height="16" rx="3" />
      <circle cx="32" cy="44" r="9" stroke="#10B981" />
    </>
  ),
  'prep-in': (
    <>
      <path d="M14 24 L14 50 L50 50 L50 24" />
      <circle cx="32" cy="36" r="9" stroke="#10B981" />
    </>
  ),
  'prep-above': (
    <>
      <rect x="16" y="40" width="32" height="14" rx="3" />
      <circle cx="32" cy="18" r="8" stroke="#10B981" />
      <path d="M32 36 L32 28" strokeDasharray="3 3" />
    </>
  ),
  'prep-next-to': (
    <>
      <rect x="10" y="24" width="20" height="24" rx="3" />
      <circle cx="45" cy="36" r="10" stroke="#10B981" />
    </>
  ),
  'prep-behind': (
    <>
      <circle cx="40" cy="24" r="10" stroke="#10B981" strokeDasharray="4 3" />
      <rect x="14" y="24" width="24" height="26" rx="3" fill="#FAFAF7" />
    </>
  ),
  'prep-in-front-of': (
    <>
      <rect x="24" y="18" width="24" height="26" rx="3" strokeDasharray="4 3" />
      <circle cx="24" cy="40" r="10" fill="#FAFAF7" stroke="#10B981" />
    </>
  ),
  'prep-near': (
    <>
      <rect x="12" y="26" width="18" height="22" rx="3" />
      <circle cx="46" cy="37" r="8" stroke="#10B981" />
      <path d="M33 37 L36 37" />
    </>
  ),
  'prep-beside': (
    <>
      <rect x="12" y="24" width="18" height="24" rx="3" />
      <circle cx="44" cy="36" r="9" stroke="#10B981" />
    </>
  ),
  'prep-around': (
    <>
      <rect x="24" y="24" width="16" height="16" rx="3" />
      <circle cx="32" cy="32" r="20" stroke="#10B981" strokeDasharray="6 4" />
    </>
  ),
  'prep-outside': (
    <>
      <rect x="12" y="20" width="24" height="28" rx="3" />
      <circle cx="48" cy="34" r="7" stroke="#10B981" />
      <path d="M36 34 L41 34" />
    </>
  ),
  'prep-inside': (
    <>
      <rect x="14" y="16" width="36" height="34" rx="4" />
      <circle cx="32" cy="33" r="8" stroke="#10B981" />
    </>
  ),

  // ==================== EXTRA G1-6 DOODLES ====================
  'sub-rabbit': (
    <>
      <ellipse cx="25" cy="18" rx="4" ry="11" />
      <ellipse cx="39" cy="18" rx="4" ry="11" />
      <circle cx="32" cy="38" r="14" />
      <circle cx="27" cy="36" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="36" r="2" fill="currentColor" stroke="none" />
      <path d="M29 42 Q32 45 35 42" />
    </>
  ),
  'sub-lion': (
    <>
      <circle cx="32" cy="32" r="20" strokeDasharray="6 4" stroke="#F59E0B" />
      <circle cx="32" cy="32" r="13" />
      <circle cx="27" cy="30" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="30" r="2" fill="currentColor" stroke="none" />
      <path d="M28 37 Q32 40 36 37" />
    </>
  ),
  'sub-elephant': (
    <>
      <circle cx="16" cy="30" r="9" />
      <circle cx="48" cy="30" r="9" />
      <circle cx="32" cy="30" r="14" />
      <path d="M32 36 Q32 52 42 50" />
      <circle cx="27" cy="28" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="28" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  'sub-boy': (
    <>
      <circle cx="32" cy="34" r="14" />
      <path d="M18 28 Q32 16 46 28" />
      <circle cx="27" cy="33" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="33" r="2" fill="currentColor" stroke="none" />
      <path d="M27 40 Q32 44 37 40" />
    </>
  ),
  'sub-girl': (
    <>
      <circle cx="14" cy="28" r="5" />
      <circle cx="50" cy="28" r="5" />
      <circle cx="32" cy="34" r="14" />
      <circle cx="27" cy="33" r="2" fill="currentColor" stroke="none" />
      <circle cx="37" cy="33" r="2" fill="currentColor" stroke="none" />
      <path d="M27 40 Q32 44 37 40" />
    </>
  ),
  'noun-book': (
    <>
      <path d="M12 18 Q22 14 32 20 Q42 14 52 18 L52 48 Q42 44 32 50 Q22 44 12 48 Z" />
      <line x1="32" y1="20" x2="32" y2="50" />
    </>
  ),
  'noun-pencil': (
    <>
      <path d="M14 50 L44 20 L50 26 L20 56 L12 58 Z" />
      <line x1="38" y1="26" x2="44" y2="32" />
    </>
  ),
  'noun-cake': (
    <>
      <rect x="14" y="30" width="36" height="22" rx="4" />
      <path d="M14 38 Q23 44 32 38 Q41 44 50 38" stroke="#EC4899" />
      <line x1="32" y1="18" x2="32" y2="30" />
      <circle cx="32" cy="14" r="3" stroke="#F59E0B" />
    </>
  ),
  'noun-car': (
    <>
      <path d="M12 38 L16 24 L46 24 L52 38 Z" />
      <rect x="8" y="36" width="48" height="12" rx="4" />
      <circle cx="20" cy="48" r="5" />
      <circle cx="44" cy="48" r="5" />
    </>
  ),
  'noun-star': (
    <>
      <path d="M32 10 L38 24 L54 26 L42 36 L45 52 L32 44 L19 52 L22 36 L10 26 L26 24 Z" stroke="#F59E0B" />
    </>
  ),
  'noun-ball': (
    <>
      <circle cx="32" cy="32" r="18" />
      <path d="M32 24 L39 29 L36 38 L28 38 L25 29 Z" />
    </>
  ),
  'noun-flower': (
    <>
      <circle cx="32" cy="26" r="6" stroke="#F59E0B" />
      <circle cx="32" cy="14" r="6" />
      <circle cx="44" cy="24" r="6" />
      <circle cx="20" cy="24" r="6" />
      <circle cx="39" cy="36" r="6" />
      <circle cx="25" cy="36" r="6" />
      <line x1="32" y1="36" x2="32" y2="56" stroke="#22C55E" />
    </>
  ),
};
