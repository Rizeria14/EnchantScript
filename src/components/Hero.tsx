import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ThemeToggle } from './ThemeToggle';
import { BackCover } from './BackCover';

interface HeroProps {
  onEnter: () => void;
}

export const Hero = ({ onEnter }: HeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLButtonElement>(null);

  const [isBackCoverOpen, setIsBackCoverOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 40, letterSpacing: '0.5em' },
        { opacity: 1, y: 0, letterSpacing: '0.3em', duration: 1.2 }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          copyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          aboutRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.5'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: onEnter,
    });
  };

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 flex flex-col items-center justify-center bg-background paper-texture z-50"
      >
        {/* Theme Toggle */}
        <div className="absolute top-8 right-8">
          <ThemeToggle />
        </div>

        {/* Decorative corners */}
        <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-border opacity-30" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-border opacity-30" />

        <div className="text-center px-8 max-w-2xl">
          <h1
            ref={logoRef}
            className="enchant-logo text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 opacity-0"
          >
            Enchant
          </h1>

          <div ref={lineRef} className="gold-line w-24 mx-auto mb-6 opacity-0" />

          <p
            ref={subtitleRef}
            className="font-display text-lg md:text-xl tracking-[0.15em] text-muted-foreground mb-8 opacity-0"
          >
            A Collection of Poems
          </p>

          <p
            ref={copyRef}
            className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-12 max-w-lg mx-auto opacity-0 italic"
          >
            "Poems for the souls that dream with open eyes."
          </p>

          {/* Enter Button */}
          <button
            ref={buttonRef}
            onClick={handleEnter}
            className="group relative font-display text-sm tracking-[0.2em] uppercase text-foreground px-10 py-4 border border-border hover:border-primary transition-all duration-500 opacity-0 overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-primary-foreground transition-colors duration-500">
              Enter the Collection
            </span>
            <div className="absolute inset-0 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>
        </div>

        {/* Bottom About Button */}
        <button
          ref={aboutRef}
          onClick={() => setIsBackCoverOpen(true)}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 opacity-0"
        >
          About the Collection
        </button>
      </div>

      {/* About / Back Cover Modal */}
      <BackCover isOpen={isBackCoverOpen} onClose={() => setIsBackCoverOpen(false)} />
    </>
  );
};
