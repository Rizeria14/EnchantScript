import { useState } from 'react';
import { Hero } from '@/components/Hero';
import { BookReader } from '@/components/BookReader';

const Index = () => {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <>
      {!hasEntered && <Hero onEnter={() => setHasEntered(true)} />}
      {hasEntered && <BookReader onExit={() => setHasEntered(false)} />}
    </>
  );
};

export default Index;
