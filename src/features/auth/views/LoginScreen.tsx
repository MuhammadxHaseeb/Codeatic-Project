import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

import { AppBanner } from "../../../shared/components/AppBanner";
import { AppButton } from "../../../shared/components/AppButton";
import { AppInput } from "../../../shared/components/AppInput";
import { AppScreen } from "../../../shared/components/AppScreen";
import { AppText } from "../../../shared/components/AppText";
import { colors } from "../../../shared/theme/colors";
import { spacing } from "../../../shared/theme/spacing";
import { useLoginViewModel } from "../viewmodels/useLoginViewModel";

export default function LoginScreen() {
  const router = useRouter();
  const vm = useLoginViewModel();

  const onLogIn = async () => {
    const result = await vm.submit();
    if (result.outcome === "signed_in") {
      router.replace("/");
    }
  };

  return (
    <AppScreen scroll>
      <View style={styles.social}>
        <AppButton variant="social" label="Continue with Apple" disabled />
        <AppButton variant="social" label="Continue with Google" disabled />
      </View>

      <View style={styles.divider}>
        <View style={styles.rule} />
        <AppText preset="label_caps" color="text_hint">
          or
        </AppText>
        <View style={styles.rule} />
      </View>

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
        textContentType="username"
        returnKeyType="next"
        onSubmitEditing={vm.focusPassword}
        containerStyle={styles.field}
      />

      <AppInput
        ref={vm.passwordRef}
        placeholder="Password"
        value={vm.password}
        onChangeText={vm.onPasswordChange}
        secure
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={onLogIn}
      />

      <View style={styles.forgotRow}>
        <AppButton
          variant="secondary"
          label="Forgot password?"
          onPress={() => router.push("/reset-password")}
          style={styles.forgot}
        />
      </View>

      {vm.formError ? (
        <AppText
          preset="caption_regular"
          color="danger"
          style={styles.formError}
        >
          {vm.formError}
        </AppText>
      ) : null}

      <AppButton
        label="Log in"
        onPress={onLogIn}
        disabled={!vm.canSubmit}
        loading={vm.submitting}
        style={styles.submit}
      />

      <AppBanner variant="warning" style={styles.warning}>
        Logging in on a new phone? Your photos come back only if backup was on
        for that property.
      </AppBanner>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  social: { gap: spacing.md },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginVertical: spacing.xl,
  },
  rule: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.divider,
  },
  field: { marginBottom: spacing.lg },
  forgotRow: { alignItems: "flex-end", marginTop: spacing.sm },
  forgot: { height: undefined, minHeight: 44, paddingHorizontal: 0 },
  formError: { marginTop: spacing.md },
  submit: { marginTop: spacing.xl },
  warning: { marginTop: spacing.xl },
});
