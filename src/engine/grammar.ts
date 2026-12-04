import {
  DeterminerChoice,
  DifficultyLevel,
  PosType,
  SentenceDraft,
  SlotKey,
  TenseType,
  VerbFormChoice,
  WordItem,
} from '../types/game';

export interface SentenceToken {
  id: string;
  text: string;
  pos?: PosType | 'article' | 'prefix' | 'punctuation';
  slotKey?: SlotKey;
  magicChanged?: boolean;
  magicReason?: string;
}

export type CoachFixAction =
  | { type: 'setVerbForm'; value: VerbFormChoice }
  | { type: 'setDeterminer'; value: DeterminerChoice };

export interface GrammarCoachTip {
  id: string;
  message: string;
  fixLabel?: string;
  fixAction?: CoachFixAction;
}

export interface RenderedSentence {
  fullText: string;
  tokens: SentenceToken[];
  magicNotes: string[];
  coachTips: GrammarCoachTip[];
  detectedTense: TenseType;
  verbDisplayText?: string;
  verbBadge?: string;
  isComplete: boolean;
}

const VOWEL_SOUND_EXCEPTIONS_A = ['unicorn', 'uniform', 'university', 'ufo', 'use', 'useful', 'one'];
const VOWEL_SOUND_EXCEPTIONS_AN = ['hour', 'honest', 'honor', 'heir'];

/** Choose 'a' or 'an' based on phonetic vowel sound */
export function chooseArticle(nextWord: string): 'a' | 'an' {
  const clean = nextWord.trim().toLowerCase();
  if (!clean) return 'a';
  const firstWord = clean.split(/\s+/)[0];

  if (VOWEL_SOUND_EXCEPTIONS_A.some((ex) => firstWord.startsWith(ex))) {
    return 'a';
  }
  if (VOWEL_SOUND_EXCEPTIONS_AN.some((ex) => firstWord.startsWith(ex))) {
    return 'an';
  }
  return /^[aeiou]/.test(firstWord) ? 'an' : 'a';
}

/** Conjugate English verb to 3rd person singular present tense */
export function conjugateThirdPerson(verb: WordItem): {
  conjugated: string;
  changed: boolean;
  suffix: string;
} {
  if (verb.thirdPerson) {
    return {
      conjugated: verb.thirdPerson,
      changed: verb.thirdPerson !== verb.text,
      suffix: verb.thirdPerson.replace(verb.text, '') || '+s',
    };
  }

  const head = verb.text.trim().split(/\s+/)[0];
  let conjugatedHead = head;
  let suffix = '+s';

  if (head.toLowerCase() === 'have') {
    conjugatedHead = 'has';
    suffix = '→has';
  } else if (/(s|sh|ch|x|z|o)$/i.test(head)) {
    conjugatedHead = `${head}es`;
    suffix = '+es';
  } else if (/[^aeiou]y$/i.test(head)) {
    conjugatedHead = `${head.slice(0, -1)}ies`;
    suffix = 'y→ies';
  } else {
    conjugatedHead = `${head}s`;
    suffix = '+s';
  }

  return {
    conjugated: conjugatedHead,
    changed: conjugatedHead !== verb.text,
    suffix,
  };
}

/** Conjugate English verb to simple past tense */
export function conjugatePastTense(verb: WordItem): string {
  if (verb.pastTense) return verb.pastTense;
  const head = verb.text.trim().split(/\s+/)[0];
  if (/e$/i.test(head)) return `${head}d`;
  if (/[^aeiou]y$/i.test(head)) return `${head.slice(0, -1)}ied`;
  return `${head}ed`;
}

/** Conjugate English verb to simple future tense */
export function conjugateFutureTense(verb: WordItem): string {
  return `will ${verb.text.trim()}`;
}

