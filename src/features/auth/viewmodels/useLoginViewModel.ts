import { useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import type { TextInput } from 'react-native';

import type { AuthError } from '../../auth/models/User';
import { signInWithEmail } from '../../auth/services/authService';
import { useAuthStore } from '../../auth/store/authStore';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubmitResult = { outcome: 'signed_in' } | { outcome: 'failed' };

export function useLoginViewModel() {
  const setUser = useAuthStore((s) => s.setUser);

  const { email: prefilled } = useLocalSearchParams<{ email?: string }>();

  const [email, setEmail] = useState(prefilled ?? '');
  const [password, setPassword] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const passwordRef = useRef<TextInput>(null);

  const emailValid = useMemo(() => EMAIL_RE.test(email.trim()), [email]);
  const canSubmit = emailValid && password.length > 0 && !submitting;

  const emailError =
    emailTouched && email.length > 0 && !emailValid
      ? 'Enter a valid email address.'
      : undefined;

  const onEmailChange = useCallback((value: string) => {
    setEmail(value);
    setFormError(null);
  }, []);

  const onEmailBlur = useCallback(() => setEmailTouched(true), []);

  const onPasswordChange = useCallback((value: string) => {
    setPassword(value);
    setFormError(null);
  }, []);

  const focusPassword = useCallback(() => passwordRef.current?.focus(), []);

  const submit = useCallback(async (): Promise<SubmitResult> => {
    if (!canSubmit) return { outcome: 'failed' };

    setSubmitting(true);
    setFormError(null);

    try {
      const user = await signInWithEmail(email, password);
      setUser(user);
      return { outcome: 'signed_in' };
    } catch (e) {
      const err = e as AuthError;
      setFormError(err.message ?? 'Something went wrong. Please try again.');
      return { outcome: 'failed' };
    } finally {
      setSubmitting(false);
    }
  }, [canSubmit, email, password, setUser]);

  return {
    email,
    password,
    emailError,
    formError,
    submitting,
    canSubmit,
    passwordRef,
    onEmailChange,
    onEmailBlur,
    onPasswordChange,
    focusPassword,
    submit,
  };
}