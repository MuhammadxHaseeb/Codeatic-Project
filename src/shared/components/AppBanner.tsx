import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { AppText } from './AppText';
import { colors, type ColorToken } from '../theme/colors';
import { radius, spacing } from '../theme/spacing';

type Variant = 'info' | 'warning' | 'danger' | 'muted';

type Props = ViewProps & {
  variant?: Variant;
  children: ReactNode;
};

const VARIANTS: Record<Variant, { icon: string; background: ColorToken; border: ColorToken }> = {
  info: { icon: 'i', background: 'custom', border: 'action_border' },
  warning: { icon: '!', background: 'warning_bg', border: 'warning_border' },
  danger: { icon: '!', background: 'danger_bg', border: 'danger' },
  muted: { icon: 'i', background: 'screen', border: 'divider' },
};

export function AppBanner({ variant = 'muted', children, style, ...rest }: Props) {
  const { icon, background, border } = VARIANTS[variant];
  const textColor: ColorToken = variant === 'muted' ? 'text_secondary' : 'text_primary';

  return (
    <View
      {...rest}
      style={[
        styles.base,
        { backgroundColor: colors[background], borderColor: colors[border] },
        style,
      ]}
    >
      <AppText preset="label_caps" color={textColor} style={styles.icon}>
        {icon}
      </AppText>
      <AppText preset="caption_regular" color={textColor} style={styles.text}>
        {children}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  icon: {
    width: 16,
    textAlign: 'center',
  },
  text: {
    flex: 1,
  },
});