function capitalizeFirst(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export interface BuildSentenceOptions {
  difficulty?: DifficultyLevel;
  prefix?: string;
  /** Lv.3 user-chosen determiner for subject ('the' | 'a' | 'an' | 'my' | 'none') */
  determiner?: DeterminerChoice;
  /** Lv.3 user-chosen verb form ('base' | 'present_s' | 'past' | 'future') */
  verbForm?: VerbFormChoice;
}

export function buildRenderedSentence(
  draft: SentenceDraft,
  options: BuildSentenceOptions = {}
): RenderedSentence {
  const {
    difficulty = 2,
    prefix,
    determiner = 'the',
    verbForm = 'present_s',
  } = options;

  const tokens: SentenceToken[] = [];
  const magicNotes: string[] = [];
  const coachTips: GrammarCoachTip[] = [];

  const hasCore = Boolean(draft.subject && (draft.verb || draft.auxiliary) && (draft.noun || draft.nounAdj || draft.verb));
  let needCapitalize = true;

  // Determine sentence tense from the Time word (if present)
  const detectedTense: TenseType = draft.time?.tense || 'present';

  const pushToken = (token: SentenceToken) => {
    const text = needCapitalize ? capitalizeFirst(token.text) : token.text;
    needCapitalize = false;
    tokens.push({ ...token, text });
  };

  if (prefix) {
    pushToken({
      id: 'tok-prefix',
      text: prefix,
      pos: 'prefix',
    });
  }

  // ==================== 1. SUBJECT PHRASE ====================
  if (draft.subject || draft.subjectDet) {
    const nextWordText = draft.subjectAdj
      ? draft.subjectAdj.text
      : draft.subject
      ? draft.subject.text
      : '';

    // Explicit Determiner brick (Lv.2 & Lv.3) takes priority!
    if (draft.subjectDet && difficulty >= 2) {
      const detText = draft.subjectDet.text.toLowerCase();
      const idealArt = nextWordText ? chooseArticle(nextWordText) : 'a';
      if (difficulty === 2 && (detText === 'a' || detText === 'an') && nextWordText && detText !== idealArt) {
        pushToken({
          id: 'tok-sub-det',
          text: idealArt,
          pos: 'determiner',
          slotKey: 'subjectDet',
          magicChanged: true,
          magicReason: `因為 "${nextWordText}" 的發音，自動調整為 "${idealArt}"！`,
        });
        magicNotes.push(`✨ 母音魔法：${detText} → ${idealArt} ${nextWordText}`);
      } else {
        pushToken({
          id: 'tok-sub-det',
          text: draft.subjectDet.text,
          pos: 'determiner',
          slotKey: 'subjectDet',
        });
        if (difficulty === 3 && nextWordText) {
          if (detText === 'a' && idealArt === 'an') {
            coachTips.push({
              id: 'tip-det-an',
              message: `「${nextWordText}」是母音開頭，限定詞用 "an" 唸起來更正確喔！`,
            });
          } else if (detText === 'an' && idealArt === 'a') {
            coachTips.push({
              id: 'tip-det-a',
              message: `「${nextWordText}」不是母音開頭，限定詞用 "a" 才正確喔！`,
            });
          }
        }
      }
    } else if (draft.subject) {
      const needsArticle =
        draft.subject.pos !== 'pronoun' &&
        !draft.subject.properNoun &&
        !draft.subject.plural &&
        !draft.subject.uncountable;

      if (needsArticle) {
        if (difficulty < 3) {
          pushToken({
            id: 'tok-sub-art',
            text: 'the',
            pos: 'article',
          });
        } else {
          if (determiner !== 'none') {
            pushToken({
              id: 'tok-sub-art',
              text: determiner,
              pos: 'article',
            });
            const idealArt = chooseArticle(nextWordText);
            if (determiner === 'a' && idealArt === 'an') {
              coachTips.push({
                id: 'tip-art-an',
                message: `「${nextWordText}」是母音開頭，冠詞用 "An" 唸起來更順喔！`,
                fixLabel: '改用 An',
                fixAction: { type: 'setDeterminer', value: 'an' },
              });
            } else if (determiner === 'an' && idealArt === 'a') {
              coachTips.push({
                id: 'tip-art-a',
                message: `「${nextWordText}」不是母音開頭，冠詞用 "A" 才正確喔！`,
                fixLabel: '改用 A',
                fixAction: { type: 'setDeterminer', value: 'a' },
              });
            }
          } else {
            coachTips.push({
              id: 'tip-art-missing',
              message: `單數可數主詞「${draft.subject.text}」前面通常需要加上限定詞（如 The / A / An / My）喔！`,
              fixLabel: '加上 The',
              fixAction: { type: 'setDeterminer', value: 'the' },
            });
          }
        }
      }
    }

    if (draft.subjectAdj && difficulty >= 2) {
      pushToken({
        id: 'tok-sub-adj',
        text: draft.subjectAdj.text,
        pos: 'adjective',
        slotKey: 'subjectAdj',
      });
    }

    if (draft.subject) {
      pushToken({
        id: 'tok-sub',
        text: draft.subject.text,
        pos: draft.subject.pos,
        slotKey: 'subject',
      });
    }
  }

  // ==================== 2. AUXILIARY / BE VERB + MAIN VERB ====================
  let verbDisplayText: string | undefined;
  let verbBadge: string | undefined;

  const auxLower = draft.auxiliary?.text.toLowerCase() || '';
  const hasModalOrDoAux = Boolean(
    draft.auxiliary &&
      /^(can|could|will|would|shall|should|may|might|must|do|does|did|don't|doesn't|didn't|can't|cannot|couldn't|won't|wouldn't|let's|i'll|we'll)$/i.test(
        auxLower
      )
  );

  if (draft.auxiliary) {
    pushToken({
      id: 'tok-aux',
      text: draft.auxiliary.text,
      pos: 'auxiliary',
      slotKey: 'auxiliary',
    });
  }

  if (draft.verb) {
    const isFirstOrSecondOrPlural =
      draft.subject?.plural ||
      /^(i|you|we|they)$/i.test(draft.subject?.text || '');
    const isSingularSubject = !isFirstOrSecondOrPlural;

    // In Lv.1 & Lv.2: if a modal/do auxiliary is placed (e.g. can / will / don't), keep verb in base form!
    const effectiveForm: VerbFormChoice =
      difficulty < 3
        ? hasModalOrDoAux
          ? 'base'
          : detectedTense === 'past'
          ? 'past'
          : detectedTense === 'future'
          ? 'future'
          : isSingularSubject
          ? 'present_s'
          : 'base'
        : verbForm;

    if (effectiveForm === 'past') {
      const pastText = conjugatePastTense(draft.verb);
      verbDisplayText = pastText;
      verbBadge = '過去式';
      pushToken({
        id: 'tok-verb',
        text: pastText,
        pos: 'verb',
        slotKey: 'verb',
        magicChanged: true,
        magicReason: `過去式動詞：${draft.verb.text} → ${pastText}`,
      });
      if (difficulty === 2 && draft.time?.tense === 'past') {
        magicNotes.push(`⏪ 過去式變身：${draft.verb.text} → ${pastText}（配合 ${draft.time.text}）`);
      }
    } else if (effectiveForm === 'future') {
      const futText = conjugateFutureTense(draft.verb);
      verbDisplayText = futText;
      verbBadge = '未來式';
      pushToken({
        id: 'tok-verb',
        text: futText,
        pos: 'verb',
        slotKey: 'verb',
        magicChanged: true,
        magicReason: `未來式動詞：${draft.verb.text} → ${futText}`,
      });
      if (difficulty === 2 && draft.time?.tense === 'future') {
        magicNotes.push(`⏩ 未來式變身：${draft.verb.text} → ${futText}（配合 ${draft.time.text}）`);
      }
    } else if (effectiveForm === 'present_s') {
      const { conjugated, changed, suffix } = conjugateThirdPerson(draft.verb);
      verbDisplayText = conjugated;
      verbBadge = changed ? suffix : undefined;
      pushToken({
        id: 'tok-verb',
        text: conjugated,
        pos: 'verb',
        slotKey: 'verb',
        magicChanged: changed,
        magicReason: `單數主詞現在式：${draft.verb.text} → ${conjugated}`,
      });
      if (difficulty === 2 && changed) {
        magicNotes.push(`✨ 現在式三單：${draft.verb.text} → ${conjugated} (${suffix})`);
      }
    } else {
      verbDisplayText = draft.verb.text;
      pushToken({
        id: 'tok-verb',
        text: draft.verb.text,
        pos: 'verb',
        slotKey: 'verb',
      });
      if (difficulty === 2 && hasModalOrDoAux) {
        magicNotes.push(`✨ 助動詞魔法：${draft.auxiliary?.text} 後面的動詞保持原形 ${draft.verb.text}`);
      }
    }

    // Auto-insert verb's default preposition (e.g., jump -> on, sing -> to, dance -> with) when followed by noun
    if (draft.verb.defaultPrep && draft.noun) {
      if (difficulty < 3) {
        pushToken({
          id: 'tok-verb-prep',
          text: draft.verb.defaultPrep,
          pos: 'preposition',
          magicChanged: true,
          magicReason: `動詞 "${draft.verb.text}" 接對象時會自動搭配 "${draft.verb.defaultPrep}"！`,
        });
        if (difficulty === 2) {
          magicNotes.push(`✨ 動詞搭配：${draft.verb.text} + ${draft.verb.defaultPrep}`);
        }
      } else {
        coachTips.push({
          id: 'tip-verb-prep',
          message: `小提醒：動詞 "${draft.verb.text}" 後面接對象時，英文習慣會搭配介係詞 "${draft.verb.defaultPrep}"（${draft.verb.text} ${draft.verb.defaultPrep} ...）喔！`,
        });
      }
    }

    // Lv.3 Tense, Auxiliary & Agreement Coach Checks
    if (difficulty === 3) {
      if (hasModalOrDoAux && verbForm !== 'base') {
        coachTips.push({
          id: 'tip-aux-base',
          message: `助動詞「${draft.auxiliary?.text}」後面的動詞要恢復「原形 (${draft.verb.text})」喔！`,
          fixLabel: `改成原形 (${draft.verb.text})`,
          fixAction: { type: 'setVerbForm', value: 'base' },
        });
      } else if (!hasModalOrDoAux && detectedTense === 'past' && verbForm !== 'past') {
        const expected = conjugatePastTense(draft.verb);
        coachTips.push({
          id: 'tip-tense-past',
          message: `時間「${draft.time?.text}」是過去的時間，動詞應該改成過去式「${expected}」喔！`,
          fixLabel: `改成過去式 (${expected})`,
          fixAction: { type: 'setVerbForm', value: 'past' },
        });
      } else if (!hasModalOrDoAux && detectedTense === 'future' && verbForm !== 'future') {
        const expected = conjugateFutureTense(draft.verb);
        coachTips.push({
          id: 'tip-tense-future',
          message: `時間「${draft.time?.text}」是未來的時間，動詞應該加上 will 變成「${expected}」喔！`,
          fixLabel: `改成未來式 (${expected})`,
          fixAction: { type: 'setVerbForm', value: 'future' },
        });
      } else if (!hasModalOrDoAux && detectedTense === 'present' && isSingularSubject && verbForm === 'base') {
        const expected = conjugateThirdPerson(draft.verb).conjugated;
        coachTips.push({
          id: 'tip-tense-present-s',
          message: `單數主詞「${draft.subject?.text}」在現在式裡，動詞要加上 s 變成「${expected}」喔！`,
          fixLabel: `改成現在式 (${expected})`,
          fixAction: { type: 'setVerbForm', value: 'present_s' },
        });
      }
    }
  }

  // ==================== 3. OBJECT / NOUN PHRASE ====================
  if (draft.noun) {
    const needsArticle = !draft.noun.properNoun && !draft.noun.plural && !draft.noun.uncountable;
    if (needsArticle) {
      const nextWordText = draft.nounAdj ? draft.nounAdj.text : draft.noun.text;
      const art = chooseArticle(nextWordText);
      const isAn = art === 'an';
      pushToken({
        id: 'tok-noun-art',
        text: art,
        pos: 'article',
        magicChanged: isAn,
        magicReason: isAn ? `因為 "${nextWordText}" 是母音開頭，a 變成 an！` : undefined,
      });
      if (isAn && difficulty === 2) {
        magicNotes.push(`✨ 母音魔法：a → an ${nextWordText}`);
      }
    }

    if (draft.nounAdj) {
      pushToken({
        id: 'tok-noun-adj',
        text: draft.nounAdj.text,
        pos: 'adjective',
        slotKey: 'nounAdj',
      });
    }

    pushToken({
      id: 'tok-noun',
      text: draft.noun.text,
      pos: 'noun',
      slotKey: 'noun',
    });
  }

  // ==================== 4. CONJUNCTION (Lv.3 only) ====================
  if (draft.conjunction && difficulty === 3) {
    pushToken({
      id: 'tok-conj',
      text: draft.conjunction.text,
      pos: 'conjunction',
      slotKey: 'conjunction',
    });
  }

  // ==================== 5. ADVERB (Lv.3 only) ====================
  if (draft.adverb && difficulty === 3) {
    pushToken({
      id: 'tok-adverb',
      text: draft.adverb.text,
      pos: 'adverb',
      slotKey: 'adverb',
    });
  }

  // ==================== 5. PREPOSITION + PLACE ====================
  if (draft.preposition && difficulty === 3) {
    pushToken({
      id: 'tok-prep',
      text: draft.preposition.text,
      pos: 'preposition',
      slotKey: 'preposition',
    });
  }

  if (draft.place && difficulty >= 2) {
    if (difficulty === 2) {
      // Lv.2 auto-inserts the place's natural preposition + article (e.g. in the park, on the moon)
      if (draft.place.defaultPrep) {
        pushToken({
          id: 'tok-place-prep',
          text: draft.place.defaultPrep,
          pos: 'preposition',
          magicChanged: true,
        });
      }
      if (draft.place.defaultArticle) {
        pushToken({
          id: 'tok-place-art',
          text: draft.place.defaultArticle,
          pos: 'article',
        });
      }
      if (draft.place.defaultPrep) {
        magicNotes.push(
          `📍 地點自動搭配：${draft.place.defaultPrep}${
            draft.place.defaultArticle ? ` ${draft.place.defaultArticle}` : ''
          } ${draft.place.text}`
        );
      }
    } else if (difficulty === 3) {
      // Lv.3: check if user placed a preposition before place
      if (!draft.preposition && draft.place.defaultPrep) {
        coachTips.push({
          id: 'tip-place-prep-missing',
          message: `地點「${draft.place.text}」前面缺少介係詞喔！通常會搭配「${draft.place.defaultPrep}」（例如：${draft.place.defaultPrep} ${
            draft.place.defaultArticle ? `${draft.place.defaultArticle} ` : ''
          }${draft.place.text}），請試著放一個介係詞積木！`,
        });
      } else if (
        draft.preposition &&
        draft.place.defaultPrep &&
        draft.place.defaultArticle
      ) {
        pushToken({
          id: 'tok-place-art',
          text: draft.place.defaultArticle,
          pos: 'article',
        });
      }
    }

    pushToken({
      id: 'tok-place',
      text: draft.place.text,
      pos: 'place',
      slotKey: 'place',
    });
  }

  // ==================== 6. TIME ====================
  if (draft.time && difficulty >= 2) {
    if (draft.time.defaultPrep) {
      pushToken({
        id: 'tok-time-prep',
        text: draft.time.defaultPrep,
        pos: 'preposition',
        magicChanged: difficulty === 2,
      });
    }
    if (draft.time.defaultArticle) {
      pushToken({
        id: 'tok-time-art',
        text: draft.time.defaultArticle,
        pos: 'article',
      });
    }
    pushToken({
      id: 'tok-time',
      text: draft.time.text,
      pos: 'time',
      slotKey: 'time',
    });
  }

  const fullText = tokens.length > 0 ? `${tokens.map((t) => t.text).join(' ')}.` : '';

  return {
    fullText,
    tokens,
    magicNotes,
    coachTips,
    detectedTense,
    verbDisplayText,
    verbBadge,
    isComplete: hasCore,
  };
}
