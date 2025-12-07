import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { poems } from '@/data/poems';
import { PoemPage } from './PoemPage';
import { TableOfContents } from './TableOfContents';
import { BackCover } from './BackCover';
import { ThemeToggle } from './ThemeToggle';
import { ChevronLeft, ChevronRight, Menu, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BookReaderProps {
  onExit: () => void;
}

export const BookReader = ({ onExit }: BookReaderProps) => {
  const [currentPoem, setCurrentPoem] = useState(0);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [isBackCoverOpen, setIsBackCoverOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  const navigateToPoem = useCallback((index: number) => {
    if (isTransitioning || index === currentPoem) return;
    if (index < 0 || index >= poems.length) return;

    setIsTransitioning(true);

    gsap.to(pageRef.current, {
      opacity: 0,
      x: index > currentPoem ? -50 : 50,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentPoem(index);
        gsap.fromTo(
          pageRef.current,
          { opacity: 0, x: index > currentPoem ? 50 : -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => setIsTransitioning(false),
          }
        );
      },
    });
  }, [currentPoem, isTransitioning]);

  const goNext = useCallback(() => {
    if (currentPoem < poems.length - 1) {
      navigateToPoem(currentPoem + 1);
    }
  }, [currentPoem, navigateToPoem]);

  const goPrev = useCallback(() => {
    if (currentPoem > 0) {
      navigateToPoem(currentPoem - 1);
    }
  }, [currentPoem, navigateToPoem]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTocOpen || isBackCoverOpen) return;
      
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        onExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isTocOpen, isBackCoverOpen, onExit]);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: 'power2.out' }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-background paper-texture overflow-hidden"
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-6">
        {/* Left - TOC button */}
        <button
          onClick={() => setIsTocOpen(true)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
          aria-label="Open table of contents"
        >
          <Menu className="w-5 h-5" />
          <span className="hidden md:inline font-display text-xs tracking-[0.15em] uppercase">
            Contents
          </span>
        </button>

        {/* Center - Logo */}
        <button
          onClick={onExit}
          className="enchant-logo text-lg md:text-xl text-foreground hover:text-primary transition-colors duration-300"
        >
          Enchant
        </button>

        {/* Right - Theme toggle */}
        <ThemeToggle />
      </header>

      {/* Main content */}
      <main className="h-full overflow-y-auto pt-20 pb-24">
        <div ref={pageRef}>
          <PoemPage
            poem={poems[currentPoem]}
            poemNumber={currentPoem + 1}
            totalPoems={poems.length}
          />
        </div>
      </main>

      {/* Navigation arrows */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-6 pointer-events-none">
        <button
          onClick={goPrev}
          disabled={currentPoem === 0 || isTransitioning}
          className={cn(
            "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 pointer-events-auto group",
            (currentPoem === 0 || isTransitioning) && "opacity-30 pointer-events-none"
          )}
          aria-label="Previous poem"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="hidden md:inline font-display text-xs tracking-[0.15em] uppercase">
            Previous
          </span>
        </button>

        {/* Center - Back cover button */}
        <button
          onClick={() => setIsBackCoverOpen(true)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 pointer-events-auto"
          aria-label="About the collection"
        >
          <BookOpen className="w-4 h-4" />
          <span className="hidden md:inline font-display text-xs tracking-[0.15em] uppercase">
            About
          </span>
        </button>

        <button
          onClick={goNext}
          disabled={currentPoem === poems.length - 1 || isTransitioning}
          className={cn(
            "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 pointer-events-auto group",
            (currentPoem === poems.length - 1 || isTransitioning) && "opacity-30 pointer-events-none"
          )}
          aria-label="Next poem"
        >
          <span className="hidden md:inline font-display text-xs tracking-[0.15em] uppercase">
            Turn the page
          </span>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Progress indicator */}
      <div className="fixed bottom-0 left-0 right-0 h-0.5 bg-border z-30">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${((currentPoem + 1) / poems.length) * 100}%` }}
        />
      </div>

      {/* Table of Contents */}
      <TableOfContents
        isOpen={isTocOpen}
        onClose={() => setIsTocOpen(false)}
        onSelectPoem={navigateToPoem}
        currentPoem={currentPoem}
      />

      {/* Back Cover */}
      <BackCover
        isOpen={isBackCoverOpen}
        onClose={() => setIsBackCoverOpen(false)}
      />
    </div>
  );
};
