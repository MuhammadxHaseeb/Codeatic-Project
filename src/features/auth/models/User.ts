export type User = {
    uid: string;
    email: string | null;
    provider: AuthProvider;
    createdAt: number;
    entitlement: Entitlement;
};

export type AuthProvider = 'password' | 'google' | 'apple';

export type Entitlement = 'free' | 'paid';

export type NewUserDocument = Omit<User,'uid'>;

export type AuthErrorCode =
  | 'email_already_in_use'
  | 'invalid_email'
  | 'weak_password'
  | 'wrong_password'
  | 'user_not_found'
  | 'too_many_requests'
  | 'network_failed'
  | 'cancelled'
  | 'unknown';

export type AuthError = {
    code: AuthErrorCode;
    message: string;
}