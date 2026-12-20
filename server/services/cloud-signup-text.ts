import type { PageLang } from './cloud-pages-text.js';

/**
 * English for the signup flow (modules/cloud-signup.ts): the messages, form errors and buttons keep their German source text in the
 * code, and this table gives the English one. A text missing here stays German (tests/cloud-unit.test.ts checks the table is complete
 * for the texts the module uses).
 */
export const SIGNUP_EN: Record<string, string> = {
  // pages and buttons
  'Bitte prüfe dein Postfach': 'Please check your inbox',
  'Wir haben dir eine E-Mail geschickt. Mit einem Klick auf den Link darin bestätigst du deine Adresse – danach geht es direkt weiter. Der Link gilt 24 Stunden.':
    'We have sent you an e-mail. One click on the link in it confirms your address – then you go straight on. The link is valid for 24 hours.',
  'Zurück zu den Preisen': 'Back to pricing',
  'Zurück': 'Back',
  'Zur Anmeldung': 'Sign in',
  'Neu anmelden': 'Sign up again',
  'Noch einmal': 'Try again',
  'Weiter': 'Continue',
  'E-Mail bestätigen und weiter': 'Confirm e-mail and continue',
  'Passwort speichern und weiter': 'Save password and continue',
  'Fast geschafft': 'Almost done',
  'Bezahlung nicht möglich': 'Payment not possible',
  'Die Online-Bezahlung ist gerade nicht eingerichtet. Bitte melde dich beim Anbieter.': 'Online payment is not set up right now. Please contact the provider.',
  'Bezahlung gerade nicht möglich': 'Payment not possible right now',
  'Das hat nicht geklappt': 'That did not work',
  'Link abgelaufen': 'Link expired',
  'Dieser Link ist nicht mehr gültig. Bitte starte die Anmeldung noch einmal.': 'This link is no longer valid. Please start the sign-up again.',
  'Link schon benutzt': 'Link already used',
  'Diese Adresse ist schon bestätigt. Weiter geht es nur in dem Browser, in dem sie bestätigt wurde – oder du startest die Anmeldung neu.':
    'This address is already confirmed. You can only go on in the browser where it was confirmed – or start the sign-up again.',
  'Dein Konto ist schon bereit': 'Your account is already ready',
  'Du hast diese Adresse schon bestätigt. Melde dich einfach an.': 'You have already confirmed this address. Just sign in.',
  'Adresse bestätigt': 'Address confirmed',
  'Es geht weiter, wo du aufgehört hast.': 'You continue where you left off.',
  'Zu viele Versuche': 'Too many attempts',
  'Bitte warte ein paar Minuten.': 'Please wait a few minutes.',
  'Melde dich einfach an.': 'Just sign in.',
  'Für diese Adresse gibt es schon ein Konto': 'There is already an account for this address',
  'Bitte melde dich an.': 'Please sign in.',
  'Anmeldung abgelaufen': 'Sign-up expired',
  'Bitte starte die Anmeldung noch einmal.': 'Please start the sign-up again.',
  'Anmeldung abgebrochen': 'Sign-up cancelled',
  'Du hast die Anmeldung mit Google abgebrochen. Du kannst es mit E-Mail und Passwort versuchen.': 'You cancelled the sign-up with Google. You can try with e-mail and password.',
  'Anmeldung mit Google fehlgeschlagen': 'Sign-up with Google failed',
  'Danke!': 'Thank you!',
  'Wir richten dein Konto ein. Du bekommst gleich eine E-Mail.': 'We are setting up your account. You will get an e-mail shortly.',
  'Dein Konto ist bereit': 'Your account is ready',
  'Dein Konto konnte nicht angelegt werden. Eine Zahlung wird nicht abgebucht – bitte versuche es noch einmal oder melde dich beim Anbieter.':
    'Your account could not be created. No payment will be taken – please try again or contact the provider.',
  'Einen Moment …': 'One moment …',
  'Wir bestätigen gerade deine Zahlung und richten dein Konto ein. Diese Seite lädt sich von selbst neu.': 'We are confirming your payment and setting up your account. This page reloads by itself.',
  // form errors
  'Neue Anmeldungen sind gerade pausiert.': 'New sign-ups are paused right now.',
  'Bitte einen Tarif wählen.': 'Please choose a plan.',
  'Bitte den Firmennamen angeben (2 bis 120 Zeichen).': 'Please enter the company name (2 to 120 characters).',
  'Der Name ist zu lang.': 'The name is too long.',
  'Bitte eine gültige E-Mail-Adresse angeben.': 'Please enter a valid e-mail address.',
  'Wegwerf-Adressen sind nicht erlaubt – bitte nimm deine echte E-Mail-Adresse.': 'Disposable addresses are not allowed – please use your real e-mail address.',
  'Das Passwort braucht 8 bis 200 Zeichen.': 'The password needs 8 to 200 characters.',
  'Die beiden Passwörter sind nicht gleich.': 'The two passwords do not match.',
  'Bitte AGB und AVV akzeptieren und die Datenschutzerklärung bestätigen.': 'Please accept the terms and the DPA and confirm the privacy policy.',
  'Der Gutscheincode ist ungültig.': 'The coupon code is not valid.',
  'Das ging zu schnell oder die Seite ist veraltet – bitte noch einmal absenden.': 'That was too fast or the page is out of date – please send it again.',
  'Zu viele Versuche von dieser Adresse – bitte in einer Stunde noch einmal.': 'Too many attempts from this address – please try again in an hour.',
  'Der Gutscheincode ist unbekannt oder abgelaufen.': 'The coupon code is unknown or expired.',
  'Die Anmeldung mit Google ist nicht eingerichtet.': 'Sign-up with Google is not set up.',
  'Die USt-IdNr. sieht nicht gültig aus (Ländercode und Nummer, z. B. DE123456789).': 'The VAT ID does not look valid (country code and number, e.g. DE123456789).',
  'Unser Angebot richtet sich nur an Unternehmen: bitte die USt-IdNr. angeben oder bestätigen, dass du als Unternehmen bestellst.':
    'Our offer is only for businesses: please enter your VAT ID or confirm that you are ordering as a business.',
  // errors from provisioning that reach the page
  'Für diese E-Mail gibt es schon ein Konto': 'There is already an account for this e-mail',
  'Die E-Mail-Adresse ist noch nicht bestätigt': 'The e-mail address is not confirmed yet',
  'Tarif nicht gefunden': 'Plan not found',
  'Stripe hat keine Bezahlseite geliefert': 'Stripe did not return a payment page',
  'Google hat keine bestätigte E-Mail-Adresse übermittelt': 'Google did not send a confirmed e-mail address',
};

/** The text in the language of the sign-up (German stays as it is; English from the table, else the German source). */
export const tx = (lang: PageLang, de: string): string => (lang === 'de' ? de : (SIGNUP_EN[de] ?? de));
