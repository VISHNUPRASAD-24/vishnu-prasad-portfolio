import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_CHANNELS, SOCIAL_PROFILES } from '../data/portfolioData';

const CONTACT_EMAIL = 'vixnupraxad2409@gmail.com';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);

  const handleCopy = async (id: string, label: string, value: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedId(id);
      onNotify(`${label} copied: ${value}`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  const handleComposeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      onNotify('Please enter your name and a short message first.');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `${messageText.trim()}\n\n— ${senderName.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );

    setDraftPrepared(true);
    onNotify('Opening your default email app with your drafted message.');

    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    mailtoLink.click();
  };

  const renderChannelIcon = (id: string) => {
    if (id === 'github') {
      return <Github className="w-4 h-4 text-[#3D3D3A] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    }
    if (id === 'linkedin') {
      return <Linkedin className="w-4 h-4 text-[#3D3D3A] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    }
    return <Mail className="w-4 h-4 text-[#3D3D3A] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left Column: Editorial Invitation & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-mono tabular-nums text-[#6C6B66]">
              05. Contact
            </p>
            <h2 className="mt-3 font-serif font-normal text-3xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-[#111110]">
              Let’s build something thoughtful together.
            </h2>
            <p className="mt-5 text-[15px] md:text-base leading-[1.7] text-[#3D3D3A] max-w-[48ch]">
              Open to conversations around AI products, emerging technology, creative collaborations, and new opportunities to learn and build.
            </p>

            {/* Primary Email Action + Social Profile Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs md:text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Send Me an Email</span>
              </a>

              <a
                href={SOCIAL_PROFILES.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#111110] border border-[#D4D0C8] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={SOCIAL_PROFILES.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#111110] border border-[#D4D0C8] bg-[#FDFCFA] rounded-md hover:border-[#111110] hover:bg-[#EFECE6]/70 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

            {/* Direct Channels: GitHub, LinkedIn, Email */}
            <div className="mt-8 border-t border-[#E2DFD9] divide-y divide-[#E2DFD9]">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === channel.id;
                const copyValue = channel.isExternal
                  ? channel.href
                  : channel.displayValue;

                return (
                  <div
                    key={channel.id}
                    className="py-5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#6C6B66]">
                        {channel.label}
                      </p>

                      <a
                        href={channel.href}
                        target={channel.isExternal ? '_blank' : undefined}
                        rel={
                          channel.isExternal ? 'noopener noreferrer' : undefined
                        }
                        className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#111110] hover:text-[#1D4ED8] transition-colors duration-150 max-w-full"
                      >
                        {renderChannelIcon(channel.id)}
                        <span className="break-all sm:break-normal sm:truncate">
                          {channel.displayValue}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(channel.id, channel.label, copyValue)
                      }
                      aria-label={`Copy ${channel.label}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3D3D3A] border border-[#E2DFD9] rounded-md hover:border-[#111110] hover:text-[#111110] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Clean Client-Side Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#FDFCFA] border border-[#E2DFD9] rounded-2xl p-7 md:p-10">
              <h3 className="font-serif font-normal text-2xl tracking-[-0.015em] text-[#111110]">
                Start a conversation
              </h3>
              <p className="mt-2 text-sm text-[#6C6B66]">
                Write a quick note below to open a pre-filled email draft to{' '}
                <span className="text-[#111110] font-medium break-all">
                  {CONTACT_EMAIL}
                </span>
                .
              </p>

              <form onSubmit={handleComposeSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#3D3D3A] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (draftPrepared) setDraftPrepared(false);
                    }}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 text-sm bg-[#F7F6F3] text-[#111110] placeholder:text-[#8E8C85] border border-[#E2DFD9] rounded-md focus:border-[#111110] focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#3D3D3A] mb-2"
                  >
                    Your Email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 text-sm bg-[#F7F6F3] text-[#111110] placeholder:text-[#8E8C85] border border-[#E2DFD9] rounded-md focus:border-[#111110] focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3D3D3A] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageText}
                    onChange={(e) => {
                      setMessageText(e.target.value);
                      if (draftPrepared) setDraftPrepared(false);
                    }}
                    placeholder="Tell me about an idea, project, or opportunity you'd like to discuss."
                    className="w-full px-4 py-3 text-sm bg-[#F7F6F3] text-[#111110] placeholder:text-[#8E8C85] border border-[#E2DFD9] rounded-md focus:border-[#111110] focus:outline-none transition-colors duration-150 resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#111110] text-[#F7F6F3] rounded-md hover:bg-[#2A2A27] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Compose Email</span>
                    <Send className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>

                  {draftPrepared && (
                    <span className="text-xs font-medium text-[#1D4ED8]">
                      Email draft opened
                    </span>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
