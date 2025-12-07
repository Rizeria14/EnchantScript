import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Poem } from '@/data/poems';

interface PoemPageProps {
  poem: Poem;
  poemNumber: number;
  totalPoems: number;
}

export const PoemPage = ({ poem, poemNumber, totalPoems }: PoemPageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        numberRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.2'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          contentRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.3'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [poem.id]);

  const stanzas = poem.content.split('\n\n');

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full flex flex-col items-center justify-start py-16 md:py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-3xl">
        {/* Poem number */}
        <span
          ref={numberRef}
          className="block font-display text-xs tracking-[0.2em] text-muted-foreground/60 mb-8 opacity-0"
        >
          {String(poemNumber).padStart(2, '0')} / {String(totalPoems).padStart(2, '0')}
        </span>

        {/* Title */}
        <h1
          ref={titleRef}
          className="poem-title text-foreground mb-6 text-center md:text-left opacity-0"
        >
          {poem.title}
        </h1>

        {/* Gold line */}
        <div
          ref={lineRef}
          className="gold-line w-16 mb-12 opacity-0"
        />

        {/* Poem content */}
        <div ref={contentRef} className="opacity-0">
          {stanzas.map((stanza, index) => (
            <p
              key={index}
              className="poem-body text-foreground/90 mb-8 last:mb-0 whitespace-pre-line"
            >
              {stanza}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
