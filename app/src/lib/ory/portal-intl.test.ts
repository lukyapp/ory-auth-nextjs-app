import assert from 'node:assert/strict';
import test from 'node:test';
import en from './custom-locales/en.json' with { type: 'json' };
import fr from './custom-locales/fr.json' with { type: 'json' };
import { getPortalIntlConfig } from './portal-intl.ts';

const customTranslations = { en, fr };

test('home and logout use the selected portal translations', () => {
  const { locale, messages } = getPortalIntlConfig({ customTranslations, locale: 'fr' });

  assert.equal(locale, 'fr');
  assert.equal(messages?.['home.action.login.title'], fr['home.action.login.title']);
  assert.equal(messages?.['logout.action.confirm'], fr['logout.action.confirm']);
});

test('a language without portal translations uses English for both text and language metadata', () => {
  const { locale, messages } = getPortalIntlConfig({ customTranslations, locale: 'de' });

  assert.equal(locale, 'en');
  assert.equal(messages?.['home.brand'], en['home.brand']);
  assert.equal(messages?.['logout.action.cancel'], en['logout.action.cancel']);
});

test('the portal can render its default messages without an intl configuration', () => {
  assert.equal(getPortalIntlConfig().locale, 'en');
});
