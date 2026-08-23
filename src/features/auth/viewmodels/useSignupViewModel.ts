import { useCallback, useMemo, useRef, useState } from 'react';
import type { TextInput } from 'react-native';

import type { AuthError } from '../models/User';
import { signUpWithEmail } from '../services/authService';
import { useAuthStore } from '../store/authStore';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

export const PASSWORD_HINT = `At least ${MIN_PASSWORD} characters.`;

type SubmitResult =
  | { outcome: 'created' }
  | { outcome: 'duplicate_email'; email: string }
  | { outcome: 'failed' };

export function useSignupViewModel() {
  const setUser = useAuthStore((s) => s.setUser);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const passwordRef = useRef<TextInput>(null);

  const emailValid = useMemo(() => EMAIL_RE.test(email.trim()), [email]);
  const passwordValid = password.length >= MIN_PASSWORD;
  const canSubmit = emailValid && passwordValid && !submitting;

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
      const user = await signUpWithEmail(email, password);
      setUser(user);
      return { outcome: 'created' };
    } catch (e) {
      const err = e as AuthError;

      if (err.code === 'email_already_in_use') {
        return { outcome: 'duplicate_email', email: email.trim() };
      }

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
    passwordHint: PASSWORD_HINT,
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