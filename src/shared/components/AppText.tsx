import type { ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from 'react-native';

import { colors, type ColorToken } from '../theme/colors';
import { typography, type TextPreset } from '../theme/typography';

export type { TextPreset };

type Props = TextProps & {
  children: ReactNode;
  preset?: TextPreset;
  color?: ColorToken;
  style?: StyleProp<TextStyle>;
};

export function AppText({
  children,
  preset = 'body_regular',
  color = 'text_primary',
  style,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[styles.base, typography[preset], { color: colors[color] }, style]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});