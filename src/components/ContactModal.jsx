import React, { useState } from 'react';
import { X, Mail, Copy, Check, ExternalLink, Send, MessageSquare, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from './Button';
import EditorialBadge from './EditorialBadge';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [subjectOption, setSubjectOption] = useState('Full Stack Opportunity');
  const [userMessage, setUserMessage] = useState('');
  const [userName, setUserName] = useState('');

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const subjectPresets = [
    'Full Stack Opportunity',
    'Django / Python Role',
    'Project Collaboration',
    'Technical Discussion'
  ];

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(`[Inquiry via Portfolio] ${subjectOption} - ${userName || 'Recruiter/Client'}`);
    const body = encodeURIComponent(
      `Hello Ganesh,\n\n${userMessage || 'I reviewed your portfolio and would like to discuss an opportunity regarding ' + subjectOption + '.'}\n\nBest regards,\n${userName || 'Your Name'}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/70 dark:bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-ivory dark:bg-earthDark-surface border-2 border-forest dark:border-earthDark-accent w-full max-w-xl rounded-sm shadow-plate-terracotta dark:shadow-editorial-lg-dark overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        {/* Modal Top Header Bar */}
        <div className="bg-forest dark:bg-earthDark-card text-ivory px-6 py-4 flex items-center justify-between border-b border-forest-light dark:border-earthDark-border">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-mustard" />
            <span className="font-mono text-xs uppercase tracking-widest text-mustard">
              DISPATCH TERMINAL // CONNECT
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-sm text-ivory/80 hover:text-ivory hover:bg-forest-light dark:hover:bg-earthDark-surface transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <h2 id="contact-modal-title" className="font-serif text-2xl sm:text-3xl font-bold text-charcoal dark:text-earthDark-text">
              Have a project or role in mind?
            </h2>
            <p className="text-sm text-charcoal-muted dark:text-earthDark-muted mt-1 font-sans">
              Connect directly with Ganesh Pachbhai for Python Full Stack opportunities, software roles, or web projects.
            </p>
          </div>

          {/* Quick Copy Contact Card */}
          <div className="bg-sand/60 dark:bg-earthDark-card p-4 rounded-sm border border-charcoal/15 dark:border-earthDark-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-forest dark:text-earthDark-accent font-semibold">
                Direct Email Inbox
              </span>
              <span className="font-mono text-sm font-bold text-charcoal dark:text-earthDark-text select-all">
                {siteConfig.email}
              </span>
              <div className="flex items-center gap-3 mt-1 text-xs text-charcoal/70 dark:text-earthDark-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-terracotta" /> {siteConfig.location}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-forest dark:text-earthDark-accent" /> {siteConfig.phone}
                </span>
              </div>
            </div>

            <Button
              onClick={handleCopyEmail}
              variant="secondary"
              size="sm"
              icon={copied ? Check : Copy}
              className="shrink-0 font-mono text-xs"
            >
              {copied ? 'Copied!' : 'Copy Email'}
            </Button>
          </div>

          {/* Subject Options Selector */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-charcoal/70 dark:text-earthDark-muted mb-2">
              Select Discussion Subject:
            </label>
            <div className="flex flex-wrap gap-2">
              {subjectPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSubjectOption(preset)}
                  className={`font-mono text-xs px-3 py-1.5 rounded-sm border transition-all cursor-pointer ${
                    subjectOption === preset
                      ? 'bg-forest dark:bg-earthDark-accent text-ivory dark:text-earthDark-bg border-forest dark:border-earthDark-accent shadow-xs font-semibold'
                      : 'bg-ivory dark:bg-earthDark-card border-charcoal/20 dark:border-earthDark-border text-charcoal/80 dark:text-earthDark-muted hover:bg-sand dark:hover:bg-earthDark-surface'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Name & Note Inputs for Pre-filling Mailto */}
          <div className="space-y-3">
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-charcoal/70 dark:text-earthDark-muted mb-1">
                Your Name / Organization:
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g. Alex (Engineering Recruiter)"
                className="w-full font-sans text-sm p-2.5 bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border rounded-sm focus:outline-none focus:ring-1 focus:ring-forest dark:focus:ring-earthDark-accent text-charcoal dark:text-earthDark-text placeholder:text-charcoal/40 dark:placeholder:text-earthDark-muted/50"
              />
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-charcoal/70 dark:text-earthDark-muted mb-1">
                Message Brief (Pre-fills in your email client):
              </label>
              <textarea
                rows={3}
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Briefly describe your team, role scope, or project timeline..."
                className="w-full font-sans text-sm p-2.5 bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border rounded-sm focus:outline-none focus:ring-1 focus:ring-forest dark:focus:ring-earthDark-accent text-charcoal dark:text-earthDark-text placeholder:text-charcoal/40 dark:placeholder:text-earthDark-muted/50 resize-none"
              />
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-charcoal/15 dark:border-earthDark-border">
            <span className="text-xs font-mono text-charcoal/60 dark:text-earthDark-muted text-center sm:text-left">
              Launches your native email client directly. No messages lost.
            </span>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                onClick={onClose}
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-none justify-center"
              >
                Close
              </Button>

              <Button
                href={buildMailtoUrl()}
                variant="terracotta"
                size="sm"
                icon={Send}
                className="flex-1 sm:flex-none justify-center font-mono"
              >
                Draft Email (mailto)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
