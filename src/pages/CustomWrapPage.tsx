import React, { useState, useRef } from 'react';

const STUDIO_EMAIL = 'wnkautomotive01@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_EMAIL}`;
const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024; // 10 MB

export const CustomWrapPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [description, setDescription] = useState('');
  const [requestCallback, setRequestCallback] = useState(false);
  const [phone, setPhone] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedAttachmentCount, setSubmittedAttachmentCount] = useState(0);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    if (!e.target.files) return;

    const selected = Array.from(e.target.files).slice(0, MAX_FILES);
    const totalBytes = selected.reduce((sum, f) => sum + f.size, 0);

    if (totalBytes > MAX_TOTAL_BYTES) {
      setErrorMsg('Attached files exceed the 10 MB total limit. Please choose smaller files.');
      e.target.value = '';
      return;
    }

    setFiles(selected);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const buildWhatsAppUrl = () => {
    const textLines = [
      `*CUSTOM WRAP INQUIRY — WNK AUTOMOTIVE*`,
      `---------------------------------------`,
      `*Name:* ${fullName.trim()}`,
      `*Email:* ${email.trim()}`,
      `*Vehicle:* ${vehicle.trim()}`,
      phone.trim()
        ? `*Phone / Callback:* ${phone.trim()}`
        : `*Callback:* ${requestCallback ? 'Requested' : 'Not requested'}`,
      `---------------------------------------`,
      `*Creative Direction:*`,
      `${description.trim()}`,
      `---------------------------------------`,
      files.length > 0
        ? `*Attachments emailed to ${STUDIO_EMAIL}:* ${files.map((f) => f.name).join(', ')}`
        : `*Attachments:* None`,
      `_Sent from wnkautomotive.com custom studio_`,
    ];
    return `https://wa.me/919284247387?text=${encodeURIComponent(textLines.join('\n'))}`;
  };

  const buildMailtoUrl = () => {
    const subject = `Custom Wrap Inquiry — ${vehicle.trim()} (${fullName.trim()})`;
    const bodyLines = [
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Vehicle: ${vehicle.trim()}`,
      `Callback Requested: ${requestCallback ? 'Yes' : 'No'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      '',
      'Creative Direction:',
      description.trim(),
      ...(files.length > 0
        ? ['', `Selected Reference Files (please attach if sending manually): ${files.map((f) => f.name).join(', ')}`]
        : []),
    ];
    return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim() || !vehicle.trim() || !description.trim()) {
      setErrorMsg('Please fill in your name, email, vehicle details, and creative direction.');
      return;
    }

    const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
    if (totalBytes > MAX_TOTAL_BYTES) {
      setErrorMsg('Attached files exceed the 10 MB total limit.');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('name', fullName.trim());
      formData.append('email', email.trim());
      formData.append('_replyto', email.trim());
      formData.append('_subject', `Custom Wrap Inquiry — ${vehicle.trim()} (${fullName.trim()})`);
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('vehicle', vehicle.trim());
      formData.append('callback_requested', requestCallback ? 'Yes' : 'No');
      formData.append('phone', phone.trim() || 'Not provided');
      formData.append('creative_direction', description.trim());

      files.forEach((file, idx) => {
        formData.append(`attachment_${idx + 1}`, file, file.name);
      });

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess =
        response.ok &&
        (data.success === true || data.success === 'true' || Object.keys(data).length === 0);

      if (!isSuccess) {
        throw new Error(data.message || 'Unable to send custom wrap email right now.');
      }

      setSubmittedWhatsAppUrl(buildWhatsAppUrl());
      setSubmittedAttachmentCount(files.length);
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setVehicle('');
      setDescription('');
      setRequestCallback(false);
      setPhone('');
      setFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send custom wrap request.';
      setErrorMsg(
        `${msg} You can also email your files directly to ${STUDIO_EMAIL} or message us on WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-paper min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[57.6px] pt-12 sm:pt-16 pb-20">
        {/* Header Breadcrumb & Title (media_1794050278982_79c6a228.jpg) */}
        <div className="mb-10 sm:mb-14">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.4px] text-muted block mb-3">
            CUSTOM WRAP / YOUR IDEA. OUR DESIGN.
          </span>
          <h1 className="font-sans font-medium text-[44px] sm:text-[62px] lg:text-[76px] leading-[1.04] tracking-[-2px] text-ink mb-4">
            Something entirely yours<span className="text-[#e61919]">.</span>
          </h1>
          <p className="font-sans text-[16px] sm:text-[18px] text-secondary leading-relaxed max-w-3xl">
            Share your vehicle details, ideas or existing artwork. We'll discuss the design and quote with you.
          </p>
        </div>

        {/* 2-Column Split: Visual & Story on Left, Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Aprilia RS 457 Lightning McQueen + Process Story */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Aprilia RS 457 Lightning McQueen Edition Artwork */}
            <div className="w-full aspect-[16/10] sm:aspect-[4/3] bg-[#f4f4f2] border border-line overflow-hidden relative shadow-sm">
              <img
                src="/assets/images/rs457/web/rs457-lightning-mcqueen-01.webp"
                alt="Aprilia RS 457 Lightning McQueen Edition Custom Wrap"
                className="w-full h-full object-cover object-center filter drop-shadow-md hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Story & Process (media_1794050287638_938bc0bc.png) */}
            <div className="pt-10">
              <h2 className="font-sans font-medium text-[28px] sm:text-[34px] text-ink leading-tight mb-3">
                From a thought to a new identity<span className="text-[#e61919]">.</span>
              </h2>
              <p className="font-sans text-[15px] sm:text-[16px] text-secondary leading-relaxed mb-8">
                Abstract graphics, themed artwork or your own idea, designed to fit your vehicle.
              </p>

              {/* Steps List */}
              <div className="space-y-4 mb-8 font-sans text-[14px] sm:text-[15px] text-ink">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] text-muted">01 /</span>
                  <span>Share your vehicle and references.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] text-muted">02 /</span>
                  <span>Discuss the direction and quote.</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] text-muted">03 /</span>
                  <span>Approve your design before production.</span>
                </div>
              </div>

              {/* Direct Studio Contact */}
              <div className="pt-4 pb-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.4px] text-muted">
                  CUSTOM STUDIO EMAIL
                </span>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="font-mono text-[12px] sm:text-[13px] text-ink hover:underline"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>

              {/* Bottom Note */}
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.4px] text-muted block pt-4 border-t border-line">
                DESIGN CONCEPT SHOWN / FINAL FITMENT CONFIRMED WITH WNK
              </span>
            </div>
          </div>

          {/* Right Column: Custom Intake Form (media_1794050278982_79c6a228.jpg) */}
          <div className="lg:col-span-6 bg-white border border-[#cecece] p-6 sm:p-10 shadow-xs">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.4px] text-muted block mb-2">
              START A CONVERSATION · {STUDIO_EMAIL.toUpperCase()}
            </span>
            <h2 className="font-sans font-medium text-[28px] sm:text-[34px] text-ink leading-tight mb-8">
              Tell us your idea<span className="text-[#e61919]">.</span>
            </h2>

            {submitted ? (
              <div className="bg-[#f4f4f2] border border-line p-8 text-center space-y-4">
                <div className="w-12 h-12 bg-ink text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h3 className="font-sans font-medium text-[20px] text-ink">
                  Request Sent to {STUDIO_EMAIL}
                </h3>
                <p className="font-sans text-[14px] text-secondary leading-relaxed">
                  Your vehicle details{submittedAttachmentCount > 0 ? ` and ${submittedAttachmentCount} attached file${submittedAttachmentCount > 1 ? 's' : ''}` : ''} have been emailed directly to{' '}
                  <a href={`mailto:${STUDIO_EMAIL}`} className="text-ink underline">
                    {STUDIO_EMAIL}
                  </a>
                  . The WNK Automotive design team will get back to you shortly.
                </p>
                <div className="pt-4 flex flex-col gap-2">
                  <a
                    href={submittedWhatsAppUrl || 'https://wa.me/919284247387'}
                    target="_blank"
                    rel="noreferrer"
                    className="h-[48px] px-6 bg-[#010101] text-white font-sans text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-charcoal transition-colors"
                  >
                    <span>Also follow up on WhatsApp</span>
                    <span className="font-mono">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMsg('');
                    }}
                    className="text-[13px] font-sans text-muted hover:text-ink underline mt-2 cursor-pointer"
                  >
                    Submit another custom commission
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
                {errorMsg && (
                  <div className="p-4 bg-red/10 border border-red/20 text-red text-[13px] font-sans space-y-2">
                    <p>{errorMsg}</p>
                    <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px]">
                      <a href={buildMailtoUrl()} className="underline text-ink">
                        Open Email App ({STUDIO_EMAIL}) ↗
                      </a>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noreferrer"
                        className="underline text-ink"
                      >
                        Send via WhatsApp ↗
                      </a>
                    </div>
                  </div>
                )}

                {/* 1. Name */}
                <div>
                  <label className="font-sans text-[14px] text-secondary block mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full h-[48px] px-4 bg-white border border-[#cecece] focus:border-ink font-sans text-[14px] text-ink outline-none transition-colors"
                  />
                </div>

                {/* 2. Email */}
                <div>
                  <label className="font-sans text-[14px] text-secondary block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full h-[48px] px-4 bg-white border border-[#cecece] focus:border-ink font-sans text-[14px] text-ink outline-none transition-colors"
                  />
                </div>

                {/* 3. Vehicle */}
                <div>
                  <label className="font-sans text-[14px] text-secondary block mb-1.5">
                    Vehicle make, model, year & variant
                  </label>
                  <input
                    type="text"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="e.g. Aprilia RS 457 (2024) / Thar 4x4"
                    required
                    className="w-full h-[48px] px-4 bg-white border border-[#cecece] focus:border-ink font-sans text-[14px] text-ink outline-none transition-colors"
                  />
                </div>

                {/* 4. Creative Direction */}
                <div>
                  <label className="font-sans text-[14px] text-secondary block mb-1.5">
                    Your creative direction
                  </label>
                  <textarea
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your vision, colors, racing livery influences, or specific theme..."
                    required
                    className="w-full p-4 bg-white border border-[#cecece] focus:border-ink font-sans text-[14px] text-ink outline-none transition-colors resize-y"
                  />
                </div>

                {/* 5. Request Callback Checkbox & Phone */}
                <div>
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={requestCallback}
                      onChange={(e) => setRequestCallback(e.target.checked)}
                      className="w-4 h-4 rounded-none accent-ink border border-[#cecece]"
                    />
                    <span className="font-sans text-[14px] text-ink">
                      Request a callback
                    </span>
                  </label>

                  <div className="mt-3">
                    <label className="font-sans text-[13px] text-muted block mb-1.5">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full h-[48px] px-4 bg-white border border-[#cecece] focus:border-ink font-sans text-[14px] text-ink outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* 6. Attach Files Box (media_1794050287638_938bc0bc.png) */}
                <div className="border border-[#cecece] p-6 bg-[#fafafa]">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-ink mt-0.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.75}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                    <div className="flex-1">
                      <h4 className="font-sans font-medium text-[15px] text-ink mb-1">
                        Attach your artwork or references
                      </h4>
                      <p className="font-mono text-[11px] text-muted mb-4">
                        JPG, PNG, WebP or PDF · Up to 3 files · 10 MB total
                      </p>

                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        multiple
                        accept="image/*,.pdf"
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-[38px] px-5 bg-[#010101] text-white font-sans text-[13px] font-medium hover:bg-charcoal transition-colors cursor-pointer"
                      >
                        Choose files
                      </button>

                      {files.length > 0 && (
                        <div className="mt-3 space-y-1.5">
                          {files.map((file, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between text-[12px] font-mono text-ink bg-white px-3 py-1.5 border border-line"
                            >
                              <span className="truncate max-w-[220px]">{file.name}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="text-muted hover:text-red ml-2"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 7. Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-[52px] bg-[#010101] text-white font-sans text-[14px] font-medium hover:bg-charcoal transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-98 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Sending request & attachments...' : 'Submit Custom Wrap Request'}</span>
                  <span className="font-mono">{isSubmitting ? '···' : '→'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
