import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from '../components/AppText';
import { colors } from '../theme/colors';
import { layout, radius, spacing } from '../theme/spacing';

type Variant = 'primary' | 'secondary' | 'social';

type Props = Omit<PressableProps, 'style'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  ...rest
}: Props) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        variants[variant].container,
        pressed && !isDisabled && variants[variant].pressed,
        isDisabled && variants[variant].disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? colors.text_on_action : colors.action} />
      ) : (
        <AppText
          preset="button_semibold"
          color={isDisabled ? 'text_hint' : variants[variant].labelColor}
        >
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: layout.button_height,
    minHeight: layout.min_touch_target,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
  },
});

const variants = {
  primary: {
    container: { backgroundColor: colors.action },
    pressed: { backgroundColor: colors.action_pressed },
    disabled: { backgroundColor: colors.action_disabled },
    labelColor: 'text_on_action',
  },
  social: {
    container: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.action_border,
    },
    pressed: { backgroundColor: colors.custom ?? colors.screen },
    disabled: { borderColor: colors.action_disabled },
    labelColor: 'text_link',
  },
  secondary: {
    container: { backgroundColor: 'transparent' },
    pressed: { opacity: 0.6 },
    disabled: {},
    labelColor: 'text_secondary',
  },
} as const;