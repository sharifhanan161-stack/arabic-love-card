import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Download,
  GraduationCap,
  Heart,
  Link2,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  Star,
  UserRound,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ArabicLoveCard } from './components/ArabicLoveCard';
import { exportCardAsPng } from './utils/exportCard';
import { playCelebrationChime } from './utils/sound';

const GRADE_OPTIONS = [
  'الصف الأول الابتدائي',
  'الصف الثاني الابتدائي',
  'الصف الثالث الابتدائي',
  'الصف الرابع الابتدائي',
  'الصف الخامس الابتدائي',
  'الصف السادس الابتدائي',
] as const;

type ValidationIssue = 'none' | 'name' | 'grade' | 'word';

export default function App() {
  const [studentName, setStudentName] = useState('');
  const [grade, setGrade] = useState('');
  const [word, setWord] = useState('');

  const [submittedData, setSubmittedData] = useState<{
    name: string;
    grade: string;
    word: string;
  } | null>(null);

  const [validationIssue, setValidationIssue] = useState<ValidationIssue>('none');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<'idle' | 'saved' | 'error'>('idle');
  const [copiedLink, setCopiedLink] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const gradeSelectRef = useRef<HTMLSelectElement | null>(null);
  const wordInputRef = useRef<HTMLInputElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const validateFields = (): ValidationIssue => {
    if (!studentName.trim()) {
      nameInputRef.current?.focus();
      return 'name';
    }
    if (!grade.trim()) {
      gradeSelectRef.current?.focus();
      return 'grade';
    }
    if (!word.trim()) {
      wordInputRef.current?.focus();
      return 'word';
    }
    return 'none';
  };

  const getValidationText = (issue: ValidationIssue) => {
    if (issue === 'name') return 'من فضلكِ اكتبي اسمكِ في حقل «اسم جميلتي» أولًا';
    if (issue === 'grade') return 'من فضلكِ اختاري الصف الدراسي أولًا';
    if (issue === 'word') return 'اكتبي كلمة جميلة داخل البطاقة أولًا';
    return '';
  };

  const handleNameChange = (value: string) => {
    setStudentName(value);
    if (validationIssue === 'name' && value.trim().length > 0) {
      setValidationIssue('none');
    }
    if (saveMessage !== 'idle') setSaveMessage('idle');
  };

  const handleGradeChange = (value: string) => {
    setGrade(value);
    if (validationIssue === 'grade' && value.trim().length > 0) {
      setValidationIssue('none');
    }
    if (saveMessage !== 'idle') setSaveMessage('idle');
  };

  const handleWordChange = (value: string) => {
    setWord(value);
    if (validationIssue === 'word' && value.trim().length > 0) {
      setValidationIssue('none');
    }
    if (saveMessage !== 'idle') setSaveMessage('idle');
  };

  const handleQuickWordSelect = (selected: string) => {
    setWord(selected);
    if (validationIssue === 'word') {
      setValidationIssue('none');
    }
    if (saveMessage !== 'idle') setSaveMessage('idle');
    wordInputRef.current?.focus();
  };

  const handleSubmitWord = () => {
    const issue = validateFields();
    if (issue !== 'none') {
      setValidationIssue(issue);
      return;
    }

    setValidationIssue('none');
    setSubmittedData({
      name: studentName.trim(),
      grade: grade.trim(),
      word: word.trim(),
    });

    if (soundEnabled) {
      playCelebrationChime();
    }
  };

  const handleResetAll = () => {
    setStudentName('');
    setGrade('');
    setWord('');
    setSubmittedData(null);
    setValidationIssue('none');
    setSaveMessage('idle');
    nameInputRef.current?.focus();
  };

  const handleSaveCard = async () => {
    const issue = validateFields();
    if (issue !== 'none') {
      setValidationIssue(issue);
      return;
    }

    setValidationIssue('none');
    setIsSaving(true);
    setSaveMessage('idle');

    try {
      await exportCardAsPng({
        word: word.trim(),
        studentName: studentName.trim(),
        grade: grade.trim(),
      });
      setSaveMessage('saved');
      window.setTimeout(() => setSaveMessage('idle'), 3500);
    } catch {
      setSaveMessage('error');
    } finally {
      setIsSaving(false);
    }
  };

  const getShareUrl = () => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}`;
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      setCopiedLink(false);
    }
  };

  const personalizedMessage = submittedData
    ? `شكرًا لكِ يا جميلتي ${submittedData.name} من ${submittedData.grade}، أنتِ زهرة من زهور لغتنا العربية، وبكِ تزهر الكلمات جمالًا وإبداعًا`
    : '';

  const whatsappText = encodeURIComponent(
    `شاركتُ في «بطاقة حب للغتي العربية» بمناسبة اليوم العالمي للغة العربية 🌿✨\nجرّبي كتابة اسمكِ وكلمتكِ الجميلة هنا:\n${getShareUrl()}`
  );
  const whatsappHref = `https://wa.me/?text=${whatsappText}`;

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col justify-between py-6 px-4 sm:px-6 lg:py-10 font-ui text-[#023f26]"
    >
      <main className="w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Simple, welcoming page header */}
        <header className="w-full max-w-[460px] text-center mb-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#023f26] tracking-tight text-balance">
            بطاقة حب للغتي العربية
          </h1>
          <p className="mt-1.5 text-sm sm:text-base font-medium text-[#2f6b3f]">
            اكتبي اسمكِ واختاري صفكِ ثم اكتبي كلمة جميلة داخل البطاقة
          </p>
        </header>

        {/* Student details panel */}
        <section
          aria-label="بيانات الطالبة"
          className="w-full max-w-[440px] mb-4 rounded-2xl bg-white/90 border border-[#cde0c9] p-4 shadow-[0_10px_28px_-18px_rgba(2,63,38,0.22)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Student Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="student-name-input"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#023f26]"
              >
                <UserRound className="w-4 h-4 text-[#2f6b3f] shrink-0" aria-hidden="true" />
                <span>اسم جميلتي</span>
              </label>
              <input
                ref={nameInputRef}
                id="student-name-input"
                type="text"
                dir="rtl"
                lang="ar"
                maxLength={32}
                value={studentName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="اكتبي اسمكِ هنا"
                className={`min-h-[44px] w-full rounded-xl px-3.5 py-2 text-sm font-semibold text-[#023f26] bg-[#fbf8f0] border transition-colors placeholder:text-[#2f6b3f]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] ${
                  validationIssue === 'name'
                    ? 'border-[#d97706] ring-2 ring-[#fef3c7]'
                    : 'border-[#cde0c9] focus:border-[#2f6b3f]'
                }`}
              />
            </div>

            {/* Grade Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="student-grade-select"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#023f26]"
              >
                <GraduationCap className="w-4 h-4 text-[#2f6b3f] shrink-0" aria-hidden="true" />
                <span>الصف الدراسي</span>
              </label>
              <div className="relative">
                <select
                  ref={gradeSelectRef}
                  id="student-grade-select"
                  dir="rtl"
                  value={grade}
                  onChange={(e) => handleGradeChange(e.target.value)}
                  className={`min-h-[44px] w-full appearance-none rounded-xl pr-3.5 pl-9 py-2 text-sm font-semibold bg-[#fbf8f0] border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] ${
                    grade ? 'text-[#023f26]' : 'text-[#2f6b3f]/70'
                  } ${
                    validationIssue === 'grade'
                      ? 'border-[#d97706] ring-2 ring-[#fef3c7]'
                      : 'border-[#cde0c9] focus:border-[#2f6b3f]'
                  }`}
                >
                  <option value="">اختاري الصف الدراسي</option>
                  {GRADE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="text-[#023f26]">
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none w-4 h-4 text-[#2f6b3f] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive original card artwork */}
        <section aria-label="بطاقة اليوم العالمي للغة العربية" className="w-full flex justify-center">
          <ArabicLoveCard
            word={word}
            studentName={studentName}
            grade={grade}
            onWordChange={handleWordChange}
            onQuickWordSelect={handleQuickWordSelect}
            onSubmitWord={handleSubmitWord}
            showCelebration={submittedData !== null}
            hasWordWarning={validationIssue === 'word'}
            inputRef={wordInputRef}
          />
        </section>

        {/* Gentle validation prompt */}
        <AnimatePresence>
          {validationIssue !== 'none' && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-3 text-sm font-semibold text-[#9a5b13] bg-[#fef3c7] border border-[#f5d08a] rounded-xl px-4 py-2 text-center"
            >
              {getValidationText(validationIssue)}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Primary CTA + Optional Sound Control right below the card */}
        <div className="w-full max-w-[440px] mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleSubmitWord}
            className="flex-1 min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#023f26] text-[#fbf8f0] font-bold text-base sm:text-lg shadow-[0_10px_24px_-10px_rgba(2,63,38,0.55)] border border-[#e2b44c]/60 hover:bg-[#055434] active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2"
          >
            <Send className="w-5 h-5 text-[#f6d98a] shrink-0" />
            <span>أرسل كلمتي الجميلة</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) {
                playCelebrationChime();
              }
            }}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'إيقاف الصوت الاحتفالي' : 'تفعيل الصوت الاحتفالي الاختياري'}
            className={`min-h-[50px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2 ${
              soundEnabled
                ? 'bg-[#e6f3e1] border-[#6ba368] text-[#023f26]'
                : 'bg-white border-[#cde0c9] text-[#2f6b3f] hover:bg-[#f2f8ef]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#023f26] shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#2f6b3f] shrink-0" />
            )}
            <span>{soundEnabled ? 'الصوت مُفعّل' : 'صوت احتفالي'}</span>
          </button>
        </div>

        {/* Personalized Animated Encouragement Message */}
        <AnimatePresence mode="wait">
          {submittedData && (
            <motion.section
              key={`${submittedData.name}-${submittedData.grade}-${submittedData.word}`}
              aria-live="polite"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[440px] mt-5 rounded-2xl bg-[#fbf8f0] border-2 border-[#e2b44c]/75 p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(2,63,38,0.25)] relative overflow-hidden"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex flex-col items-center gap-1.5 shrink-0">
                  <Heart
                    className="w-6 h-6 text-[#d9534f] fill-[#d9534f]"
                    aria-hidden="true"
                  />
                  <Star
                    className="w-4 h-4 text-[#e2b44c] fill-[#e2b44c]"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-[#9a6f15] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#e2b44c]" aria-hidden="true" />
                      <span>رسالة من لغتكِ العربية</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => playCelebrationChime()}
                      aria-label="تشغيل الصوت الاحتفالي"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f6b3f] hover:text-[#023f26] px-2 py-1 rounded-lg hover:bg-[#e6f3e1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>استمعي للنغمة</span>
                    </button>
                  </div>

                  <p className="font-calligraphy text-xl sm:text-[22px] leading-relaxed font-bold text-[#023f26]">
                    «{personalizedMessage}».
                  </p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Secondary Actions: Save PNG, Clear Data for Another Student, Share */}
        <section
          aria-label="أدوات البطاقة والمشاركة"
          className="w-full max-w-[440px] mt-5 pt-4 border-t border-[#d8e7d4] flex flex-col gap-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSaveCard}
              disabled={isSaving}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#e6f3e1] border border-[#84b880] text-[#023f26] font-bold text-sm hover:bg-[#d7ecd0] active:scale-[0.99] transition-all duration-150 cursor-pointer disabled:opacity-60 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isSaving ? 'جاري حفظ البطاقة...' : 'احفظي بطاقتك'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#cde0c9] text-[#023f26] font-bold text-sm hover:bg-[#f2f8ef] active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>مسح البيانات لبطاقة جديدة</span>
            </button>
          </div>

          {saveMessage === 'saved' && (
            <p
              role="status"
              className="text-xs sm:text-sm font-semibold text-[#1e5c33] bg-[#e6f3e1] rounded-lg px-3 py-2 text-center"
            >
              تم حفظ بطاقتكِ شاملة الاسم والصف والكلمة بصيغة PNG بنجاح
            </p>
          )}

          {saveMessage === 'error' && (
            <p
              role="alert"
              className="text-xs sm:text-sm font-semibold text-[#9a3412] bg-[#fee2e2] rounded-lg px-3 py-2 text-center"
            >
              تعذر حفظ الصورة تلقائيًا، يمكنكِ المحاولة مرة أخرى
            </p>
          )}

          {/* Share Row: WhatsApp & Copy Link */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#cde0c9] text-[#023f26] font-semibold text-sm hover:bg-[#f2f8ef] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2"
            >
              <Share2 className="w-4 h-4 text-[#25a244] shrink-0" />
              <span>مشاركة عبر واتساب</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#cde0c9] text-[#023f26] font-semibold text-sm hover:bg-[#f2f8ef] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#023f26] focus-visible:ring-offset-2"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-[#1e5c33] shrink-0" />
                  <span>تم نسخ الرابط!</span>
                </>
              ) : (
                <>
                  <Link2 className="w-4 h-4 text-[#2f6b3f] shrink-0" />
                  <span>نسخ رابط البطاقة</span>
                </>
              )}
            </button>
          </div>
        </section>
      </main>

      <footer className="mt-8 text-center text-xs text-[#4b7358]">
        بمناسبة اليوم العالمي للغة العربية · تجربة تعليمية مجانية وآمنة دون تسجيل دخول
      </footer>
    </div>
  );
}
