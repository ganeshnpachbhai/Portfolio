import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowRight, Github, Linkedin, Send, Clock, MapPin, Sparkles, ExternalLink, FileDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from '../components/Button';
import EditorialBadge from '../components/EditorialBadge';

export default function ContactSection({ onOpenContact }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    'Inquiry for Ganesh Pachbhai - Full Stack Developer'
  )}&body=${encodeURIComponent(
    'Hello Ganesh,\n\nI reviewed your portfolio and would like to connect regarding an opportunity...\n\nBest regards,'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-36 bg-ivory dark:bg-earthDark-bg relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Editorial Billboard Box */}
        <div className="bg-sand/70 dark:bg-earthDark-surface border-2 border-forest dark:border-earthDark-accent rounded-sm p-8 sm:p-12 lg:p-16 shadow-plate dark:shadow-plate-dark relative overflow-hidden">
          {/* Top Stamp */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-charcoal/20 dark:border-earthDark-border font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-terracotta animate-ping" />
              <span className="font-bold uppercase tracking-wider text-forest dark:text-earthDark-accent">
                COMMUNICATION DISPATCH // DIRECT INBOX
              </span>
            </div>
            <EditorialBadge variant="terracotta" size="sm">
              RESPONSE WITHIN 24 HOURS
            </EditorialBadge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading & Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-forest/70 dark:text-earthDark-accent/80 font-semibold block">
                LET'S BUILD SOMETHING RELIABLE TOGETHER
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal dark:text-earthDark-text leading-tight">
                Have a project in mind? <br />
                <span className="text-forest dark:text-earthDark-accent italic underline decoration-mustard dark:decoration-earthDark-mustard decoration-2">
                  Let's connect.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans max-w-xl">
                I am actively seeking opportunities as a Python / Django Full Stack Developer. Whether you are hiring for an engineering role, developing an MVP, or looking for a collaborative contributor, feel free to reach out.
              </p>

              {/* Direct Email Display & Copy Action */}
              <div className="pt-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-charcoal/60 dark:text-earthDark-muted mb-2">
                  Official Contact Address:
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border px-4 py-3 rounded-sm font-mono text-sm sm:text-base font-bold text-charcoal dark:text-earthDark-text select-all shadow-xs">
                    {siteConfig.email}
                  </div>

                  <Button
                    onClick={handleCopyEmail}
                    variant="secondary"
                    size="md"
                    icon={copied ? Check : Copy}
                    className="font-mono text-xs"
                  >
                    {copied ? 'Copied to Clipboard!' : 'Copy Email'}
                  </Button>
                </div>
              </div>

              {/* Quick Resume Link in Contact Section */}
              <div className="pt-2 flex items-center gap-3 font-mono text-xs">
                <span className="text-charcoal/60 dark:text-earthDark-muted">Official Credentials:</span>
                <a
                  href={siteConfig.resumeUrl}
                  download="Ganesh_Pachbhai_Resume.pdf"
                  className="text-forest dark:text-earthDark-accent hover:underline font-semibold flex items-center gap-1"
                >
                  <FileDown className="w-3.5 h-3.5 text-terracotta" /> Download Resume PDF
                </a>
                <span className="text-charcoal/30 dark:text-earthDark-border">•</span>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal/70 dark:text-earthDark-muted hover:text-forest dark:hover:text-earthDark-accent hover:underline flex items-center gap-1"
                >
                  View in Tab <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Right Column: Interaction Card & Quick Mailto */}
            <div className="lg:col-span-5 bg-ivory dark:bg-earthDark-card border border-charcoal/20 dark:border-earthDark-border p-6 sm:p-8 rounded-sm shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-charcoal/15 dark:border-earthDark-border font-mono text-xs text-charcoal/70 dark:text-earthDark-muted">
                <span className="font-bold text-forest dark:text-earthDark-accent uppercase">DIRECT DISPATCH</span>
                <span>MAILTO PROTOCOL</span>
              </div>

              <p className="text-xs text-charcoal-muted dark:text-earthDark-muted leading-relaxed font-sans">
                Click below to launch your default email client with a pre-formatted message or use our interactive inquiry helper.
              </p>

              <div className="space-y-3">
                <Button
                  href={mailtoLink}
                  variant="terracotta"
                  size="lg"
                  icon={Mail}
                  className="w-full justify-center font-mono text-xs sm:text-sm"
                >
                  Send Email (mailto)
                </Button>

                <Button
                  onClick={onOpenContact}
                  variant="forestOutline"
                  size="md"
                  icon={Send}
                  className="w-full justify-center font-mono text-xs"
                >
                  Configure Message Brief
                </Button>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-charcoal/15 dark:border-earthDark-border space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-charcoal/60 dark:text-earthDark-muted">
                  Or Connect on Platforms:
                </span>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-sand/40 dark:bg-earthDark-surface hover:bg-sand dark:hover:bg-earthDark-surface/80 border border-charcoal/15 dark:border-earthDark-border rounded-sm flex items-center justify-center gap-2 text-charcoal dark:text-earthDark-text hover:text-forest dark:hover:text-earthDark-accent transition-colors"
                  >
                    <Github className="w-4 h-4 text-forest dark:text-earthDark-accent" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-sand/40 dark:bg-earthDark-surface hover:bg-sand dark:hover:bg-earthDark-surface/80 border border-charcoal/15 dark:border-earthDark-border rounded-sm flex items-center justify-center gap-2 text-charcoal dark:text-earthDark-text hover:text-forest dark:hover:text-earthDark-accent transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-terracotta" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
