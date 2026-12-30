import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Send,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import '../css/contact.css';

const SERVICE_OPTIONS = [
  {
    title: 'Web Development',
    desc: 'Custom React, Vite, Next.js & animated web apps',
  },
  {
    title: 'Web Management',
    desc: '24/7 uptime, hosting care, updates & security',
  },
  {
    title: 'UI Design',
    desc: 'Website UI systems, Figma prototypes & UX flows',
  },
  {
    title: 'Digital Marketing & Ads',
    desc: 'Brand promotion videos, launch reels & paid ads',
  },
];

const TIMELINES = ['2–3 Weeks', '4–6 Weeks', 'Ongoing'];

const TOTAL_STEPS = 5;

export default function ProjectFormSection({
  modalOpen,
  onOpenModal,
  onCloseModal,
  preselectedService,
  preselectedNote,
}) {
  const stepRef = useRef(null);
  const [step, setStep] = useState(1);

  const [selectedServices, setSelectedServices] = useState(['Web Development']);
  const [businessName, setBusinessName] = useState('');
  const [businessAbout, setBusinessAbout] = useState('');
  const [brief, setBrief] = useState('');
  const [timeline, setTimeline] = useState('4–6 Weeks');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
    if (preselectedNote) {
      setBrief((prev) => (prev.trim() ? prev : preselectedNote));
    }
  }, [preselectedService, preselectedNote]);

  // Close modal with Escape key
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, onCloseModal]);

  // Animate each question transition smoothly with GSAP
  useEffect(() => {
    if (!modalOpen || !stepRef.current) return;
    gsap.fromTo(
      stepRef.current,
      { x: 22, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.36, ease: 'power3.out' }
    );
  }, [step, modalOpen, sentSuccess]);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.length > 1
          ? prev.filter((s) => s !== title)
          : prev
        : [...prev, title]
    );
  };

  const validateCurrentStep = () => {
    setErrorMsg('');
    if (step === 1 && selectedServices.length === 0) {
      setErrorMsg('Please select at least one service you need.');
      return false;
    }
    if (step === 2 && !businessName.trim()) {
      setErrorMsg('Please enter your business or brand name.');
      return false;
    }
    if (step === 3 && !brief.trim()) {
      setErrorMsg('Please share a short summary of what you want to build.');
      return false;
    }
    if (step === 5) {
      if (!name.trim()) {
        setErrorMsg('Please enter your name.');
        return false;
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setSending(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          services: selectedServices,
          businessName: businessName.trim(),
          businessAbout: businessAbout.trim(),
          brief: brief.trim(),
          timeline,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'Could not send email right now. Please try again.');
      }

      setSentSuccess(true);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send inquiry.');
    } finally {
      setSending(false);
    }
  };

  const resetWizard = () => {
    setSentSuccess(false);
    setStep(1);
    setErrorMsg('');
    onCloseModal();
  };

  const progressPct = (step / TOTAL_STEPS) * 100;

  return (
    <section id="contact" className="section-pad">
      <div className="container">
        {/* Clean CTA Banner on the Page (No Static Form!) */}
        <div className="launch-cta-card">
          <div>
            <span className="section-eyebrow">05 / Start a Project</span>
            <h2 className="launch-cta-title">
              Ready to Build Your Next <span>Digital Flagship?</span>
            </h2>
            <p className="launch-cta-desc">
              Tell us about your business and the services you need—our step-by-step project
              assistant walks you through in under 60 seconds and sends your brief straight to all
              four Zero Space leads.
            </p>

            <div className="launch-cta-meta">
              <span className="launch-cta-meta-item">
                <Clock size={16} />
                <span>Reply within 24 hours</span>
              </span>
              <span className="launch-cta-meta-item">
                <Shield size={16} />
                <span>Web • UI • Management • Ads</span>
              </span>
              <span className="launch-cta-meta-item">
                <Mail size={16} />
                <span>Instant team dispatch</span>
              </span>
            </div>
          </div>

          <div className="launch-cta-action-box">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-orange)',
              }}
            >
              Interactive Project Brief
            </span>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              Click below to share your business details and select the services you want from us,
              one question at a time.
            </p>
            <button
              type="button"
              onClick={() => {
                setSentSuccess(false);
                setErrorMsg('');
                onOpenModal();
              }}
              className="btn-primary launch-big-btn"
            >
              <Sparkles size={16} />
              <span>Start Your Project</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Step-by-Step Interactive Pop-Up Wizard Modal */}
      {modalOpen && (
        <div
          className="wizard-backdrop"
          data-lenis-prevent
          onClick={onCloseModal}
        >
          <div
            className="wizard-modal"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wizard-top">
              <span className="wizard-step-label">
                {sentSuccess
                  ? 'DISPATCHED TO ZERO SPACE'
                  : `QUESTION ${String(step).padStart(2, '0')} OF ${String(TOTAL_STEPS).padStart(2, '0')}`}
              </span>
              <button
                type="button"
                onClick={onCloseModal}
                className="wizard-close"
                aria-label="Close project dialog"
              >
                <X size={18} />
              </button>
            </div>

            {!sentSuccess && (
              <div className="wizard-progress-track">
                <div
                  className="wizard-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            )}

            {sentSuccess ? (
              <div ref={stepRef} className="wizard-success">
                <div className="form-success-badge">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="wizard-question">
                  Inquiry Sent to Zero Space, {name}!
                </h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: 460, lineHeight: 1.6 }}>
                  Your business details for <strong>{businessName}</strong> ({selectedServices.join(', ')})
                  have been emailed to our team, and a confirmation email has been sent to{' '}
                  <strong>{email}</strong>. We will reply within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={resetWizard}
                  className="btn-primary"
                  style={{ marginTop: '0.75rem' }}
                >
                  <span>Back to Website</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div ref={stepRef}>
                  {/* Question 1: Service Selection */}
                  {step === 1 && (
                    <>
                      <h3 className="wizard-question">
                        Which service(s) do you need from us?
                      </h3>
                      <p className="wizard-hint">Select one or more capabilities for your project.</p>

                      <div className="wizard-body wizard-service-grid">
                        {SERVICE_OPTIONS.map((opt) => {
                          const active = selectedServices.includes(opt.title);
                          return (
                            <button
                              key={opt.title}
                              type="button"
                              onClick={() => toggleService(opt.title)}
                              className={`wizard-service-option ${active ? 'is-selected' : ''}`}
                            >
                              <strong>
                                <span>{opt.title}</span>
                                {active && <Check size={16} style={{ color: 'var(--accent-orange)' }} />}
                              </strong>
                              <span>{opt.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* Question 2: Business Details */}
                  {step === 2 && (
                    <>
                      <h3 className="wizard-question">
                        Tell us about your business.
                      </h3>
                      <p className="wizard-hint">
                        Share your brand name and what your company or organization does.
                      </p>

                      <div className="wizard-body wizard-field-group">
                        <div>
                          <label htmlFor="wiz-biz-name" className="form-label">
                            Business / Brand Name *
                          </label>
                          <input
                            id="wiz-biz-name"
                            type="text"
                            autoFocus
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="e.g. Sri Kathiravan & Co. / Siva Photography"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="wiz-biz-about" className="form-label">
                            Industry / What does your business do?
                          </label>
                          <input
                            id="wiz-biz-about"
                            type="text"
                            value={businessAbout}
                            onChange={(e) => setBusinessAbout(e.target.value)}
                            placeholder="e.g. Tax & GST advisory, E-commerce, Photography, SaaS"
                            className="field-input"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Question 3: Project Vision */}
                  {step === 3 && (
                    <>
                      <h3 className="wizard-question">
                        What would you like us to develop?
                      </h3>
                      <p className="wizard-hint">
                        Briefly describe the website, UI design, web care, or brand promo video/ads
                        you have in mind.
                      </p>

                      <div className="wizard-body">
                        <label htmlFor="wiz-brief" className="form-label">
                          Project Requirements &amp; Goals *
                        </label>
                        <textarea
                          id="wiz-brief"
                          autoFocus
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Tell us what pages, features, design style, or marketing videos you want..."
                          className="field-textarea"
                        />
                      </div>
                    </>
                  )}

                  {/* Question 4: Target Timeline */}
                  {step === 4 && (
                    <>
                      <h3 className="wizard-question">
                        When are you looking to launch?
                      </h3>
                      <p className="wizard-hint">
                        Select your preferred project timeline so we can plan our sprint capacity.
                      </p>

                      <div className="wizard-body wizard-field-group">
                        <div>
                          <span className="form-label">Target Launch Timeline</span>
                          <div className="chip-group">
                            {TIMELINES.map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setTimeline(t)}
                                className={`chip-btn ${timeline === t ? 'is-selected' : ''}`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Question 5: Contact Info */}
                  {step === 5 && (
                    <>
                      <h3 className="wizard-question">
                        How can our team reach you?
                      </h3>
                      <p className="wizard-hint">
                        We’ll send our response and roadmap straight to your inbox.
                      </p>

                      <div className="wizard-body wizard-field-group">
                        <div>
                          <label htmlFor="wiz-name" className="form-label">
                            Your Full Name *
                          </label>
                          <input
                            id="wiz-name"
                            type="text"
                            autoFocus
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Mercer"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="wiz-email" className="form-label">
                            Your Email Address *
                          </label>
                          <input
                            id="wiz-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="field-input"
                          />
                        </div>
                        <div>
                          <label htmlFor="wiz-phone" className="form-label">
                            Phone / WhatsApp (Optional)
                          </label>
                          <input
                            id="wiz-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="field-input"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {errorMsg && <div className="wizard-error">{errorMsg}</div>}

                <div className="wizard-footer">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="btn-secondary"
                      disabled={sending}
                    >
                      <ArrowLeft size={15} />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Step {step} of {TOTAL_STEPS}
                    </span>
                  )}

                  {step < TOTAL_STEPS ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-primary"
                    >
                      <span>Continue</span>
                      <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={sending}
                    >
                      {sending ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Inquiry</span>
                          <Send size={15} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
