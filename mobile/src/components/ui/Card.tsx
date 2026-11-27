import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS, RADIUS, SHADOWS } from '../../theme/tokens';

interface CardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'highlight';
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'light',
  style,
  noPadding = false,
}) => {
  const variantStyle: ViewStyle =
    variant === 'dark'
      ? {
          backgroundColor: COLORS.slate[950],
          borderColor: COLORS.slate[800],
        }
      : variant === 'highlight'
        ? {
            backgroundColor: COLORS.slate[950],
            borderColor: COLORS.brand.yellow,
            borderWidth: 2,
          }
        : {
            backgroundColor: COLORS.white,
            borderColor: COLORS.slate[200],
          };

  return (
    <View
      style={[
        styles.card,
        variantStyle,
        !noPadding && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    ...SHADOWS.card,
  },
  padded: {
    padding: 16,
  },
});
