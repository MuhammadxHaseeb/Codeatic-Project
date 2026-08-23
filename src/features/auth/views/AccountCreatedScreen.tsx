import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '../../../shared/components/AppButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { colors } from '../../../shared/theme/colors';
import { radius, spacing } from '../../../shared/theme/spacing';

export default function AccountCreatedScreen() {
  const router = useRouter();

  return (
    <AppScreen
      footer={
        <>
          <AppButton
            label="Add my property"
            // @ts-expect-error - property feature not built yet
            onPress={() => router.replace('/property/new')}
          />
          <AppButton
            variant="secondary"
            label="Later"
            onPress={() => router.replace('/')}
            style={styles.later}
          />
        </>
      }
    >
      <View style={styles.mark} accessibilityElementsHidden importantForAccessibility="no">
        <AppText preset="caption_regular" color="text_hint">
          CONFIRMATION MARK
        </AppText>
      </View>

      <AppText preset="title_bold" style={styles.headline}>
        You are set up.
      </AppText>

      <AppText preset="body_regular" color="text_secondary">
        Next: add the property you are moving into. It takes about a minute.
      </AppText>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  mark: {
    aspectRatio: 16 / 9,
    backgroundColor: colors.placeholder_block,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  headline: { marginTop: spacing.xl, marginBottom: spacing.sm },
  later: { marginTop: spacing.sm },
});