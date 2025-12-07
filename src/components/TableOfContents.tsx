import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { poems } from '@/data/poems';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TableOfContentsProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPoem: (index: number) => void;
  currentPoem: number;
}

export const TableOfContents = ({
  isOpen,
  onClose,
  onSelectPoem,
  currentPoem,
}: TableOfContentsProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLButtonElement[]>([]);

  useEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.fromTo(
        panelRef.current,
        { x: '-100%' },
        { x: '0%', duration: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        itemsRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.05,
          delay: 0.2,
          ease: 'power2.out',
        }
      );
    }
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(panelRef.current, {
      x: '-100%',
      duration: 0.4,
      ease: 'power3.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      onComplete: onClose,
    });
  };

  const handleSelectPoem = (index: number) => {
    gsap.to(panelRef.current, {
      x: '-100%',
      duration: 0.4,
      ease: 'power3.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      onComplete: () => {
        onClose();
        onSelectPoem(index);
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-foreground/10 backdrop-blur-sm opacity-0"
        onClick={handleClose}
      />

      <div
        ref={panelRef}
        className="absolute left-0 top-0 h-full w-full max-w-md bg-card border-r border-border shadow-book paper-texture"
      >
        <div className="h-full flex flex-col p-8 md:p-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-2xl tracking-wide text-foreground">
                Contents
              </h2>
              <div className="gold-line w-12 mt-3" />
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Poem List */}
          <nav className="flex-1 overflow-y-auto">
            <ul className="space-y-1">
              {poems.map((poem, index) => (
                <li key={poem.id}>
                  <button
                    ref={(el) => {
                      if (el) itemsRef.current[index] = el;
                    }}
                    onClick={() => handleSelectPoem(index)}
                    className={cn(
                      "w-full text-left py-4 px-4 -mx-4 transition-all duration-300 group",
                      currentPoem === index
                        ? "bg-muted"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <span className="font-display text-xs tracking-[0.15em] text-muted-foreground block mb-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        "font-display text-base md:text-lg tracking-wide block transition-colors",
                        currentPoem === index
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {poem.title}
                    </span>
                    <div
                      className={cn(
                        "h-px bg-primary mt-3 transition-all duration-300",
                        currentPoem === index
                          ? "w-full opacity-100"
                          : "w-0 opacity-0 group-hover:w-8 group-hover:opacity-50"
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="pt-8 border-t border-border mt-8">
            <p className="font-display text-xs tracking-[0.15em] text-muted-foreground uppercase">
              Enchant — A Collection of Poems
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
