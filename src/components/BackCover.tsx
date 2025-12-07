import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { backCoverText } from '@/data/poems';
import { X } from 'lucide-react';

interface BackCoverProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackCover = ({ isOpen, onClose }: BackCoverProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      });
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.95, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.3, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      onComplete: onClose,
    });
  };

  if (!isOpen) return null;

  const paragraphs = backCoverText.split('\n\n');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm opacity-0"
        onClick={handleClose}
      />

      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border shadow-book paper-texture opacity-0"
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 md:p-12 lg:p-16" ref={contentRef}>
          {/* Header */}
          <div className="text-center mb-10">
            <p className="font-display text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4">
              Back Cover
            </p>
            <h2 className="enchant-logo text-2xl md:text-3xl text-foreground mb-4">
              Enchant
            </h2>
            <div className="gold-line w-16 mx-auto" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-base md:text-lg text-foreground/90 leading-relaxed text-center"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="font-display text-sm tracking-[0.1em] text-muted-foreground italic">
              "Words that linger like perfume."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
