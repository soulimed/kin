import { I18nManager } from 'react-native';
import type { Locale } from '@kin/shared';

export const translations: Record<Locale, Record<string, string>> = {
  ar: {
    welcome_title: '\u0645\u0631\u062d\u0628\u064b\u0627 \u0628\u0643 \u0641\u064a KIN',
    welcome_subtitle: '\u0645\u0633\u0627\u062d\u062a\u0643 \u0627\u0644\u0631\u0642\u0645\u064a\u0629 \u0627\u0644\u062e\u0627\u0635\u0629',
    get_started: '\u0627\u0628\u062f\u0623 \u0627\u0644\u0622\u0646',
    login: '\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644',
    register: '\u0625\u0646\u0634\u0627\u0621 \u062d\u0633\u0627\u0628',
    home: '\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629',
    profile: '\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062e\u0635\u064a',
    notifications: '\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a',
    settings: '\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a',
    email: '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
    password: '\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631',
    full_name: '\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644',
    username: '\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645',
    empty_feed: '\u0644\u0627 \u0645\u0646\u0634\u0648\u0631\u0627\u062a \u0628\u0639\u062f',
    no_notifications: '\u0644\u0627 \u0625\u0634\u0639\u0627\u0631\u0627\u062a',
    dark_mode: '\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u062f\u0627\u0643\u0646',
    language: '\u0627\u0644\u0644\u063a\u0629',
    about: '\u062d\u0648\u0644 KIN',
    non_production: '\u2697 \u0646\u0645\u0648\u0630\u062c \u063a\u064a\u0631 \u0625\u0646\u062a\u0627\u062c\u064a \u2014 \u0628\u064a\u0627\u0646\u0627\u062a \u0648\u0647\u0645\u064a\u0629 \u0641\u0642\u0637',
    followers: '\u0645\u062a\u0627\u0628\u0639\u0648\u0646',
    following: '\u064a\u062a\u0627\u0628\u0639',
    posts: '\u0645\u0646\u0634\u0648\u0631\u0627\u062a',
  },
  fr: {
    welcome_title: 'Bienvenue sur KIN',
    welcome_subtitle: 'Votre espace num\u00e9rique personnel',
    get_started: 'Commencer',
    login: 'Connexion',
    register: 'Cr\u00e9er un compte',
    home: 'Accueil',
    profile: 'Profil',
    notifications: 'Notifications',
    settings: 'Param\u00e8tres',
    email: 'E-mail',
    password: 'Mot de passe',
    full_name: 'Nom complet',
    username: "Nom d'utilisateur",
    empty_feed: 'Aucune publication',
    no_notifications: 'Aucune notification',
    dark_mode: 'Mode sombre',
    language: 'Langue',
    about: '\u00c0 propos de KIN',
    non_production: '\u26a0\ufe0f PROTOTYPE NON-PRODUCTION \u2014 Donn\u00e9es fictives',
    followers: 'Abonn\u00e9s',
    following: 'Abonnements',
    posts: 'Publications',
  },
  en: {
    welcome_title: 'Welcome to KIN',
    welcome_subtitle: 'Your personal digital space',
    get_started: 'Get Started',
    login: 'Sign In',
    register: 'Create Account',
    home: 'Home',
    profile: 'Profile',
    notifications: 'Notifications',
    settings: 'Settings',
    email: 'Email',
    password: 'Password',
    full_name: 'Full Name',
    username: 'Username',
    empty_feed: 'No posts yet',
    no_notifications: 'No notifications',
    dark_mode: 'Dark Mode',
    language: 'Language',
    about: 'About KIN',
    non_production: '\u26a0\ufe0f NON-PRODUCTION PROTOTYPE \u2014 Mock data only',
    followers: 'Followers',
    following: 'Following',
    posts: 'Posts',
  },
};

let currentLocale: Locale = 'ar';

export function setLocale(locale: Locale) {
  currentLocale = locale;
  const isRTL = locale === 'ar';
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
  }
}

export function t(key: string): string {
  return translations[currentLocale]?.[key] ?? translations.en[key] ?? key;
}

export function getLocale(): Locale {
  return currentLocale;
}
