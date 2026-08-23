import { useCallback, useMemo, useState } from 'react';

import type { AuthError } from '../../auth/models/User';
import { sendReset } from '../../auth/services/authService';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useResetPasswordViewModel() {
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const emailValid = useMemo(() => EMAIL_RE.test(email.trim()), [email]);
  const canSubmit = emailValid && !submitting;

  const emailError =
    emailTouched && email.length > 0 && !emailValid
      ? 'Enter a valid email address.'
      : undefined;

  const onEmailChange = useCallback((value: string) => {
    setEmail(value);
    setFormError(null);
    setSent(false);
  }, []);

  const onEmailBlur = useCallback(() => setEmailTouched(true), []);

  const submit = useCallback(async () => {
    if (!canSubmit) return;

    setSubmitting(true);
    setFormError(null);

    try {
      await sendReset(email);
      setSent(true);
    } catch (e) {
      const err = e as AuthError;
      setFormError(err.message ?? 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [canSubmit, email]);

  return {
    email,
    emailError,
    formError,
    submitting,
    canSubmit,
    sent,
    onEmailChange,
    onEmailBlur,
    submit,
  };
}