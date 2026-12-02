import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, MessageSquare, X } from 'lucide-react';
import { CONTACT_LINKS, PACKAGES } from '../data/portfolioData';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage: string;
  initialIsFreeAudit: boolean;
  onSendViaGmail?: (prefill: { to: string; subject: string; body: string }) => void;
  onOpenLiveChat?: () => void;
}

export function AuditModal({
  isOpen,
  onClose,
  initialPackage,
  initialIsFreeAudit,
  onSendViaGmail,
  onOpenLiveChat,
}: AuditModalProps) {
  const [mode, setMode] = useState<'audit' | 'project'>(initialIsFreeAudit ? 'audit' : 'project');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [platform, setPlatform] = useState('Shopify');
  const [selectedPackage, setSelectedPackage] = useState(initialPackage || 'Free Store & SEO Audit');
  const [bottleneck, setBottleneck] = useState('Low Google search rankings');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialIsFreeAudit ? 'audit' : 'project');
      setSelectedPackage(initialPackage || 'Free Store & SEO Audit');
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialPackage, initialIsFreeAudit]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!storeUrl.trim()) {
      setError('Please provide your store URL (or write "New store").');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Rabiu, I'm ${fullName || 'a store owner'} (${storeUrl || 'Store URL pending'}). I'd like ${
      mode === 'audit' ? 'my Free Store & SEO Audit' : `a quote for ${selectedPackage}`
    }. Primary focus: ${bottleneck}. ${notes ? `Notes: ${notes}` : ''}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120d1a]/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#d6c6f0]/18 bg-[#1a1325] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex size-10 items-center justify-center rounded-lg border border-[#d6c6f0]/15 text-[#b5abc7] transition-colors hover:border-[#9b6bff] hover:text-[#f3eff9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b6bff]"
        >
          <X className="size-4" />
        </button>

        {!submitted ? (
          <>
            <p className="eyebrow text-[#b9f34c]">
              {mode === 'audit' ? 'Complimentary Store Diagnostic · $0' : 'Custom Scope & Quote'}
            </p>
            <h2 id="audit-modal-title" className="display-h3 mt-2 pr-10 text-[#f3eff9]">
              {mode === 'audit' ? 'Claim Your Free Store & SEO Audit' : 'Discuss Your Growth Project'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#b5abc7]">
              {mode === 'audit'
                ? 'Receive a tailored 48–72 hour review of your SEO rankings, social tracking leaks, and conversion bottlenecks—completely free.'
                : 'Share your store details and receive a written scope, timeline, and fixed price before any work begins.'}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-[#d6c6f0]/14 bg-[#120d1a] p-1">
              <button
                type="button"
                onClick={() => setMode('audit')}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'audit' ? 'bg-[#b9f34c] text-[#120d1a]' : 'text-[#b5abc7] hover:text-[#f3eff9]'
                }`}
              >
                Free Store Audit ($0)
              </button>
              <button
                type="button"
                onClick={() => setMode('project')}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'project' ? 'bg-[#9b6bff] text-[#120d1a]' : 'text-[#b5abc7] hover:text-[#f3eff9]'
                }`}
              >
                Project Scope Inquiry
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="audit-name" className="block text-xs font-medium text-[#e6ddf4]">
                    Full name
                  </label>
                  <input
                    id="audit-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="audit-email" className="block text-xs font-medium text-[#e6ddf4]">
                    Business email
                  </label>
                  <input
                    id="audit-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourstore.com"
                    className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="audit-url" className="block text-xs font-medium text-[#e6ddf4]">
                    Store URL
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    value={storeUrl}
                    onChange={(e) => setStoreUrl(e.target.value)}
                    placeholder="https://yourstore.com"
                    className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="audit-platform" className="block text-xs font-medium text-[#e6ddf4]">
                    Platform
                  </label>
                  <select
                    id="audit-platform"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                  >
                    <option value="Shopify">Shopify</option>
                    <option value="WooCommerce">WooCommerce</option>
                    <option value="Etsy">Etsy</option>
                    <option value="Custom / Other">Custom / Other</option>
                    <option value="Launching Soon">Launching Soon</option>
                  </select>
                </div>
              </div>

              {mode === 'project' && (
                <div>
                  <label htmlFor="audit-package" className="block text-xs font-medium text-[#e6ddf4]">
                    Preferred package
                  </label>
                  <select
                    id="audit-package"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                  >
                    {PACKAGES.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="audit-bottleneck" className="block text-xs font-medium text-[#e6ddf4]">
                  Primary growth bottleneck
                </label>
                <select
                  id="audit-bottleneck"
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] focus:border-[#9b6bff] focus:outline-none"
                >
                  <option value="Low Google search rankings">Low Google search rankings (SEO / GEO)</option>
                  <option value="Social media views with zero sales">Social media traffic not converting into sales</option>
                  <option value="Store visitors bounce without buying">High bounce rate / storefront conversion friction</option>
                  <option value="Google Shopping / Merchant Center issues">Google Shopping or Merchant Center feed issues</option>
                  <option value="Abandoned carts & low repeat orders">Abandoned carts & missing email retention flows</option>
                  <option value="Full store launch or redesign">Complete A–Z store build or relaunch</option>
                </select>
              </div>

              <div>
                <label htmlFor="audit-notes" className="block text-xs font-medium text-[#e6ddf4]">
                  Context or goals (optional)
                </label>
                <textarea
                  id="audit-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share what products you sell, current monthly traffic, or what you've tried so far..."
                  className="mt-1.5 w-full rounded-lg border border-[#d6c6f0]/15 bg-[#120d1a] px-3.5 py-2.5 text-sm text-[#f3eff9] placeholder:text-[#847899] focus:border-[#9b6bff] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-[#b9f34c] px-5 py-3 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9f34c]"
                >
                  {mode === 'audit' ? 'Submit Free Audit Request' : 'Send Project Inquiry'}
                </button>
                <a
                  href={`${CONTACT_LINKS.whatsapp}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#d6c6f0]/20 px-4 py-3 text-xs font-medium text-[#f3eff9] transition-colors hover:border-[#9b6bff] hover:text-[#b9f34c]"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  <span>WhatsApp Direct</span>
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-[#b9f34c]/35 bg-[#b9f34c]/10 text-[#b9f34c]">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </div>
            <h3 className="display-h3 mt-4 text-[#f3eff9]">
              {mode === 'audit' ? 'Free Audit Request Prepared' : 'Inquiry Summary Ready'}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#b5abc7]">
              Thank you, <span className="text-[#f3eff9]">{fullName}</span>. Send your brief directly via
              WhatsApp or email for priority 48-hour turnaround on{' '}
              <span className="text-[#b9f34c]">{storeUrl}</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${CONTACT_LINKS.whatsapp}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#b9f34c] px-5 py-3 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>Send via WhatsApp Now</span>
              </a>
              {onSendViaGmail && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSendViaGmail({
                      to: CONTACT_LINKS.email,
                      subject:
                        mode === 'audit'
                          ? `Free Store Audit Request: ${storeUrl}`
                          : `Project Inquiry: ${selectedPackage}`,
                      body: `Hi Rabiu,\n\nName: ${fullName}\nReply Email: ${email}\nStore URL: ${storeUrl}\nPlatform: ${platform}\n${
                        mode === 'project' ? `Package: ${selectedPackage}\n` : ''
                      }Primary Bottleneck: ${bottleneck}\n\nNotes:\n${notes || 'None provided'}`,
                    });
                  }}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#9b6bff] px-5 py-3 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#ae87ff]"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Send via Gmail</span>
                </button>
              )}
              {onOpenLiveChat && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLiveChat();
                  }}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#b9f34c]/40 px-4 py-3 text-xs font-medium text-[#b9f34c] transition-colors hover:bg-[#b9f34c]/10"
                >
                  <MessageSquare className="size-4" aria-hidden="true" />
                  <span>Live Chat</span>
                </button>
              )}
              <a
                href={`mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
                  mode === 'audit' ? `Free Store Audit Request: ${storeUrl}` : `Project Inquiry: ${selectedPackage}`
                )}&body=${whatsappSummary}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#d6c6f0]/20 px-5 py-3 text-xs font-medium text-[#f3eff9] transition-colors hover:border-[#9b6bff] hover:text-[#b9f34c]"
              >
                <span>Email App</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
