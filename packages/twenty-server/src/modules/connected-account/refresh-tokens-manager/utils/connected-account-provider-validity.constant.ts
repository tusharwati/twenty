import { type ConnectedAccountProvider } from 'twenty-shared/types';

// Whether the connected account's access token validity should be evaluated
// using token-expiry-based logic vs. always considered valid.
export const CONNECTED_ACCOUNT_PROVIDER_VALIDITY_POLICY = {
  [ConnectedAccountProvider.GOOGLE]: 'token-expiry-based',
  [ConnectedAccountProvider.MICROSOFT]: 'token-expiry-based',
  [ConnectedAccountProvider.APP]: 'token-expiry-based',
  [ConnectedAccountProvider.IMAP_SMTP_CALDAV]: 'immediate',
  [ConnectedAccountProvider.OIDC]: 'immediate',
  [ConnectedAccountProvider.SAML]: 'immediate',
  [ConnectedAccountProvider.EMAIL_GROUP]: 'immediate',
} as const;

export type ConnectedAccountProviderValidityPolicy =
  (typeof CONNECTED_ACCOUNT_PROVIDER_VALIDITY_POLICY)[ConnectedAccountProvider];
