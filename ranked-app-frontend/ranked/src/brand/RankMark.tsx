
import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { COLORS } from './theme';

interface RankMarkProps {
    size?: number;
    color?: string;
    opacity?: number;
}

/**
 * RankMark
 * The abstract sigil. Vertical rank mark. No letters.
 */
export const RankMark: React.FC<RankMarkProps> = ({
    size = 32,
    color = COLORS.textPrimary,
    opacity = 1
}) => {
    return (
        <View style={{ width: size, height: size, opacity, justifyContent: 'center', alignItems: 'center' }}>
            <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
                {/* Central Vertical Pillar - The Core Status */}
                <Rect x="14" y="2" width="4" height="28" fill={color} />

                {/* Crossing Tier Bar - Evaluating Level */}
                <Rect x="8" y="10" width="16" height="4" fill={color} />

                {/* Lower Base Block - Foundation */}
                <Rect x="10" y="26" width="12" height="2" fill={color} fillOpacity={0.6} />
            </Svg>
        </View>
    );
};
