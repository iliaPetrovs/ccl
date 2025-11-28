import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBubbleSimmer } from '../hooks/use-bubble-simmer';
import { cn } from '../utils/cn';

export interface BubbleState {
  mainText: string;
  subContent?: React.ReactNode;
  color: string;
}

export interface BubbleProps {
  // Single-state mode
  mainText?: string;
  subContent?: React.ReactNode;
  color?: string;

  // Multi-state mode (1-3 states)
  states?: [BubbleState] | [BubbleState, BubbleState] | [BubbleState, BubbleState, BubbleState];

  // Controlled single-state
  isActive?: boolean;
  onToggle?: (isActive: boolean) => void;

  // Controlled multi-state
  currentStateIndex?: number;
  onStateChange?: (stateIndex: number) => void;

  // Styling
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: { diameter: 60, fontSize: 14, subFontSize: 11 },
  md: { diameter: 100, fontSize: 18, subFontSize: 14 },
  lg: { diameter: 140, fontSize: 24, subFontSize: 19 },
};

export const Bubble = React.forwardRef<HTMLDivElement, BubbleProps>(
  (
    {
      mainText,
      subContent,
      color = 'hsl(var(--primary))',
      states,
      isActive: controlledIsActive,
      onToggle,
      currentStateIndex: controlledStateIndex,
      onStateChange,
      size = 'md',
      className,
    },
    ref
  ) => {
    const isMultiState = states && states.length > 1;
    const isControlled = controlledIsActive !== undefined || controlledStateIndex !== undefined;

    // Internal state for uncontrolled mode
    const [internalIsActive, setInternalIsActive] = React.useState(false);
    const [internalStateIndex, setInternalStateIndex] = React.useState(0);

    const isActive = isControlled
      ? isMultiState
        ? (controlledStateIndex ?? 0) >= 0
        : controlledIsActive ?? false
      : isMultiState
      ? internalStateIndex >= 0
      : internalIsActive;

    const currentStateIndex = isMultiState
      ? controlledStateIndex ?? internalStateIndex
      : 0;

    const sizing = sizeMap[size];
    const radius = sizing.diameter / 2;

    // Get current state data
    const getCurrentState = (): BubbleState => {
      if (states && states.length > 0) {
        return states[Math.min(currentStateIndex, states.length - 1)];
      }
      return {
        mainText: mainText ?? '',
        subContent,
        color,
      };
    };

    const currentState = isActive ? getCurrentState() : { mainText: mainText ?? '', subContent, color };

    // Simmer animation
    const blobPath = useBubbleSimmer(isActive, radius - 2);

    const handleClick = () => {
      if (isMultiState && states) {
        // Cycle through states
        const nextIndex = (currentStateIndex + 1) % states.length;

        if (isControlled) {
          onStateChange?.(nextIndex);
        } else {
          setInternalStateIndex(nextIndex);
        }
      } else {
        // Toggle on/off
        const nextActive = !isActive;

        if (isControlled) {
          onToggle?.(nextActive);
        } else {
          setInternalIsActive(nextActive);
        }
      }
    };

    const handleClose = (e: React.MouseEvent) => {
      e.stopPropagation();

      if (isControlled) {
        if (isMultiState) {
          onStateChange?.(-1);
        } else {
          onToggle?.(false);
        }
      } else {
        if (isMultiState) {
          setInternalStateIndex(-1);
        } else {
          setInternalIsActive(false);
        }
      }
    };

    return (
      <div
        ref={ref}
        className={cn('relative inline-block cursor-pointer select-none', className)}
        style={{
          width: sizing.diameter,
          height: sizing.diameter,
        }}
        onClick={handleClick}
      >
        {/* SVG Background with simmer effect */}
        <svg
          className="absolute inset-0"
          viewBox={`${-radius} ${-radius} ${sizing.diameter} ${sizing.diameter}`}
          style={{ overflow: 'visible' }}
        >
          <motion.path
            d={blobPath}
            fill={currentState.color}
            initial={{ opacity: 0.9 }}
            animate={{
              opacity: isActive ? 1 : 0.9,
            }}
            transition={{
              duration: 0.3,
            }}
          />
        </svg>

        {/* Content Layer */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          initial={{ scale: 1 }}
          animate={{
            scale: isActive ? [1, 1.05, 1] : 1,
          }}
          transition={{
            duration: 0.4,
            times: [0, 0.5, 1],
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${isActive}-${currentStateIndex}`}
              className="flex flex-col items-center justify-center gap-1"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="font-bold text-white text-center px-2"
                style={{ fontSize: sizing.fontSize }}
              >
                {currentState.mainText}
              </div>
              {currentState.subContent && (
                <div
                  className="text-white/70 text-center"
                  style={{ fontSize: sizing.subFontSize }}
                >
                  {currentState.subContent}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Close button (X) for multi-state when active */}
        <AnimatePresence>
          {isMultiState && isActive && (
            <motion.button
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-100 pointer-events-auto"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              aria-label="Close"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M2 2L10 10M10 2L2 10" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Bubble.displayName = 'Bubble';
