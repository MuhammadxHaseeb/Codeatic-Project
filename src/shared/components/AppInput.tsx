import { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { AppText } from '../components/AppText';
import { colors } from '../theme/colors';
import { layout, radius, spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

type Props = Omit<TextInputProps, 'style'> & {
  label?: string;
  error?: string;
  hint?: string;
  secure?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

export const AppInput = forwardRef<TextInput, Props>(function AppInput(
  { label, error, hint, secure = false, containerStyle, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const hasError = Boolean(error);

  return (
    <View style={containerStyle}>
      {label ? (
        <AppText preset="label_caps" color="text_secondary" style={styles.label}>
          {label}
        </AppText>
      ) : null}

      <View
        style={[
          styles.field,
          focused && styles.fieldFocused,
          hasError && styles.fieldError,
        ]}
      >
        <TextInput
          {...rest}
          ref={ref}
          style={styles.input}
          secureTextEntry={secure && !revealed}
          placeholderTextColor={colors.text_hint}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
        //   accessibilityInvalid={hasError}
        />

        {secure ? (
          <Pressable
            onPress={() => setRevealed((v) => !v)}
            hitSlop={spacing.md}
            accessibilityRole="button"
            accessibilityLabel={revealed ? 'Hide password' : 'Show password'}
          >
            <AppText preset="label_caps" color="text_secondary">
              {revealed ? 'Hide' : 'Show'}
            </AppText>
          </Pressable>
        ) : null}
      </View>

      {hasError ? (
        <AppText preset="caption_regular" color="danger" style={styles.message}>
          {error}
        </AppText>
      ) : hint ? (
        <AppText preset="caption_regular" color="text_secondary" style={styles.message}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing.xs,
  },
  field: {
    height: layout.field_height,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.input_border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  fieldFocused: {
    borderColor: colors.input_border_focus,
  },
  fieldError: {
    borderColor: colors.danger,
    backgroundColor: colors.danger_bg,
  },
  input: {
    flex: 1,
    ...typography.body_regular,
    color: colors.text_primary,
    padding: 0,
  },
  message: {
    marginTop: spacing.xs,
  },
});