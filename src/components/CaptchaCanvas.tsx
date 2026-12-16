import React, { useMemo } from 'react';
import { RefreshCw } from 'lucide-react';

interface CaptchaCanvasProps {
  code: string;
  onRefresh: () => void;
}

export const CaptchaCanvas: React.FC<CaptchaCanvasProps> = ({ code, onRefresh }) => {
  const glyphStyles = useMemo(() => {
    return code.split('').map((ch, idx) => {
      const seed = ch.charCodeAt(0) * 17 + idx * 31;
      const rotate = ((seed % 34) - 17);
      const yOffset = ((seed % 14) - 7);
      const fontSize = 28 + (seed % 7);
      const colors = ['#231f20', '#7c2d12', '#1e3a8a', '#3f3f46', '#991b1b'];
      return {
        ch,
        x: 24 + idx * 36,
        y: 44 + yOffset,
        rotate,
        fontSize,
        color: colors[seed % colors.length],
      };
    });
  }, [code]);

  return (
    <div className="captcha-box">
      <svg viewBox="0 0 210 68" className="captcha-svg" role="img" aria-label="手绘验证码">
        <rect x="2" y="2" width="206" height="64" rx="6" fill="#f9f2df" stroke="#231f20" strokeWidth="1.8" strokeDasharray="5 3" />
        {/* Notebook scribble lines */}
        <path d="M8 22 Q55 6, 108 32 T202 18" fill="none" stroke="#c93832" strokeWidth="1.3" opacity="0.45" />
        <path d="M12 52 Q70 34, 130 56 T198 44" fill="none" stroke="#1e40af" strokeWidth="1.2" opacity="0.4" />
        <line x1="15" y1="12" x2="195" y2="58" stroke="#78716c" strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
        {/* Noise dots */}
        {[18, 46, 78, 112, 148, 174, 192].map((cx, i) => (
          <circle key={cx} cx={cx} cy={14 + ((i * 19) % 44)} r="1.4" fill="#57534e" opacity="0.45" />
        ))}
        {/* Characters */}
        {glyphStyles.map((g, i) => (
          <text
            key={`${g.ch}-${i}`}
            x={g.x}
            y={g.y}
            fill={g.color}
            fontSize={g.fontSize}
            fontFamily="'Courier Prime', monospace"
            fontWeight="700"
            transform={`rotate(${g.rotate} ${g.x} ${g.y})`}
          >
            {g.ch}
          </text>
        ))}
      </svg>
      <button type="button" className="notebook-mini-btn" onClick={onRefresh} title="换一张验证码">
        <RefreshCw size={15} />
        <span>换一张</span>
      </button>
    </div>
  );
};
