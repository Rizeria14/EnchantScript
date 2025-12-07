import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'mystical' | 'dark' | 'minimal';

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('mystical', 'dark', 'minimal');
    if (theme !== 'light') {
      root.classList.add(theme);
    }
  }, [theme]);

  const themes: { value: Theme; label: string }[] = [
    { value: 'light', label: 'Cream' },
    { value: 'mystical', label: 'Mystical' },
    { value: 'dark', label: 'Dark' },
    { value: 'minimal', label: 'Minimal' },
  ];

  return (
    <div className={cn("relative", className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="font-display text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
      >
        Theme
      </button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute right-0 top-full mt-2 z-50 bg-card border border-border rounded-sm shadow-soft p-2 min-w-[120px]">
            {themes.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  setTheme(t.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "block w-full text-left px-3 py-2 text-sm font-display tracking-wider transition-colors duration-200 rounded-sm",
                  theme === t.value 
                    ? "text-foreground bg-muted" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
