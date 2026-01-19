
import { Easing } from 'react-native-reanimated';

/**
 * Motion System
 * Philosophy: Ceremonial, restrained, slow-medium duration.
 * No bounce, no confetti, no overshoot.
 */

export const DURATIONS = {
    fast: 200,   // Micro-interactions
    medium: 400, // Navigation, standard transitions
    slow: 700,   // Emphasis, modal reveals
    ceremonial: 1200, // Ranking reveals, status updates
} as const;

export const EASINGS = {
    // Smooth, linear-like but softer
    default: Easing.bezier(0.25, 0.1, 0.25, 1),
    // Decelerate for incoming UI
    out: Easing.out(Easing.cubic),
    // Accelerate for exiting UI
    in: Easing.in(Easing.cubic),
    // Specialized for "heavy" feel
    heavy: Easing.bezier(0.2, 0, 0.2, 1),
} as const;

export const ANIMATIONS = {
    fadeIn: {
        from: { opacity: 0 },
        to: { opacity: 1 },
        config: { duration: DURATIONS.medium, easing: EASINGS.default },
    },
    slideUp: {
        from: { transform: [{ translateY: 20 }], opacity: 0 },
        to: { transform: [{ translateY: 0 }], opacity: 1 },
        config: { duration: DURATIONS.medium, easing: EASINGS.out },
    }
} as const;
