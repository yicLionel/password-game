import React from 'react';
import { Flame, Eraser } from 'lucide-react';
import { PetProfile } from '../game/types';

interface PetCrisisBarProps {
  pet: PetProfile;
  petUnlocked: boolean;
  petFeedUnlocked: boolean;
  petHunger: number; // 0 (starving) to 100 (full)
  foodCount: number;
  hasFire: boolean;
  hasInk: boolean;
  onFeedPet: () => void;
  onExtinguishFire: () => void;
  onCleanInk: () => void;
}

export const PetCrisisBar: React.FC<PetCrisisBarProps> = ({
  pet,
  petUnlocked,
  petFeedUnlocked,
  petHunger,
  foodCount,
  hasFire,
  hasInk,
  onFeedPet,
  onExtinguishFire,
  onCleanInk,
}) => {
  if (!petUnlocked && !hasFire && !hasInk) return null;

  const isLow = petHunger <= 35;

  return (
    <div className="status-tray">
      {petUnlocked && (
        <div className={`pet-pill ${isLow && petFeedUnlocked ? 'pet-warning' : ''}`}>
          <span className="pet-avatar">{pet.emoji}</span>
          <div className="pet-info">
            <div className="pet-top-line">
              <strong>{pet.name}</strong>
              {petFeedUnlocked ? (
                <span className="pet-food-count">
                  库存 {pet.foodEmoji} ×{foodCount}
                </span>
              ) : (
                <span className="pet-food-count">正在打盹…</span>
              )}
            </div>
            {petFeedUnlocked && (
              <div className="hunger-track" title={`饱食度 ${Math.round(petHunger)}%`}>
                <div
                  className={`hunger-fill ${isLow ? 'low' : ''}`}
                  style={{ width: `${Math.max(4, Math.min(100, petHunger))}%` }}
                />
              </div>
            )}
          </div>
          {petFeedUnlocked && (
            <button
              type="button"
              className="quick-feed-btn"
              onClick={onFeedPet}
              title={`往密码里塞一份 ${pet.foodName}`}
            >
              + 塞{pet.foodEmoji}
            </button>
          )}
        </div>
      )}

      {hasFire && (
        <button
          type="button"
          className="crisis-pill crisis-fire-pill"
          onClick={onExtinguishFire}
        >
          <Flame size={15} />
          <span>纸着火了！点此灭火 🧯</span>
        </button>
      )}

      {hasInk && (
        <button
          type="button"
          className="crisis-pill crisis-ink-pill"
          onClick={onCleanInk}
        >
          <Eraser size={15} />
          <span>漏墨了！点此擦除 🧻</span>
        </button>
      )}
    </div>
  );
};
