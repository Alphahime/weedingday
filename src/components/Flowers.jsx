import { useMemo } from 'react';
import './Flowers.css';

// Palette de pétales (beige, doré, marron clair, rose poudré)
const PETAL_COLORS = [
  '#F5EFE6',
  '#E8DCCA',
  '#C9A961',
  '#E0C88A',
  '#D9C7AC',
  '#F2D7D5',
  '#E8C4C0',
];

// Formes de pétales en SVG (path)
const PETAL_SHAPES = [
  // Pétale arrondi
  'M12 2 C18 6, 22 12, 12 22 C2 12, 6 6, 12 2 Z',
  // Pétale allongé
  'M12 1 C16 8, 16 16, 12 23 C8 16, 8 8, 12 1 Z',
  // Pétale en cœur
  'M12 4 C15 1, 20 3, 20 8 C20 14, 12 22, 12 22 C12 22, 4 14, 4 8 C4 3, 9 1, 12 4 Z',
  // Pétale ovale
  'M12 2 C19 2, 22 10, 12 22 C2 10, 5 2, 12 2 Z',
];

export default function Flowers() {
  // Génère les pétales une seule fois (mémoïsé)
  const petals = useMemo(() => {
    const count = 28; // nombre de pétales
    return Array.from({ length: count }).map((_, i) => {
      const size = 10 + Math.random() * 18;          // 10 → 28px
      const left = Math.random() * 100;               // 0 → 100%
      const delay = Math.random() * 4;                // 0 → 4s
      const duration = 6 + Math.random() * 6;         // 6 → 12s
      const rotate = Math.random() * 360;             // rotation initiale
      const drift = (Math.random() - 0.5) * 120;      // dérive horizontale
      const color = PETAL_COLORS[i % PETAL_COLORS.length];
      const shape = PETAL_SHAPES[i % PETAL_SHAPES.length];
      const opacity = 0.6 + Math.random() * 0.4;      // 0.6 → 1

      return {
        id: i,
        size,
        left,
        delay,
        duration,
        rotate,
        drift,
        color,
        shape,
        opacity,
      };
    });
  }, []);

  return (
    <div className="flowers" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="flowers__petal"
          style={{
            '--petal-size': `${p.size}px`,
            '--petal-left': `${p.left}%`,
            '--petal-delay': `${p.delay}s`,
            '--petal-duration': `${p.duration}s`,
            '--petal-rotate': `${p.rotate}deg`,
            '--petal-drift': `${p.drift}px`,
            '--petal-opacity': p.opacity,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="100%"
            height="100%"
            fill={p.color}
          >
            <path d={p.shape} />
          </svg>
        </div>
      ))}
    </div>
  );
}