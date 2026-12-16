import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Sparkles, BookOpen } from 'lucide-react';
import { generateGameRun } from './game/generator';
import { countGraphemes, generateCaptcha, pickRandom, splitGraphemes } from './game/helpers';
import { sound } from './game/sound';
import { GameContext, GameRun, GameStats } from './game/types';
import { RuleCard } from './components/RuleCard';
import { PetCrisisBar } from './components/PetCrisisBar';
import { VictoryModal } from './components/VictoryModal';

interface ToastNote {
  id: number;
  text: string;
  tone: 'info' | 'warn' | 'good';
}

function createInitialStats(): GameStats {
  return {
    startTime: Date.now(),
    petBites: 0,
    petFed: 0,
    firesExtinguished: 0,
    inkCleaned: 0,
    hintsOpened: 0,
    captchaRefreshes: 0,
  };
}

/** Pick a harmless character index in the password to "bite" or "burn" without deleting the pet itself */
function replaceRandomSafeChar(
  password: string,
  replacement: string,
  protectedChars: string[]
): string {
  const chars = splitGraphemes(password);
  const candidates: number[] = [];
  for (let i = 0; i < chars.length; i++) {
    if (!protectedChars.includes(chars[i]) && chars[i] !== replacement) {
      candidates.push(i);
    }
  }
  if (candidates.length === 0) return password + replacement;
  const idx = candidates[Math.floor(Math.random() * candidates.length)];
  chars[idx] = replacement;
  return chars.join('');
}

