import { useEffect } from 'react';

export default function RainAnimation() {
  useEffect(() => {
    const rainContainer = document.querySelector('.rain-container');
    if (!rainContainer) return;

    const numberOfDrops = 100;

    // Clear existing drops
    rainContainer.innerHTML = '';

    for (let i = 0; i < numberOfDrops; i++) {
      const drop = document.createElement('div');
      drop.className = 'rain-drop';
      drop.style.left = Math.random() * 100 + '%';
      drop.style.animationDuration = (Math.random() * 1 + 0.5) + 's';
      drop.style.animationDelay = Math.random() * 2 + 's';
      rainContainer.appendChild(drop);
    }

    return () => {
      if (rainContainer) {
        rainContainer.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="rain-container fixed top-0 left-0 w-full h-full pointer-events-none z-[1]" />
  );
}
