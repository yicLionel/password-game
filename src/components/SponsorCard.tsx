import React from 'react';
import { SponsorOption } from '../game/types';

interface SponsorCardProps {
  sponsors: SponsorOption[];
  password: string;
}

function HandDrawnLogo({ sponsor }: { sponsor: SponsorOption }) {
  const { id, accent, secondary } = sponsor;

  switch (id) {
    case 'pepsi':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#fffdf7" stroke="#231f20" strokeWidth="2.5" />
          <path d="M10 28 C20 14, 44 14, 54 26 C42 30, 22 36, 10 28 Z" fill={secondary} opacity="0.88" />
          <path d="M10 38 C22 42, 42 36, 54 34 C46 50, 20 52, 10 38 Z" fill={accent} opacity="0.88" />
          <circle cx="32" cy="32" r="24" fill="none" stroke="#231f20" strokeWidth="2.5" strokeDasharray="4 2" />
        </svg>
      );
    case 'starbucks':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="18" fill="#fdf9ef" stroke="#231f20" strokeWidth="1.8" />
          <path d="M22 26 L26 19 L32 24 L38 19 L42 26 Z" fill={secondary} />
          <circle cx="28" cy="33" r="2" fill="#231f20" />
          <circle cx="36" cy="33" r="2" fill="#231f20" />
          <path d="M26 40 Q32 45 38 40" fill="none" stroke="#231f20" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'shell':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <path
            d="M12 44 C8 24, 18 12, 32 12 C46 12, 56 24, 52 44 L44 50 L20 50 Z"
            fill="#facc15"
            stroke={secondary}
            strokeWidth="3"
          />
          <path d="M32 14 L32 48 M22 18 L27 48 M42 18 L37 48 M14 28 L24 47 M50 28 L40 47" stroke={secondary} strokeWidth="2" />
        </svg>
      );
    case 'nintendo':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="8" y="20" width="48" height="26" rx="10" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <path d="M18 33 H28 M23 28 V38" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="43" cy="30" r="3.2" fill="#fff" />
          <circle cx="49" cy="36" r="3.2" fill="#fde047" />
        </svg>
      );
    case 'lego':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="12" y="24" width="40" height="24" rx="3" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <rect x="17" y="17" width="11" height="7" rx="2" fill={secondary} stroke="#231f20" strokeWidth="2.2" />
          <rect x="36" y="17" width="11" height="7" rx="2" fill={secondary} stroke="#231f20" strokeWidth="2.2" />
          <line x1="16" y1="36" x2="48" y2="36" stroke="#231f20" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'ikea':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="8" y="16" width="48" height="32" rx="4" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="21" ry="12" fill={secondary} stroke="#231f20" strokeWidth="2" />
          <path d="M22 36 L32 24 L42 36 M26 36 V30 H38 V36" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'nike':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <path
            d="M12 36 C10 46, 20 50, 54 22 C30 34, 20 35, 22 24 C16 28, 13 32, 12 36 Z"
            fill={accent}
            stroke={secondary}
            strokeWidth="2"
          />
        </svg>
      );
    case 'adidas':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <polygon points="14,48 22,48 18,34 10,38" fill={accent} stroke="#231f20" strokeWidth="2" />
          <polygon points="27,48 35,48 28,24 20,28" fill={accent} stroke="#231f20" strokeWidth="2" />
          <polygon points="40,48 48,48 38,14 30,18" fill={secondary} stroke="#231f20" strokeWidth="2" />
        </svg>
      );
    case 'puma':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <path
            d="M12 44 Q24 28 38 24 Q46 20 52 16 Q49 26 42 30 Q36 36 44 46 M26 35 L18 48"
            fill="none"
            stroke={accent}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="20" r="2.2" fill={secondary} />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <path
            d="M32 22 C24 18, 14 25, 16 38 C18 49, 25 54, 32 51 C39 54, 46 49, 48 39 C43 38, 41 31, 46 27 C43 21, 37 20, 32 22 Z"
            fill={accent}
            stroke="#231f20"
            strokeWidth="2.5"
          />
          <path d="M32 20 Q34 11 40 12 Q38 19 32 20 Z" fill="#15803d" stroke="#231f20" strokeWidth="1.8" />
        </svg>
      );
    case 'sony':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="10" y="18" width="44" height="28" rx="4" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <circle cx="23" cy="32" r="6" fill="#fdf9ef" stroke={secondary} strokeWidth="2.5" />
          <circle cx="41" cy="32" r="6" fill="#fdf9ef" stroke={secondary} strokeWidth="2.5" />
          <line x1="23" y1="38" x2="41" y2="38" stroke="#fdf9ef" strokeWidth="2" />
        </svg>
      );
    case 'nokia':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="20" y="10" width="24" height="44" rx="5" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <rect x="24" y="15" width="16" height="13" rx="2" fill="#bbf7d0" stroke="#231f20" strokeWidth="1.8" />
          <circle cx="26" cy="35" r="2" fill="#fff" />
          <circle cx="32" cy="35" r="2" fill="#fff" />
          <circle cx="38" cy="35" r="2" fill="#fff" />
          <circle cx="26" cy="42" r="2" fill="#fff" />
          <circle cx="32" cy="42" r="2" fill="#fff" />
          <circle cx="38" cy="42" r="2" fill="#fff" />
        </svg>
      );
    case 'netflix':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="6" fill={secondary} stroke="#231f20" strokeWidth="2.5" />
          <path d="M22 46 V18 L42 46 V18" fill="none" stroke={accent} strokeWidth="6" strokeLinejoin="round" />
        </svg>
      );
    case 'spotify':
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <path d="M19 25 Q32 20 45 26" fill="none" stroke="#fdf9ef" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M21 33 Q32 29 43 34" fill="none" stroke="#fdf9ef" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 41 Q32 38 40 42" fill="none" stroke="#fdf9ef" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    default: // steam
      return (
        <svg viewBox="0 0 64 64" className="sponsor-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="23" fill={accent} stroke="#231f20" strokeWidth="2.5" />
          <circle cx="39" cy="24" r="7" fill="none" stroke="#fdf9ef" strokeWidth="3" />
          <circle cx="24" cy="40" r="5" fill="#fdf9ef" />
          <line x1="27" y1="36" x2="35" y2="28" stroke={secondary} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}

export const SponsorCard: React.FC<SponsorCardProps> = ({ sponsors, password }) => {
  const lower = password.toLowerCase();

  return (
    <div className="sponsor-grid">
      {sponsors.map((sp) => {
        const matched = lower.includes(sp.name);
        return (
          <div
            key={sp.id}
            className={`sponsor-item ${matched ? 'sponsor-matched' : ''}`}
          >
            <div className="sponsor-logo-wrap">
              <HandDrawnLogo sponsor={sp} />
            </div>
            <div className="sponsor-label">{sp.displayName}</div>
            <div className="sponsor-tagline">{sp.tagline}</div>
            {matched && <span className="sponsor-badge">已钦点 ✓</span>}
          </div>
        );
      })}
    </div>
  );
};
