import { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  className?: string;
}

export default function Typewriter({ text, className = '' }: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(text.slice(0, index + 1));
        setIndex(index + 1);
        if (index === text.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(text.slice(0, index));
        setIndex(index - 1);
        if (index === 0) {
          setIsDeleting(false);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [text, index, isDeleting]);

  return (
    <span 
      className={`typewriter ${className}`}
      data-testid="text-typewriter"
    >
      {displayText}
    </span>
  );
}
