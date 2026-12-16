import React, { useState } from 'react';
import { Award, Copy, Check, RotateCcw, Sparkles } from 'lucide-react';
import { countGraphemes } from '../game/helpers';
import { GameRun, GameStats } from '../game/types';

interface VictoryModalProps {
  run: GameRun;
  password: string;
  stats: GameStats;
  onRestart: () => void;
}

function formatDuration(ms: number): string {
  const sec = Math.max(1, Math.floor(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m} 分 ${s} 秒` : `${s} 秒`;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  run,
  password,
  stats,
  onRestart,
}) => {
  const [stage, setStage] = useState<'retype' | 'certificate'>('retype');
  const [retypeInput, setRetypeInput] = useState('');
  const [prankMsg, setPrankMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const elapsed = (stats.endTime ?? Date.now()) - stats.startTime;
  const charLen = countGraphemes(password);

  const handleVerifyRetype = (e: React.FormEvent) => {
    e.preventDefault();
    if (retypeInput === password) {
      setPrankMsg('好家伙，你居然真的核对成功了！（哪怕是复制粘贴的也算你赢）');
      setTimeout(() => setStage('certificate'), 750);
    } else {
      setPrankMsg('哈哈哈哈果然记不住吧！别折磨自己了，点下面那个“我认输直接盖章”吧~');
    }
  };

  const handleCopyReport = async () => {
    const summary = [
      `📜《世界上最难破解密码认证证书》卷宗 #${run.caseNumber}`,
      `✅ 通过全部 ${run.rules.length} 条怪谈守则`,
      `⏱️ 耗时：${formatDuration(elapsed)}`,
      `📏 密码长度：${charLen} 个字符`,
      `${run.pet.emoji} 喂食${run.pet.name} ${stats.petFed} 次｜被捣乱 ${stats.petBites} 次`,
      `🧯 化解危机：${stats.firesExtinguished + stats.inkCleaned} 次｜偷看便利贴：${stats.hintsOpened} 次`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard denial
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      {stage === 'retype' ? (
        <div className="victory-card retype-card">
          <div className="tape-strip" aria-hidden="true" />
          <div className="retype-badge">⚠️ 最终安全复核</div>
          <h2>全部 {run.rules.length} 条守则已通过！</h2>
          <p className="retype-lead">
            按照《极其正规的安全流程》，为防止手滑，请<strong>凭记忆再输入一遍</strong>你刚刚设定的密码：
          </p>

          <form onSubmit={handleVerifyRetype} className="retype-form">
            <input
              type="text"
              className="retype-input"
              placeholder="试着再敲一遍？（或者承认记不住）"
              value={retypeInput}
              onChange={(e) => setRetypeInput(e.target.value)}
            />
            {prankMsg && <div className="prank-msg">✎ {prankMsg}</div>}

            <div className="retype-actions">
              <button type="submit" className="btn-secondary">
                <Sparkles size={16} />
                <span>我真的记得，提交核对</span>
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStage('certificate')}
              >
                <Award size={16} />
                <span>鬼才记得住！直接盖章领证</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="victory-card cert-card">
          <div className="cert-border">
            <div className="cert-stamp">绝对安全 · 准予封印</div>
            <div className="cert-kicker">怪谈密码鉴定委员会 · 卷宗 #{run.caseNumber}</div>
            <h2 className="cert-title">世界上最难破解密码认证证书</h2>
            <p className="cert-subtitle">
              兹证明本测试员历经重重脑洞折磨，成功驯服了全部 <strong>{run.rules.length}</strong> 条离谱守则，打造出连黑客看了都想转行的终极密码：
            </p>

            <div className="cert-password-box" title="你的终极密码">
              {password}
            </div>

            <div className="cert-stats-grid">
              <div className="cert-stat">
                <span>通关耗时</span>
                <strong>{formatDuration(elapsed)}</strong>
              </div>
              <div className="cert-stat">
                <span>密码长度</span>
                <strong>{charLen} 字符</strong>
              </div>
              <div className="cert-stat">
                <span>{run.pet.emoji} 投喂 / 挨咬</span>
                <strong>
                  {stats.petFed} 次 / {stats.petBites} 次
                </strong>
              </div>
              <div className="cert-stat">
                <span>偷看前任便利贴</span>
                <strong>{stats.hintsOpened} 次</strong>
              </div>
            </div>

            <div className="cert-actions">
              <button type="button" className="btn-secondary" onClick={handleCopyReport}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? '已复制战绩！' : '复制认证战绩'}</span>
              </button>
              <button type="button" className="btn-primary" onClick={onRestart}>
                <RotateCcw size={16} />
                <span>撕掉这页 · 换套新题库再来</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
