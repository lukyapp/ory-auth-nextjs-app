import type { IntlConfig } from '@ory/elements-react';

export function getPortalIntlConfig(intl?: IntlConfig) {
  const locale = intl?.customTranslations?.[intl.locale] ? intl.locale : 'en';
  const messages = intl?.customTranslations?.[locale];

  return { locale, messages };
}
