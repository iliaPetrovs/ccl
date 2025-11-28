import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, type ButtonProps } from '../primitives/button';
import { useDripEffect } from '../hooks/use-drip-effect';

export interface DripButtonProps extends ButtonProps {
  dripColor?: string;
}

const DripButton = React.forwardRef<HTMLButtonElement, DripButtonProps>(
  ({ children, dripColor = 'rgba(255, 255, 255, 0.5)', className, ...props }, ref) => {
    const { drips, isHovering, handleMouseEnter, handleMouseLeave } = useDripEffect();

    return (
      <Button
        ref={ref}
        className={`relative overflow-visible ${className || ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}

        {/* Blood drip effect from bottom edge */}
        <AnimatePresence>
          {drips.map((drip) => (
            <motion.span
              key={drip.id}
              className="absolute pointer-events-none"
              style={{
                left: `${drip.x}%`,
                bottom: 0,
                width: drip.width,
                height: drip.height,
                backgroundColor: dripColor,
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', // Teardrop shape
                transformOrigin: 'top center',
              }}
              initial={{
                y: 0,
                opacity: 0,
                scaleY: 0,
              }}
              animate={isHovering ? {
                y: 40,
                opacity: [0, 1, 1, 0],
                scaleY: [0, 1, 1, 0.8],
              } : {
                y: 0,
                opacity: 0,
                scaleY: 0,
              }}
              exit={{
                y: 0,
                opacity: 0,
                scaleY: 0,
              }}
              transition={{
                duration: 0.8,
                delay: drip.delay,
                ease: [0.4, 0, 0.6, 1], // Gravity-like easing
              }}
            />
          ))}
        </AnimatePresence>
      </Button>
    );
  }
);

DripButton.displayName = 'DripButton';

export { DripButton };
