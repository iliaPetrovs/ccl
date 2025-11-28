import { useState, useCallback } from 'react';

interface DripPoint {
  id: number;
  x: number; // Percentage of button width (0-100)
  width: number;
  height: number;
  delay: number;
}

export function useDripEffect() {
  const [drips, setDrips] = useState<DripPoint[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);

    // Generate 4-6 drips at random positions along bottom edge
    const numDrips = Math.floor(Math.random() * 3) + 4; // 4-6 drips
    const newDrips: DripPoint[] = [];

    for (let i = 0; i < numDrips; i++) {
      newDrips.push({
        id: Date.now() + i,
        x: Math.random() * 90 + 5, // 5% to 95% to avoid edges
        width: Math.random() * 6 + 6, // 6-12px
        height: Math.random() * 10 + 15, // 15-25px
        delay: Math.random() * 0.2, // 0-0.2s stagger
      });
    }

    setDrips(newDrips);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setDrips([]);
  }, []);

  return { drips, isHovering, handleMouseEnter, handleMouseLeave };
}