export function App() {
  const [run, setRun] = useState<GameRun>(() => generateGameRun());
  const [password, setPassword] = useState('');
  const [unlockedCount, setUnlockedCount] = useState(1);
  const [captcha, setCaptcha] = useState(() => run.initialCaptcha);
  const [muted, setMuted] = useState(false);
  const [petHunger, setPetHunger] = useState(100);
  const [crisisTriggered, setCrisisTriggered] = useState(false);
  const [victory, setVictory] = useState(false);
  const [stats, setStats] = useState<GameStats>(() => createInitialStats());
  const [toasts, setToasts] = useState<ToastNote[]>([]);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const passwordRef = useRef(password);
  passwordRef.current = password;

  const toastIdRef = useRef(1);
  const pushToast = useCallback((text: string, tone: ToastNote['tone'] = 'info') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  // Derive active flags
  const petAdoptIndex = useMemo(
    () => run.rules.findIndex((r) => r.templateId === 'pet_adopt'),
    [run]
  );
  const petFeedIndex = useMemo(
    () => run.rules.findIndex((r) => r.templateId === 'pet_feed'),
    [run]
  );
  const crisisIndex = useMemo(
    () =>
      run.rules.findIndex(
        (r) => r.templateId === 'fire_crisis' || r.templateId === 'ink_crisis'
      ),
    [run]
  );

  const petUnlocked = petAdoptIndex >= 0 && unlockedCount > petAdoptIndex;
  const petFeedUnlocked = petFeedIndex >= 0 && unlockedCount > petFeedIndex;
  const crisisUnlocked = crisisIndex >= 0 && unlockedCount > crisisIndex;

  const hasFire = password.includes('🔥');
  const hasInk = password.includes('⬛');
  const foodCount = password.split(run.pet.foodEmoji).length - 1;

  const ctx: GameContext = useMemo(
    () => ({
      captcha,
      fireActive: hasFire,
      fireExtinguished: crisisTriggered && !hasFire,
      inkActive: hasInk,
      inkCleaned: crisisTriggered && !hasInk,
      petFedCount: stats.petFed,
      petPresent: password.includes(run.pet.emoji),
    }),
    [captcha, hasFire, hasInk, crisisTriggered, stats.petFed, password, run.pet.emoji]
  );

  // Evaluate currently unlocked rules
  const unlockedRules = useMemo(
    () => run.rules.slice(0, unlockedCount),
    [run.rules, unlockedCount]
  );

  const evaluations = useMemo(() => {
    return unlockedRules.map((rule, idx) => ({
      rule,
      index: idx + 1,
      ...rule.validate(password, ctx),
    }));
  }, [unlockedRules, password, ctx]);

  const passedCount = evaluations.filter((e) => e.passed).length;
  const allUnlockedPassed = evaluations.length > 0 && passedCount === evaluations.length;

  // Play a gentle chime when passed count increases
  const prevPassedRef = useRef(0);
  useEffect(() => {
    if (passedCount > prevPassedRef.current && password.length > 0) {
      sound.playRulePass();
    }
    prevPassedRef.current = passedCount;
  }, [passedCount, password.length]);

  // Progressive rule unlocking & victory detection
  useEffect(() => {
    if (victory) return;
    if (!allUnlockedPassed) return;

    if (unlockedCount < run.rules.length) {
      const timer = setTimeout(() => {
        setUnlockedCount((c) => {
          const next = Math.min(run.rules.length, c + 1);
          sound.playRuleUnlock();
          return next;
        });
      }, 280);
      return () => clearTimeout(timer);
    } else if (unlockedCount === run.rules.length) {
      const timer = setTimeout(() => {
        sound.playVictory();
        setStats((s) => ({ ...s, endTime: Date.now() }));
        setVictory(true);
      }, 380);
      return () => clearTimeout(timer);
    }
  }, [allUnlockedPassed, unlockedCount, run.rules.length, victory]);

  // Spawn crisis (🔥 or ⬛) right when the crisis rule unlocks
  useEffect(() => {
    if (!crisisUnlocked || crisisTriggered || victory) return;
    setCrisisTriggered(true);
    const hazard = run.crisisType === 'fire' ? '🔥' : '⬛';
    sound.playCrisisAlert();
    setPassword((prev) => {
      if (prev.includes(hazard)) return prev;
      const chars = splitGraphemes(prev);
      const pos = Math.max(1, Math.floor(chars.length / 2));
      chars.splice(pos, 0, hazard);
      return chars.join('');
    });
    pushToast(
      run.crisisType === 'fire'
        ? '🔥 警报！草稿纸边缘着火了！快删掉 🔥 或点灭火器！'
        : '⬛ 糟了！钢笔漏墨了！快擦掉密码里的 ⬛！',
      'warn'
    );
  }, [crisisUnlocked, crisisTriggered, victory, run.crisisType, pushToast]);

  // Crisis spreading timer (light comedic penalty: chars turn into 💨 or ⬛ every 11s)
  useEffect(() => {
    if (!crisisTriggered || victory) return;
    const hazard = run.crisisType === 'fire' ? '🔥' : '⬛';
    const residue = run.crisisType === 'fire' ? '💨' : '⬛';
    if (!password.includes(hazard)) return;

    const timer = setInterval(() => {
      const cur = passwordRef.current;
      if (!cur.includes(hazard)) return;
      sound.playCrisisAlert();
      setPassword((prev) =>
        replaceRandomSafeChar(prev, residue, [
          run.pet.emoji,
          run.pet.foodEmoji,
          hazard,
        ])
      );
      pushToast(
        run.crisisType === 'fire'
          ? '🔥 滋滋滋！火苗又把一个无辜字符烧成青烟 💨 了！'
          : '⬛ 墨渍又晕开了一格！快用吸墨纸擦干净！',
        'warn'
      );
    }, 11000);

    return () => clearInterval(timer);
  }, [crisisTriggered, victory, run.crisisType, run.pet.emoji, run.pet.foodEmoji, password, pushToast]);

  // Pet hunger & playful light-penalty loop
  useEffect(() => {
    if (!petFeedUnlocked || victory) return;

    const tick = setInterval(() => {
      setPetHunger((prev) => {
        const next = prev - 4; // ~25 seconds from 100 to 0
        if (next === 36) {
          pushToast(pickRandom(run.pet.hungryQuips), 'info');
        }
        if (next <= 0) {
          const cur = passwordRef.current;
          if (cur.includes(run.pet.foodEmoji)) {
            // Eat 1 food from password!
            setPassword((p) => p.replace(run.pet.foodEmoji, ''));
            setStats((s) => ({ ...s, petFed: s.petFed + 1 }));
            sound.playPetSound(false);
            pushToast(pickRandom(run.pet.fedQuips), 'good');
            return 100;
          } else {
            // Hungry! Playful bite instead of Game Over
            setPassword((p) =>
              replaceRandomSafeChar(p, run.pet.damageEmoji, [
                run.pet.emoji,
                '🔥',
                '⬛',
              ])
            );
            setStats((s) => ({ ...s, petBites: s.petBites + 1 }));
            sound.playPetSound(true);
            pushToast(pickRandom(run.pet.biteQuips), 'warn');
            return 55; // Brief cooldown before next bite
          }
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [petFeedUnlocked, victory, run.pet, pushToast]);

  // Insert text at cursor position
  const handleInsertText = useCallback((text: string) => {
    sound.playStamp();
    const el = inputRef.current;
    if (!el) {
      setPassword((p) => p + text);
      return;
    }
    const start = el.selectionStart ?? passwordRef.current.length;
    const end = el.selectionEnd ?? passwordRef.current.length;
    setPassword((prev) => prev.slice(0, start) + text + prev.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + text.length;
      el.setSelectionRange(pos, pos);
    });
  }, []);

  const handleExtinguishFire = useCallback(() => {
    sound.playClean();
    setPassword((p) => p.replaceAll('🔥', ''));
    setStats((s) => ({ ...s, firesExtinguished: s.firesExtinguished + 1 }));
    pushToast('🧯 呲——火苗全部扑灭！留下的 💨 可以顺手删掉哦。', 'good');
  }, [pushToast]);

  const handleCleanInk = useCallback(() => {
    sound.playClean();
    setPassword((p) => p.replaceAll('⬛', ''));
    setStats((s) => ({ ...s, inkCleaned: s.inkCleaned + 1 }));
    pushToast('🧻 吸墨纸显灵！黑墨渍已擦干净！', 'good');
  }, [pushToast]);

  const handleRefreshCaptcha = useCallback(() => {
    sound.playStamp();
    // Respect forbidden letter if present
    const forbiddenRule = run.rules.find((r) => r.templateId === 'forbidden_letter');
    const match = forbiddenRule?.title.match(/「([a-z])」/);
    const excluded = match ? [match[1]] : [];
    setCaptcha(generateCaptcha(excluded));
    setStats((s) => ({ ...s, captchaRefreshes: s.captchaRefreshes + 1 }));
  }, [run.rules]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    sound.muted = next;
  };

  const handleRestart = () => {
    sound.playRuleUnlock();
    const nextRun = generateGameRun();
    setRun(nextRun);
    setPassword('');
    setUnlockedCount(1);
    setCaptcha(nextRun.initialCaptcha);
    setPetHunger(100);
    setCrisisTriggered(false);
    setVictory(false);
    setStats(createInitialStats());
    setToasts([]);
    prevPassedRef.current = 0;
    pushToast(`📖 已撕掉旧页，抽取全新随机卷宗 #${nextRun.caseNumber}！`, 'info');
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  // Sort unlocked rules: failing rules at top (newest first), passing rules below (newest first)
  const sortedEvaluations = useMemo(() => {
    const failing = evaluations.filter((e) => !e.passed).reverse();
    const passing = evaluations.filter((e) => e.passed).reverse();
    return [...failing, ...passing];
  }, [evaluations]);

  const charCount = countGraphemes(password);

  return (
    <div className="desk-bg">
      <div className="notebook-sheet">
        {/* Spiral holes decorative gutter */}
        <div className="spiral-gutter" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="binder-hole" />
          ))}
        </div>

        <div className="notebook-content">
          {/* Header */}
          <header className="notebook-header">
            <div className="header-top-row">
              <div className="case-badge">
                <BookOpen size={14} />
                <span>随机卷宗 #{run.caseNumber}</span>
              </div>
              <div className="header-controls">
                <button
                  type="button"
                  className="notebook-mini-btn"
                  onClick={handleToggleMute}
                  title={muted ? '开启音效' : '静音'}
                >
                  {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  <span>{muted ? '已静音' : '音效开'}</span>
                </button>
                <button
                  type="button"
                  className="notebook-mini-btn danger-btn"
                  onClick={handleRestart}
                  title="撕掉当前页，重新随机抽取一套新题库"
                >
                  <RotateCcw size={15} />
                  <span>撕掉重抽题库</span>
                </button>
              </div>
            </div>

            <h1 className="main-title">
              世界上最难破解的密码
              <span className="title-red-note">（怪谈笔记本版）</span>
            </h1>
            <p className="subtitle">
              前任测试员留言：“这本子每回翻开题目都不一样…记住，别惹怒里面的小动物，也别把纸烧着了。”
            </p>
          </header>

          {/* Sticky Password Desk */}
          <section className="password-desk" aria-label="密码输入区">
            <div className="desk-label-row">
              <label htmlFor="password-box" className="desk-label">
                <Sparkles size={15} />
                <span>请在此设定你的终极密码</span>
              </label>
              <div className="desk-counters">
                <span className="counter-chip">字符数：{charCount}</span>
                <span className="counter-chip progress-chip">
                  守则进度：{passedCount} / {unlockedCount}（本卷共 {run.rules.length} 条）
                </span>
              </div>
            </div>

            <textarea
              ref={inputRef}
              id="password-box"
              className="password-textarea"
              rows={2}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="在这里开始输入你的密码，第一条守则正在盯着你…"
              spellCheck={false}
              autoComplete="off"
            />

            <PetCrisisBar
              pet={run.pet}
              petUnlocked={petUnlocked}
              petFeedUnlocked={petFeedUnlocked}
              petHunger={petHunger}
              foodCount={foodCount}
              hasFire={hasFire}
              hasInk={hasInk}
              onFeedPet={() => handleInsertText(run.pet.foodEmoji)}
              onExtinguishFire={handleExtinguishFire}
              onCleanInk={handleCleanInk}
            />
          </section>

          {/* Floating Sticky Toast Notifications */}
          {toasts.length > 0 && (
            <div className="toast-stack" aria-live="polite">
              {toasts.map((t) => (
                <div key={t.id} className={`toast-note toast-${t.tone}`}>
                  {t.text}
                </div>
              ))}
            </div>
          )}

          {/* Rules List */}
          <main className="rules-list" aria-label="怪谈守则列表">
            {sortedEvaluations.map(({ rule, index, passed, detail }) => (
              <RuleCard
                key={rule.id}
                rule={rule}
                index={index}
                password={password}
                ctx={ctx}
                passed={passed}
                detail={detail}
                onInsertText={handleInsertText}
                onRefreshCaptcha={handleRefreshCaptcha}
                onExtinguishFire={handleExtinguishFire}
                onCleanInk={handleCleanInk}
                onHintOpen={() => {
                  sound.playStamp();
                  setStats((s) => ({ ...s, hintsOpened: s.hintsOpened + 1 }));
                }}
              />
            ))}
          </main>

          <footer className="notebook-footer">
            <span>📖 每次点击「撕掉重抽题库」都会从 30+ 怪谈规则与 15 家恶搞赞助商中重新洗牌</span>
          </footer>
        </div>
      </div>

      {victory && (
        <VictoryModal
          run={run}
          password={password}
          stats={stats}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
