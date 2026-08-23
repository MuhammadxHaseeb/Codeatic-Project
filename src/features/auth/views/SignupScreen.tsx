import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppBanner } from '../../../shared/components/AppBanner';
import { AppButton } from '../../../shared/components/AppButton';
import { AppInput } from '../../../shared/components/AppInput';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { useSignupViewModel } from '../viewmodels/useSignupViewModel';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';

export default function SignupScreen() {
  const router = useRouter();
  const vm = useSignupViewModel();

  const onCreateAccount = async () => {
    const result = await vm.submit();

    if (result.outcome === 'created') {
      router.replace('/account-created');
    } else if (result.outcome === 'duplicate_email') {
      router.push({ pathname: '/login', params: { email: result.email } });
    }
  };

  return (
    <AppScreen scroll>
      <AppText preset="body_regular" color="text_secondary">
        You will need this to get your record back if you change or lose your phone.
      </AppText>

      <View style={styles.social}>
        <AppButton variant="social" label="Continue with Apple" disabled />
        <AppButton variant="social" label="Continue with Google" disabled />
      </View>

      <View style={styles.divider}>
        <View style={styles.rule} />
        <AppText preset="label_caps" color="text_hint" style={styles.dividerLabel}>
          or
        </AppText>
        <View style={styles.rule} />
      </View>

      <AppInput
        placeholder="Email address"
        value={vm.email}
        onChangeText={vm.onEmailChange}
        onBlur={vm.onEmailBlur}
        error={vm.emailError}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        onSubmitEditing={vm.focusPassword}
        containerStyle={styles.field}
      />

      <AppInput
        ref={vm.passwordRef}
        placeholder="Password"
        value={vm.password}
        onChangeText={vm.onPasswordChange}
        hint={vm.passwordHint}
        secure
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={onCreateAccount}
        containerStyle={styles.field}
      />

      <AppBanner variant="muted" style={styles.legal}>
        By continuing you agree to the Terms and Privacy Policy. Your photos stay
        on your device unless you turn on backup.
      </AppBanner>

      {vm.formError ? (
        <AppText preset="caption_regular" color="danger" style={styles.formError}>
          {vm.formError}
        </AppText>
      ) : null}

      <AppButton
        label="Create account"
        onPress={onCreateAccount}
        disabled={!vm.canSubmit}
        loading={vm.submitting}
        style={styles.submit}
      />

      <AppButton
        variant="secondary"
        label="Log in instead"
        onPress={() => router.push('/login')}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  social: { marginTop: spacing.xl, gap: spacing.md },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.xl,
  },
  rule: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.divider },
  dividerLabel: { textAlign: 'center' },
  field: { marginBottom: spacing.lg },
  legal: { marginTop: spacing.sm },
  formError: { marginTop: spacing.md },
  submit: { marginTop: spacing.xl, marginBottom: spacing.md },
});