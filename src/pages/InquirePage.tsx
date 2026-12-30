import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Glyph, type GlyphName } from '../components/Glyphs';

interface ReasonOption {
  id: string;
  label: string;
  glyph: GlyphName;
  choices: string[];
}

const REASONS: ReasonOption[] = [
  {
    id: 'Full-time role',
    label: 'Full-time role',
    glyph: 'clover',
    choices: ['Senior Frontend', 'Senior Full-Stack', 'Product Engineer', 'Remote / Global'],
  },
  {
    id: 'Contract project',
    label: 'Contract project',
    glyph: 'cross',
    choices: ['New product MVP', 'Frontend system', 'Shopify / CWV overhaul', 'AI feature build'],
  },
  {
    id: 'Product collaboration',
    label: 'Product collaboration',
    glyph: 'burst',
    choices: ['0→1 SaaS', 'Design + Engineering', 'Founding build', 'Open-source'],
  },
  {
    id: 'Technical consulting',
    label: 'Technical consulting',
    glyph: 'rays',
    choices: ['Performance audit', 'Architecture review', 'Design system setup', 'Accessibility pass'],
  },
  {
    id: 'Something else',
    label: 'Something else',
    glyph: 'spark',
    choices: [],
  },
];

const STEP_LABELS = ['Reason', 'Details', 'You', 'Send'];
const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function InquirePage() {
  useDocumentTitle(
    'Inquire — Prince Gupta',
    'Four-step inquiry brief that prepares a ready-to-send email draft for Prince Gupta.',
  );

  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState<string>('');
  const [selectedDetails, setSelectedDetails] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const activeReason = REASONS.find((r) => r.id === reason);

  const toggleDetail = (item: string) => {
    setSelectedDetails((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
    setError('');
  };

  const canProceedDetails = selectedDetails.length > 0 || note.trim().length > 0;

  const subject = useMemo(
    () => `[prince.dev] ${reason || 'Inquiry'} — ${name.trim() || 'Hello'}`,
    [reason, name],
  );

  const body = useMemo(() => {
    const lines = [
      `Hi Prince,`,
      '',
      `Reason: ${reason}`,
      selectedDetails.length > 0 ? `Focus: ${selectedDetails.join(', ')}` : '',
      note.trim() ? `\nDetails:\n${note.trim()}` : '',
      '',
      `— ${name.trim()} (${email.trim()})`,
    ].filter(Boolean);
    return lines.join('\n');
  }, [reason, selectedDetails, note, name, email]);

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setError(`Clipboard unavailable — email directly at ${SITE_CONFIG.email}`);
    }
  };

  const nextFromDetails = () => {
    if (!canProceedDetails) {
      setError('Pick at least one option or add a short note to continue.');
      return;
    }
    setError('');
    setStep(2);
  };

  const nextFromYou = () => {
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStep(3);
  };

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      {/* Progress bar matching 07-inquire.png */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-md space-y-2.5">
          <p className="font-mono text-xs text-muted">
            Step {step + 1} of 4 · {STEP_LABELS[step]}
          </p>
          <div className="grid grid-cols-4 gap-2" aria-hidden="true">
            {STEP_LABELS.map((lbl, idx) => (
              <div
                key={lbl}
                className={`h-[3px] rounded-full transition-colors duration-300 ${
                  idx <= step ? 'bg-fg' : 'bg-line'
                }`}
              />
            ))}
          </div>
        </div>

        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
          Reply within {SITE_CONFIG.replyTime}
        </span>
      </div>

      {/* Step Panels */}
      <div className="mt-12 min-h-[420px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10"
            >
              <h1 className="font-hero max-w-4xl text-fg">
                What are you reaching out about?
              </h1>

              <div className="flex flex-wrap gap-3">
                {REASONS.map((opt) => {
                  const selected = reason === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setReason(opt.id);
                        setSelectedDetails([]);
                        setError('');
                        setStep(1);
                      }}
                      className={`inline-flex min-h-[60px] items-center gap-3 rounded-full border px-6 text-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                        selected
                          ? 'border-signal bg-signal text-on-signal'
                          : 'border-line bg-tile-a text-fg hover:border-signal'
                      }`}
                    >
                      <Glyph
                        name={opt.glyph}
                        className={`h-6 w-6 shrink-0 ${selected ? 'text-on-signal' : 'text-signal'}`}
                      />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-8"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-signal">{reason}</p>
                <h1 className="font-hero text-fg">Tell me a little more</h1>
              </div>

              {activeReason && activeReason.choices.length > 0 && (
                <div className="flex flex-wrap gap-3" role="group" aria-label="Select focus areas">
                  {activeReason.choices.map((choice) => {
                    const checked = selectedDetails.includes(choice);
                    return (
                      <button
                        key={choice}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleDetail(choice)}
                        className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                          checked
                            ? 'border-signal bg-signal text-on-signal'
                            : 'border-line bg-tile-a text-fg hover:border-signal/60'
                        }`}
                      >
                        {checked && <Check className="h-4 w-4" aria-hidden="true" />}
                        {choice}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="inquire-note" className="block text-sm font-semibold text-fg">
                  Project note {activeReason?.choices.length ? '(optional)' : '(required)'}
                </label>
                <textarea
                  id="inquire-note"
                  rows={5}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    setError('');
                  }}
                  placeholder="Share context, timeline, or goals..."
                  className="w-full rounded-[20px] border border-fg/25 bg-tile-a px-5 py-4 text-base text-fg placeholder:text-muted/70 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30"
                />
              </div>

              {error && (
                <p className="text-sm text-[#ff8a8a]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setStep(0)} className="btn btn-line btn-lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                <button type="button" onClick={nextFromDetails} className="btn btn-signal btn-lg">
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-8"
            >
              <h1 className="font-hero text-fg">Who should I reply to?</h1>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="inquire-name" className="block text-sm font-semibold text-fg">
                    Your name
                  </label>
                  <input
                    id="inquire-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError('');
                    }}
                    placeholder="Alex Rivera"
                    className="w-full rounded-[16px] border border-fg/25 bg-tile-a px-5 py-4 text-base text-fg placeholder:text-muted/70 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="inquire-email" className="block text-sm font-semibold text-fg">
                    Your email
                  </label>
                  <input
                    id="inquire-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-[16px] border border-fg/25 bg-tile-a px-5 py-4 text-base text-fg placeholder:text-muted/70 focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/30"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-[#ff8a8a]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn btn-line btn-lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                <button type="button" onClick={nextFromYou} className="btn btn-signal btn-lg">
                  Review draft
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-8"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-signal">
                  Ready to send in your email app
                </p>
                <h1 className="font-hero text-fg">Review your draft</h1>
                <p className="text-muted">
                  This site does not send messages for you—opening the draft launches your email app
                  with everything pre-filled.
                </p>
              </div>

              <div className="space-y-4 rounded-[24px] border border-line bg-tile-a p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <p className="font-mono text-xs text-muted">Reason</p>
                    <p className="mt-1 font-semibold text-fg">{reason}</p>
                  </div>
                  <button type="button" onClick={() => setStep(0)} className="font-mono text-xs text-signal hover:underline">
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                  <div>
                    <p className="font-mono text-xs text-muted">Details</p>
                    <p className="mt-1 text-fg">
                      {selectedDetails.length > 0 ? selectedDetails.join(', ') : 'Custom note'}
                    </p>
                    {note.trim() && <p className="mt-2 text-sm text-muted whitespace-pre-wrap">{note.trim()}</p>}
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="font-mono text-xs text-signal hover:underline">
                    Edit
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-muted">From</p>
                    <p className="mt-1 font-semibold text-fg">
                      {name.trim()} · {email.trim()}
                    </p>
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="font-mono text-xs text-signal hover:underline">
                    Edit
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-[#ff8a8a]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <a href={mailtoHref} className="btn btn-signal btn-lg">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Open email draft
                </a>

                <button type="button" onClick={handleCopy} className="btn btn-line btn-lg">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-signal" aria-hidden="true" />
                      Copied draft
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy message
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
