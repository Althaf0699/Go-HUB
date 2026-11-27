import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LogOut } from 'lucide-react-native';
import { BrandLogo } from './BrandLogo';
import { COLORS, RADIUS } from '../../theme/tokens';

interface HeaderBarProps {
  variant?: 'light' | 'dark';
  roleLabel?: string;
  rightActionLabel?: string;
  onRightAction?: () => void;
  onLogoPress?: () => void;
  onLogout?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  variant = 'light',
  roleLabel,
  rightActionLabel,
  onRightAction,
  onLogoPress,
  onLogout,
}) => {
  const isDark = variant === 'dark';

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: isDark ? COLORS.slate[950] : COLORS.white,
          borderBottomColor: isDark ? COLORS.slate[800] : COLORS.slate[200],
        },
      ]}
    >
      <View style={styles.left}>
        <BrandLogo
          variant={isDark ? 'light' : 'dark'}
          size="sm"
          onPress={onLogoPress}
        />
        {roleLabel && (
          <View
            style={[
              styles.rolePill,
              isDark
                ? { backgroundColor: 'rgba(255,204,0,0.14)', borderColor: 'rgba(255,204,0,0.3)' }
                : { backgroundColor: COLORS.slate[100], borderColor: COLORS.slate[200] },
            ]}
          >
            <Text
              style={[
                styles.roleText,
                { color: isDark ? COLORS.brand.yellow : COLORS.slate[600] },
              ]}
            >
              {roleLabel}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.right}>
        {rightActionLabel && onRightAction && (
          <TouchableOpacity
            onPress={onRightAction}
            activeOpacity={0.8}
            style={[
              styles.actionBtn,
              isDark
                ? { backgroundColor: COLORS.slate[800], borderColor: COLORS.slate[700] }
                : { backgroundColor: COLORS.semantic.amber50, borderColor: COLORS.semantic.amber200 },
            ]}
          >
            <Text
              style={[
                styles.actionText,
                { color: isDark ? COLORS.slate[200] : COLORS.semantic.amber900 },
              ]}
            >
              {rightActionLabel}
            </Text>
          </TouchableOpacity>
        )}
        {onLogout && (
          <TouchableOpacity
            onPress={onLogout}
            style={[
              styles.iconBtn,
              { backgroundColor: isDark ? COLORS.slate[900] : COLORS.slate[100] },
            ]}
          >
            <LogOut size={16} color={isDark ? COLORS.slate[400] : COLORS.slate[600]} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  rolePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
  },
  roleText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 11,
    fontWeight: '700',
  },
  iconBtn: {
    padding: 8,
    borderRadius: RADIUS.md,
  },
});
