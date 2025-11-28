import { useEffect, useState } from 'react';

interface SimmerPoint {
  angle: number;
  baseRadius: number;
  noiseOffset: number;
  speed: number;
}

export function useBubbleSimmer(isActive: boolean, radius: number = 50) {
  const [time, setTime] = useState(0);
  const [points] = useState<SimmerPoint[]>(() => {
    // Generate 14 points around the circle
    const numPoints = 14;
    return Array.from({ length: numPoints }, (_, i) => ({
      angle: (i / numPoints) * Math.PI * 2,
      baseRadius: radius,
      noiseOffset: Math.random() * 100,
      speed: 0.8 + Math.random() * 0.4, // 0.8-1.2 speed variance
    }));
  });

  useEffect(() => {
    let animationId: number;
    let lastTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      setTime((t) => t + delta);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Generate SVG path
  const generatePath = (): string => {
    // Amplitude changes based on active state
    const amplitude = isActive ? 4 : 10;
    const frequency = isActive ? 0.3 : 0.5; // Slower when active

    const pathPoints = points.map((point) => {
      // Calculate noise using sine waves
      const noise =
        Math.sin(time * frequency * point.speed + point.noiseOffset) * amplitude;

      const r = point.baseRadius + noise;
      const x = r * Math.cos(point.angle);
      const y = r * Math.sin(point.angle);

      return { x, y };
    });

    // Create smooth curved path using quadratic curves
    if (pathPoints.length === 0) return '';

    let path = `M ${pathPoints[0].x} ${pathPoints[0].y}`;

    for (let i = 0; i < pathPoints.length; i++) {
      const current = pathPoints[i];
      const next = pathPoints[(i + 1) % pathPoints.length];

      // Control point is midway between current and next
      const cx = (current.x + next.x) / 2;
      const cy = (current.y + next.y) / 2;

      path += ` Q ${current.x} ${current.y}, ${cx} ${cy}`;
    }

    // Close the path smoothly
    const first = pathPoints[0];
    const last = pathPoints[pathPoints.length - 1];
    const cx = (last.x + first.x) / 2;
    const cy = (last.y + first.y) / 2;
    path += ` Q ${last.x} ${last.y}, ${cx} ${cy}`;
    path += ' Z';

    return path;
  };

  return generatePath();
}
