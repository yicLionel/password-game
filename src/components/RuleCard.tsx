import React, { useState } from 'react';
import { Flame, StickyNote, Eraser, Check, X } from 'lucide-react';
import { GameContext, RuleInstance } from '../game/types';
import { SponsorCard } from './SponsorCard';
import { CaptchaCanvas } from './CaptchaCanvas';

interface RuleCardProps {
  rule: RuleInstance;
  index: number; // 1-based rule number
  password: string;
  ctx: GameContext;
  passed: boolean;
  detail?: string;
  onInsertText: (text: string) => void;
  onRefreshCaptcha: () => void;
  onExtinguishFire: () => void;
  onCleanInk: () => void;
  onHintOpen: () => void;
}

export const RuleCard: React.FC<RuleCardProps> = ({
  rule,
  index,
  password,
  ctx,
  passed,
  detail,
  onInsertText,
  onRefreshCaptcha,
  onExtinguishFire,
  onCleanInk,
  onHintOpen,
}) => {
  const [hintOpen, setHintOpen] = useState(false);

  const toggleHint = () => {
    if (!hintOpen) {
      onHintOpen();
    }
    setHintOpen((v) => !v);
  };

  return (
    <article
      className={`rule-card ${passed ? 'rule-passed' : 'rule-failed'}`}
      data-rule-id={rule.id}
    >
      <div className="tape-strip" aria-hidden="true" />

      <div className="rule-header">
        <div className="rule-title-group">
          <span className={`rule-stamp ${passed ? 'stamp-pass' : 'stamp-fail'}`}>
            {passed ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
            <span>守则 #{String(index).padStart(2, '0')}</span>
          </span>
          <h3 className="rule-title">{rule.title}</h3>
        </div>

        <button
          type="button"
          className={`sticky-toggle-btn ${hintOpen ? 'active' : ''}`}
          onClick={toggleHint}
          title="翻看前任玩家留下的便利贴"
        >
          <StickyNote size={14} />
          <span>{hintOpen ? '收起便利贴' : '前任便利贴'}</span>
        </button>
      </div>

      <p className="rule-desc">{rule.description}</p>

      {detail && (
        <div className={`rule-detail ${passed ? 'detail-pass' : 'detail-fail'}`}>
          {detail}
        </div>
      )}

      {/* Interactive Widgets */}
      {rule.widgetType === 'sponsors' && rule.sponsors && (
        <SponsorCard sponsors={rule.sponsors} password={password} />
      )}

      {rule.widgetType === 'captcha' && (
        <CaptchaCanvas code={ctx.captcha} onRefresh={onRefreshCaptcha} />
      )}

      {rule.widgetType === 'color_swatch' && rule.colorChallenge && (
        <div className="color-swatch-card">
          <div
            className="color-blob"
            style={{ backgroundColor: rule.colorChallenge.hex }}
            aria-label="颜料色卡"
          />
          <div className="color-meta">
            <span className="color-caption">前任测试员涂抹的神秘颜料</span>
            <span className="color-sub">写出它的中文或英文颜色名即可</span>
          </div>
        </div>
      )}

      {rule.widgetType === 'morse' && rule.morseChallenge && (
        <div className="morse-card">
          <div className="morse-code">{rule.morseChallenge.code}</div>
          <div className="morse-legend">
            速查：<code>.</code>短 <code>-</code>长｜示例：<code>.-</code>=a　<code>-.-.</code>=c　<code>....</code>=h　<code>..</code>=i　<code>-.-</code>=k　<code>---</code>=o　<code>...</code>=s　<code>-</code>=t　<code>.</code>=e
          </div>
        </div>
      )}

      {rule.widgetType === 'lucky_draw' && rule.luckyOptions && (
        <div className="lucky-grid">
          {rule.luckyOptions.map((fortune) => {
            const active = password.includes(fortune);
            return (
              <button
                key={fortune}
                type="button"
                className={`lucky-stick ${active ? 'lucky-active' : ''}`}
                onClick={() => onInsertText(fortune)}
              >
                <span className="lucky-tag">上上签</span>
                <strong>{fortune}</strong>
              </button>
            );
          })}
        </div>
      )}

      {(rule.widgetType === 'stamps' ||
        rule.widgetType === 'pet_adopt' ||
        rule.widgetType === 'pet_feed') &&
        rule.stampChoices && (
          <div className="stamp-bar">
            <span className="stamp-bar-label">
              {rule.widgetType === 'pet_adopt'
                ? '点击把小家伙放进密码：'
                : rule.widgetType === 'pet_feed'
                  ? '点击投喂进密码：'
                  : '点击橡皮图章一键插入：'}
            </span>
            <div className="stamp-buttons">
              {rule.stampChoices.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  className="stamp-insert-btn"
                  onClick={() => onInsertText(ch)}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        )}

      {rule.widgetType === 'fire_crisis' && !passed && (
        <div className="crisis-action-row">
          <button
            type="button"
            className="crisis-btn crisis-fire-btn"
            onClick={onExtinguishFire}
          >
            <Flame size={16} />
            <span>🧯 一键灭火（清除所有 🔥）</span>
          </button>
        </div>
      )}

      {rule.widgetType === 'ink_crisis' && !passed && (
        <div className="crisis-action-row">
          <button
            type="button"
            className="crisis-btn crisis-ink-btn"
            onClick={onCleanInk}
          >
            <Eraser size={16} />
            <span>🧻 吸墨纸一键擦除（清除 ⬛）</span>
          </button>
        </div>
      )}

      {rule.marginNote && (
        <div className="margin-scribble">✎ 前任批注：{rule.marginNote}</div>
      )}

      {hintOpen && (
        <div className="sticky-note-drawer">
          <div className="sticky-note-title">📌 前任测试员的求生便签</div>
          <p>{rule.stickyHint}</p>
        </div>
      )}
    </article>
  );
};
