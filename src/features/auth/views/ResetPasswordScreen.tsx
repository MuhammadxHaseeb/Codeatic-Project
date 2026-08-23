import { StyleSheet } from "react-native";

import { AppBanner } from "../../../shared/components/AppBanner";
import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { AppScreen } from "../../../shared/components/AppScreen";
import { AppText } from "../../../shared/components/AppText";
import { spacing } from "../../../shared/theme/spacing";
import { useResetPasswordViewModel } from "../viewmodels/useResetPasswordViewModel";

export default function ResetPasswordScreen() {
  const vm = useResetPasswordViewModel();

  return (
    <AppScreen>
      <AppText preset="body_regular" color="text_secondary">
        Enter the email you signed up with and we will send you a reset link.
      </AppText>

      <AppInput
        label="Email address"
        placeholder="name@example.com"
        value={vm.email}
        onChangeText={vm.onEmailChange}
        onBlur={vm.onEmailBlur}
        error={vm.emailError}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="send"
        onSubmitEditing={vm.submit}
        containerStyle={styles.field}
      />

      <AppButton
        label="Send reset link"
        onPress={vm.submit}
        disabled={!vm.canSubmit}
        loading={vm.submitting}
      />

      {vm.formError ? (
        <AppText
          preset="caption_regular"
          color="danger"
          style={styles.formError}
        >
          {vm.formError}
        </AppText>
      ) : null}

      {vm.sent ? (
        <AppBanner
          variant="muted"
          style={styles.confirmation}
          accessibilityLiveRegion="polite"
          accessible
        >
          If an account exists for that address, a link is on its way. Check
          your spam folder.
        </AppBanner>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: spacing.xl, marginBottom: spacing.xl },
  formError: { marginTop: spacing.md },
  confirmation: { marginTop: spacing.xl },
});
