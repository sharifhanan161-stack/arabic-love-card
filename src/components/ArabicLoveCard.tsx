import { useState, type RefObject } from 'react';
import { CelebrationEffects } from './CelebrationEffects';
import { CARD_IMAGE_PATH } from '../utils/exportCard';

interface ArabicLoveCardProps {
  word: string;
  studentName: string;
  grade: string;
  onWordChange: (value: string) => void;
  onQuickWordSelect: (word: string) => void;
  onSubmitWord: () => void;
  showCelebration: boolean;
  hasWordWarning: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
}

const HELPER_HOTSPOTS = [
  {
    word: 'جميلة',
    left: '65.8%',
    width: '26.5%',
  },
  {
    word: 'رائعة',
    left: '37.2%',
    width: '25.6%',
  },
  {
    word: 'مبدعة',
    left: '7.7%',
    width: '26.2%',
  },
];

export function ArabicLoveCard({
  word,
  studentName,
  grade,
  onWordChange,
  onQuickWordSelect,
  onSubmitWord,
  showCelebration,
  hasWordWarning,
  inputRef,
}: ArabicLoveCardProps) {
  const [imageError, setImageError] = useState(false);

  const getDynamicWordFontClass = (text: string) => {
    const len = text.trim().length;
    if (len > 20) return 'text-[4.8cqw]';
    if (len > 14) return 'text-[5.8cqw]';
    if (len > 9) return 'text-[6.8cqw]';
    return 'text-[7.6cqw]';
  };

  const getDynamicNameFontClass = (name: string) => {
    const len = name.trim().length;
    if (len > 22) return 'text-[2.8cqw]';
    if (len > 15) return 'text-[3.3cqw]';
    return 'text-[3.8cqw]';
  };

  const trimmedName = studentName.trim();
  const trimmedGrade = grade.trim();

  return (
    <div
      className="relative w-full max-w-[440px] mx-auto rounded-2xl shadow-[0_18px_45px_-18px_rgba(2,63,38,0.28)] overflow-hidden bg-white"
      style={{ containerType: 'inline-size' }}
    >
      <div className="relative w-full aspect-[339/485] select-none">
        {!imageError ? (
          <img
            src={CARD_IMAGE_PATH}
            alt="بطاقة حب للغتي العربية - اليوم العالمي للغة العربية"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="block w-full h-full object-fill pointer-events-none"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#fbf8f0] border-4 border-[#6ba368]">
            <p className="text-xl font-bold text-[#023f26] mb-2">
              بطاقة حب للغتي العربية
            </p>
            <p className="text-sm text-[#2f6b3f]">لغتي العربية، أنتِ</p>
          </div>
        )}

        {/* Interactive transparent tap targets over the pre-printed helper words */}
        {HELPER_HOTSPOTS.map((spot) => (
          <button
            key={spot.word}
            type="button"
            onClick={() => onQuickWordSelect(spot.word)}
            aria-label={`اختيار كلمة ${spot.word}`}
            title={`اضغطي لاختيار كلمة: ${spot.word}`}
            style={{
              top: '25.1%',
              height: '8.1%',
              left: spot.left,
              width: spot.width,
            }}
            className="absolute z-10 rounded-xl bg-transparent cursor-pointer transition-transform duration-150 hover:scale-[1.03] hover:ring-2 hover:ring-[#2f6b3f]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26]"
          />
        ))}

        {/* Transparent Arabic writing field placed directly over the white space */}
        <div
          style={{
            top: '63.9%',
            height: '9.6%',
            left: '16.2%',
            width: '67.6%',
          }}
          className={`absolute z-10 flex items-center justify-center rounded-[14px] transition-shadow duration-200 ${
            hasWordWarning
              ? 'ring-2 ring-[#d97706] bg-[#fef3c7]/25'
              : 'focus-within:ring-2 focus-within:ring-[#2f6b3f]/35'
          }`}
        >
          <input
            ref={inputRef}
            type="text"
            dir="rtl"
            lang="ar"
            maxLength={32}
            value={word}
            onChange={(e) => onWordChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                onSubmitWord();
              }
            }}
            placeholder="اكتبي كلمتكِ الجميلة هنا"
            aria-label="اكتبي كلمة جميلة للغة العربية"
            className={`w-full h-full bg-transparent border-0 text-center font-ui font-bold text-[#023f26] placeholder:text-[#2f6b3f]/45 placeholder:text-[4.3cqw] placeholder:font-semibold pb-[1.5%] px-2 focus:outline-none ${getDynamicWordFontClass(
              word
            )}`}
          />
        </div>

        {/* Student Name & Grade inside the clear cream zone between the white box and the greeting */}
        {(trimmedName.length > 0 || trimmedGrade.length > 0) && (
          <div
            aria-live="polite"
            style={{
              top: '74.1%',
              height: '6.1%',
              left: '39.5%',
              width: '45%',
            }}
            className="pointer-events-none absolute z-10 flex flex-col items-center justify-center text-center px-1 overflow-hidden"
          >
            {trimmedName.length > 0 && (
              <p
                className={`w-full truncate font-calligraphy font-bold text-[#023f26] leading-[1.15] ${getDynamicNameFontClass(
                  trimmedName
                )}`}
              >
                {trimmedName}
              </p>
            )}
            {trimmedGrade.length > 0 && (
              <p className="w-full truncate font-ui font-semibold text-[#2f6b3f] text-[2.45cqw] leading-[1.15]">
                {trimmedGrade}
              </p>
            )}
          </div>
        )}

        {/* Calm golden sparkles and drifting botanical leaves on celebration */}
        <CelebrationEffects active={showCelebration} />
      </div>
    </div>
  );
}
