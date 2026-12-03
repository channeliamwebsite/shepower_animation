import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { focusAreas } from '../data/focusAreas';
import { roadshowConfig } from '../data/roadshow';
import { siteConfig } from '../data/siteConfig';

interface RegistrationModalProps {
  isOpen: boolean;
  initialTrack?: string;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  focusTrack: string;
  passType: 'Main Summit — Kochi' | 'Calicut — Kozhikode Roadshow' | 'Thrissur Roadshow' | 'Thiruvananthapuram Roadshow';
}

export function RegistrationModal({
  isOpen,
  initialTrack = '',
  onClose,
}: RegistrationModalProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    focusTrack: initialTrack || focusAreas[0].title,
    passType: 'Main Summit — Kochi',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!initialTrack) return;
    if (initialTrack.includes('Roadshow')) {
      const matchedCity = roadshowConfig.cities.find((c) => initialTrack.includes(c.name));
      if (matchedCity) {
        const mapped: FormState['passType'] =
          matchedCity.id === 'kozhikode'
            ? 'Calicut — Kozhikode Roadshow'
            : matchedCity.id === 'thrissur'
              ? 'Thrissur Roadshow'
              : 'Thiruvananthapuram Roadshow';
        setForm((prev) => ({ ...prev, passType: mapped }));
        return;
      }
    }
    setForm((prev) => ({ ...prev, focusTrack: initialTrack }));
  }, [initialTrack]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.phone.trim().length < 7) {
      setError('Please enter a valid contact number.');
      return;
    }

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    setForm({
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      focusTrack: focusAreas[0].title,
      passType: 'Main Summit — Kochi',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092A49]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#173C5D]/15 bg-white p-7 text-[#092A49] shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close registration form"
              className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#173C5D]/20 text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6">
                <div className="flex h-12 w-12 items-center justify-center bg-[#092A49] text-white">
                  <Check className="h-5 w-5" />
                </div>

                <p className="mt-6 text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
                  Interest Recorded · {siteConfig.summitTitle}
                </p>

                <h3
                  id="register-modal-title"
                  className="mt-3 font-serif text-3xl font-medium text-[#092A49] sm:text-4xl"
                >
                  Thank you, {form.fullName}.
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#092A49]/80 sm:text-base">
                  Your priority interest for{' '}
                  <span className="font-semibold text-[#092A49]">{form.passType}</span> and the{' '}
                  <span className="font-semibold text-[#092A49]">{form.focusTrack}</span> track has
                  been captured for <span className="font-medium">{form.email}</span>.
                </p>

                <div className="mt-6 border border-[#173C5D]/15 bg-[#DCE7F1]/45 p-5 text-xs leading-relaxed text-[#092A49]/75">
                  Official roadshow dates, venue confirmations, and delegate passes are coordinated
                  through{' '}
                  <span className="font-medium text-[#092A49]">{siteConfig.organizerName}</span> (
                  {siteConfig.contactEmail}).
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-8 w-full cursor-pointer bg-[#092A49] px-6 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#173C5D]"
                >
                  Return to Summit
                </button>
              </div>
            ) : (
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
                  {siteConfig.summitTitle} · {siteConfig.locationLabel}
                </p>
                <h3
                  id="register-modal-title"
                  className="mt-3 pr-10 font-serif text-3xl font-medium text-[#092A49] sm:text-4xl"
                >
                  Register Your Interest.
                </h3>
                <p className="mt-2 text-sm text-[#092A49]/70">
                  Receive priority invitations for the Kochi Summit and three-city Kerala roadshow.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="reg-fullname"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                    >
                      Full Name
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] placeholder:text-[#416A8D]/55 focus:border-[#092A49] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reg-email"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                      >
                        Email Address
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@organization.com"
                        className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] placeholder:text-[#416A8D]/55 focus:border-[#092A49] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-phone"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] placeholder:text-[#416A8D]/55 focus:border-[#092A49] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reg-pass"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                      >
                        Preferred Gathering
                      </label>
                      <select
                        id="reg-pass"
                        value={form.passType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            passType: e.target.value as FormState['passType'],
                          })
                        }
                        className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] focus:border-[#092A49] focus:outline-none"
                      >
                        <option value="Main Summit — Kochi">Main Summit — Kochi</option>
                        <option value="Calicut — Kozhikode Roadshow">
                          Calicut — Kozhikode Roadshow
                        </option>
                        <option value="Thrissur Roadshow">Thrissur Roadshow</option>
                        <option value="Thiruvananthapuram Roadshow">
                          Thiruvananthapuram Roadshow
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="reg-track"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                      >
                        Primary Focus Chapter
                      </label>
                      <select
                        id="reg-track"
                        value={form.focusTrack}
                        onChange={(e) => setForm({ ...form, focusTrack: e.target.value })}
                        className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] focus:border-[#092A49] focus:outline-none"
                      >
                        {focusAreas.map((area) => (
                          <option key={area.id} value={area.title}>
                            {area.number} · {area.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-org"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#416A8D]"
                    >
                      Organization / Venture (Optional)
                    </label>
                    <input
                      id="reg-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Company, startup, or independent practice"
                      className="mt-2 w-full border border-[#173C5D]/25 bg-white px-4 py-3 text-sm text-[#092A49] placeholder:text-[#416A8D]/55 focus:border-[#092A49] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full cursor-pointer bg-[#092A49] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#173C5D]"
                  >
                    REGISTER INTEREST
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
