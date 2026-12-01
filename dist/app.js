//  Traductions
const translations = {
  fr: {
    greeting: "Bienvenue, {name}",
    start: "Commencer",
    placeholderAlias: "Choisis ton petit nom",
    newEntry: "Nouvelle entrée",
    exportData: "Exporter",
    importData: "Importer",
    entryTitle: "Un titre doux...",
    entryContent: "Écris ce que tu ressens... sans filtre, sans peur.",
    save: "Enregistrer mon entrée",
    moodLabel: "Comment te sens-tu ?",
    noEntries: "Ton journal est vide. Écris ta première pensée.",
    exportSuccess: "Ton journal a été exporté.",
    importSuccess: "Ton journal a été importé.",
    invalidFile: "Ce fichier de journal n'est pas valide.",
    deleteConfirm: "Supprimer cette entrée définitivement ?",
    passwordCreate: "Crée ton mot de passe secret",
    passwordEnter: "Entre ton mot de passe",
    passwordSubtitle: "Il protégera ton journal intime.",
    passwordWrong: "Mot de passe incorrect. Essaie encore.",
    passwordMatch: "Les mots de passe ne correspondent pas",
    passwordSecure: "Sécuriser mon journal",
    passwordUnlock: "Déverrouiller",
    joy: "Bien", sadness: "Triste", love: "Aimée", peace: "En paix", fire: "Énergique",
    star: "Inspirée", moon: "Fatiguée", flower: "Reconnaissante"
  },
  en: {
    greeting: "Welcome, {name}",
    start: "Start",
    placeholderAlias: "Choose a name",
    newEntry: "New entry",
    exportData: "Export",
    importData: "Import",
    entryTitle: "A soft title...",
    entryContent: "Write what you feel... no filter, no fear.",
    save: "Save entry",
    moodLabel: "How are you feeling?",
    noEntries: "Your journal is empty. Write your first thought.",
    exportSuccess: "Your journal was exported.",
    importSuccess: "Your journal was imported.",
    invalidFile: "This journal file is not valid.",
    deleteConfirm: "Delete this entry permanently?",
    passwordCreate: "Create your secret password",
    passwordEnter: "Enter your password",
    passwordSubtitle: "It will protect your journal.",
    passwordWrong: "Incorrect password. Try again.",
    passwordMatch: "Passwords don't match",
    passwordSecure: "Secure my journal",
    passwordUnlock: "Unlock",
    joy: "Good", sadness: "Sad", love: "Loved", peace: "Peaceful", fire: "Energized",
    star: "Inspired", moon: "Tired", flower: "Grateful"
  },
  es: {
    greeting: "Te damos la bienvenida, {name}",
    start: "Empezar",
    placeholderAlias: "Elige un nombre",
    newEntry: "Nueva entrada",
    exportData: "Exportar",
    importData: "Importar",
    entryTitle: "Un título suave...",
    entryContent: "Escribe lo que sientes... sin filtros, sin miedo.",
    save: "Guardar entrada",
    moodLabel: "¿Cómo te sientes?",
    noEntries: "Tu diario está vacío. Escribe tu primer pensamiento.",
    exportSuccess: "Tu diario se ha exportado.",
    importSuccess: "Tu diario se ha importado.",
    invalidFile: "Este archivo de diario no es válido.",
    deleteConfirm: "¿Eliminar esta entrada definitivamente?",
    passwordCreate: "Crea tu contraseña secreta",
    passwordEnter: "Introduce tu contraseña",
    passwordSubtitle: "Protegerá tu diario.",
    passwordWrong: "Contraseña incorrecta. Inténtalo de nuevo.",
    passwordMatch: "Las contraseñas no coinciden",
    passwordSecure: "Proteger mi diario",
    passwordUnlock: "Desbloquear",
    joy: "Bien", sadness: "Triste", love: "Querida", peace: "En paz", fire: "Con energía",
    star: "Inspirada", moon: "Cansada", flower: "Agradecida"
  }
};

//  Variables globales (stockage en mémoire pendant la session)
let currentLang = 'fr';
let userAlias = null;
let userPassword = null;
let entries = [];
let currentEditingIndex = null;
let activeFilters = [];
let easterEggClicks = 0;
let selectedSetupMood = null;
let reminderTimer = null;
let currentTourSlide = 0;
let currentSetupStep = 0;
let accountMode = 'create';
let currentAccountStep = 0;
let accountLoginMode = false;
let selectedSetupMoodEmoji = null;
let toastTimer = null;
let toastHideTimer = null;

const moodEmojis = {
  joy: '😊',
  sadness: '😢',
  love: '🥰',
  peace: '🕊️',
  fire: '🔥',
  star: '⭐',
  moon: '😴',
  flower: '🌸'
};

const moodLabels = {
  fr: { joy: 'Bien', sadness: 'Triste', love: 'Aimée', peace: 'En paix', fire: 'Énergique', star: 'Inspirée', moon: 'Fatiguée', flower: 'Reconnaissante' },
  en: { joy: 'Good', sadness: 'Sad', love: 'Loved', peace: 'Peaceful', fire: 'Energized', star: 'Inspired', moon: 'Tired', flower: 'Grateful' },
  es: { joy: 'Bien', sadness: 'Triste', love: 'Querida', peace: 'En paz', fire: 'Con energía', star: 'Inspirada', moon: 'Cansada', flower: 'Agradecida' }
};

const legacyMoodKeys = {
  [String.fromCodePoint(0x1F60A)]: 'joy',
  [String.fromCodePoint(0x1F622)]: 'sadness',
  [String.fromCodePoint(0x1F497)]: 'love',
  [String.fromCodePoint(0x1F54A, 0xFE0F)]: 'peace',
  [String.fromCodePoint(0x1F525)]: 'fire',
  [String.fromCodePoint(0x2B50)]: 'star',
  [String.fromCodePoint(0x1F319)]: 'moon',
  [String.fromCodePoint(0x1F338)]: 'flower'
};

const tourSlides = [
  { icon: 'book-open', title: { fr: 'Un journal qui t’appartient', en: 'A journal that belongs to you', es: 'Un diario solo tuyo' }, description: { fr: 'Tes pensées restent disponibles hors ligne sur cet appareil.', en: 'Your thoughts stay available offline on this device.', es: 'Tus pensamientos están disponibles sin conexión en este dispositivo.' } },
  { icon: 'chart-line', title: { fr: 'Fais le point sur ta journée', en: 'Check in with yourself', es: 'Haz un balance de tu día' }, description: { fr: 'Note ton humeur et ce qui a compté, sans avoir besoin d’écrire longtemps.', en: 'Track your mood and what mattered, even when you only have a moment.', es: 'Anota tu estado de ánimo y lo que importó, aunque solo tengas un momento.' } },
  { icon: 'cloud-arrow-up', title: { fr: 'Un espace sauvegardé', en: 'Your journal, backed up', es: 'Tu diario, guardado' }, description: { fr: 'Tes entrées sont synchronisées avec Firebase et accessibles uniquement avec ton compte.', en: 'Your entries sync with Firebase and are accessible only to your account.', es: 'Tus entradas se sincronizan con Firebase y solo son accesibles desde tu cuenta.' } }
];

const PASSWORD_HASH_ITERATIONS = 210000;

function bytesToHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{1,2}/g).map(value => parseInt(value, 16)));
}

async function derivePbkdf2Bits(password, salt, iterations, bitLength) {
  const material = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  return new Uint8Array(await window.crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations,
    hash: 'SHA-256'
  }, material, bitLength));
}

async function hashPassword(password) {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePbkdf2Bits(password, salt, PASSWORD_HASH_ITERATIONS, 256);
  return `pbkdf2$${PASSWORD_HASH_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(hash)}`;
}

async function verifyPasswordHash(password, storedHash) {
  if (storedHash.startsWith('pbkdf2$')) {
    const [, iterations, saltHex, hashHex] = storedHash.split('$');
    const actual = await derivePbkdf2Bits(password, hexToBytes(saltHex), Number(iterations), 256);
    return bytesToHex(actual) === hashHex;
  }
  const digest = new Uint8Array(await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(password)));
  return bytesToHex(digest) === storedHash;
}

async function deriveJournalKey(salt, password = userPassword) {
  const material = `${password}${userAlias}`;
  const keyBytes = await derivePbkdf2Bits(material, salt, PASSWORD_HASH_ITERATIONS, 256);
  return window.crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

//  Fonction de traduction
function t(key, replacements = {}) {
  let str = translations[currentLang][key] || key;
  for (let [k, v] of Object.entries(replacements)) {
    str = str.replace(`{${k}}`, v);
  }
  return str;
}

function svgIcon(name, className = '') {
  return `<svg class="icon${className ? ` ${className}` : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
}
function accountCopy() {
  return {
    fr: {
      createTitle: 'Créer ton compte Intima',
      signInTitle: 'Connecte-toi à Intima',
      localTitle: 'Déverrouille ton journal',
      subtitle: "Un nom d'utilisateur et un mot de passe pour retrouver ton journal.",
      username: "Nom d'utilisateur",
      usernamePlaceholder: '3 à 24 lettres, chiffres, _ ou -',
      usernameInvalid: "Le nom d'utilisateur doit contenir de 3 à 24 lettres, chiffres, tirets ou tirets bas.",
      usernameStepTitle: 'Choisis ton nom d’utilisateur',
      passwordStepTitle: 'Entre ton mot de passe',
      passwordSubtitle: 'Saisis le mot de passe de ton compte.',
      continue: 'Continuer',
      back: 'Retour',
      create: 'Créer un compte',
      signIn: 'Se connecter',
      unlock: 'Déverrouiller',
      switchAccount: 'Se connecter à un autre compte',
      minPassword: 'Le mot de passe doit contenir au moins 6 caractères.'
    },
    en: {
      createTitle: 'Create your Intima account',
      signInTitle: 'Sign in to Intima',
      localTitle: 'Unlock your journal',
      subtitle: 'Use a username and password to access your journal.',
      username: 'Username',
      usernamePlaceholder: '3 to 24 letters, numbers, _ or -',
      usernameInvalid: 'Username must be 3 to 24 letters, numbers, hyphens, or underscores.',
      usernameStepTitle: 'Choose your username',
      passwordStepTitle: 'Enter your password',
      passwordSubtitle: 'Enter your account password.',
      continue: 'Continue',
      back: 'Back',
      create: 'Create account',
      signIn: 'Sign in',
      unlock: 'Unlock',
      switchAccount: 'Sign in to another account',
      minPassword: 'Password must be at least 6 characters.'
    },
    es: {
      createTitle: 'Crea tu cuenta de Intima',
      signInTitle: 'Inicia sesión en Intima',
      localTitle: 'Desbloquea tu diario',
      subtitle: 'Usa un nombre de usuario y una contraseña para acceder a tu diario.',
      username: 'Nombre de usuario',
      usernamePlaceholder: 'De 3 a 24 letras, números, _ o -',
      usernameInvalid: 'El nombre debe tener de 3 a 24 letras, números, guiones o guiones bajos.',
      usernameStepTitle: 'Elige tu nombre de usuario',
      passwordStepTitle: 'Introduce tu contraseña',
      passwordSubtitle: 'Introduce la contraseña de tu cuenta.',
      continue: 'Continuar',
      back: 'Volver',
      create: 'Crear cuenta',
      signIn: 'Iniciar sesión',
      unlock: 'Desbloquear',
      switchAccount: 'Iniciar sesión con otra cuenta',
      minPassword: 'La contraseña debe tener al menos 6 caracteres.'
    }
  }[currentLang];
}

function initPasswordScreen() {
  const savedPasswordHash = localStorage.getItem('intima-password-hash');
  const username = document.getElementById('account-username');
  const passwordTitle = document.getElementById('password-title');
  const passwordSubtitle = document.getElementById('password-subtitle');
  const passwordConfirm = document.getElementById('password-confirm');
  const passwordBtn = document.getElementById('password-btn');
  const modeButtons = document.getElementById('account-mode-buttons');
  const usernameStep = document.getElementById('account-username-step');
  const passwordStep = document.getElementById('account-password-step');
  const savedUsername = localStorage.getItem('intima-username') || '';
  const copy = accountCopy();
  const switchAccountButton = document.getElementById('switch-account');
  switchAccountButton.textContent = copy.switchAccount;
  switchAccountButton.hidden = !savedPasswordHash;
  document.getElementById('create-account-mode').textContent = copy.create;
  document.getElementById('sign-in-mode').textContent = copy.signIn;
  document.getElementById('account-username-label').textContent = copy.username;
  document.getElementById('account-continue').textContent = copy.continue;
  document.getElementById('account-back-to-mode').textContent = copy.back;
  document.getElementById('account-back-to-username').textContent = copy.back;
  username.placeholder = copy.usernamePlaceholder;
  document.getElementById('password-input').autocomplete = savedPasswordHash || accountMode === 'sign-in'
    ? 'current-password'
    : 'new-password';
  document.getElementById('account-error').hidden = true;
  document.getElementById('account-username-error').hidden = true;
  document.getElementById('password-error').style.display = 'none';
  document.getElementById('password-input').value = '';
  passwordConfirm.value = '';

  if (savedPasswordHash) {
    username.value = savedUsername;
    username.readOnly = Boolean(savedUsername);
    currentAccountStep = 1;
    modeButtons.hidden = true;
    document.getElementById('account-back-to-mode').hidden = true;
    passwordConfirm.style.display = 'none';
  } else {
    username.readOnly = false;
    username.value = username.value || localStorage.getItem('intima-username') || '';
    currentAccountStep = 0;
    document.getElementById('account-back-to-mode').hidden = false;
    document.getElementById('create-account-mode').classList.toggle('active', accountMode === 'create');
    document.getElementById('sign-in-mode').classList.toggle('active', accountMode === 'sign-in');
  }

  usernameStep.hidden = true;
  passwordStep.hidden = true;
  modeButtons.hidden = Boolean(savedPasswordHash);
  showAccountStep(currentAccountStep);
}

function showAccountStep(step) {
  const savedPasswordHash = localStorage.getItem('intima-password-hash');
  const copy = accountCopy();
  const isLocalUnlock = Boolean(savedPasswordHash) && !accountLoginMode;
  const passwordTitle = document.getElementById('password-title');
  const passwordSubtitle = document.getElementById('password-subtitle');
  const passwordConfirm = document.getElementById('password-confirm');
  const passwordBtn = document.getElementById('password-btn');

  currentAccountStep = step;
  document.getElementById('account-mode-buttons').hidden = isLocalUnlock || step !== 0;
  document.getElementById('switch-account').hidden = !isLocalUnlock;
  document.getElementById('account-back-to-mode').hidden = isLocalUnlock;
  document.getElementById('account-username-step').hidden = step !== 1;
  document.getElementById('account-password-step').hidden = step !== 2;

  if (isLocalUnlock) {
    passwordTitle.textContent = copy.localTitle;
    passwordSubtitle.textContent = copy.subtitle;
  } else if (step === 0) {
    passwordTitle.textContent = accountMode === 'create' ? copy.createTitle : copy.signInTitle;
    passwordSubtitle.textContent = copy.subtitle;
  } else if (step === 1) {
    passwordTitle.textContent = copy.usernameStepTitle;
    passwordSubtitle.textContent = copy.subtitle;
  } else {
    passwordTitle.textContent = copy.passwordStepTitle;
    passwordSubtitle.textContent = copy.passwordSubtitle;
  }

  passwordConfirm.style.display = !isLocalUnlock && accountMode === 'create' && step === 2 ? 'block' : 'none';
  passwordConfirm.autocomplete = accountMode === 'create' ? 'new-password' : 'off';
  passwordBtn.innerHTML = isLocalUnlock
    ? `${copy.unlock} ${svgIcon('lock-open')}`
    : `${accountMode === 'create' ? copy.create : copy.signIn} ${svgIcon(accountMode === 'create' ? 'user-plus' : 'lock-open')}`;
  passwordBtn.onclick = isLocalUnlock ? verifyPassword : submitAccount;
}

function showAccountError(message) {
  const error = document.getElementById('account-error');
  error.textContent = message;
  error.hidden = false;
}

function showUsernameError(message) {
  const error = document.getElementById('account-username-error');
  error.textContent = message;
  error.hidden = false;
}

function continueAccountSetup() {
  const username = document.getElementById('account-username').value.trim().toLowerCase();
  const error = document.getElementById('account-username-error');
  error.hidden = true;
  if (!/^[a-z0-9][a-z0-9_-]{2,23}$/.test(username)) {
    showUsernameError(accountCopy().usernameInvalid);
    return;
  }
  document.getElementById('account-username').value = username;
  showAccountStep(2);
  document.getElementById('password-input').focus();
}

function localAccountBackupKey(username) {
  return `intima-local-backup:${username}`;
}

function readLocalAccountBackup(username) {
  const value = localStorage.getItem(localAccountBackupKey(username));
  if (!value) return null;
  const backup = JSON.parse(value);
  if (!backup || typeof backup !== 'object' ||
      (backup.encryptedEntries !== null && typeof backup.encryptedEntries !== 'string') ||
      (backup.passwordHash !== null && typeof backup.passwordHash !== 'string') ||
      (backup.alias !== null && typeof backup.alias !== 'string')) {
    throw new Error('La sauvegarde locale de ce compte est invalide.');
  }
  return backup;
}

async function prepareLocalAccount(username, password) {
  const previousUsername = localStorage.getItem('intima-username');
  const previousHash = localStorage.getItem('intima-password-hash');
  const previousEntries = localStorage.getItem('intima-entries');
  const previousAlias = previousUsername
    ? localStorage.getItem(`intima-alias:${previousUsername}`) || localStorage.getItem('intima-alias')
    : localStorage.getItem('intima-alias');
  const sameAccount = previousUsername === username;

  if (sameAccount && previousHash && await verifyPasswordHash(password, previousHash)) {
    userPassword = password;
    userAlias = previousAlias || username;
    return;
  }

  if (previousUsername && (previousEntries !== null || previousHash)) {
    localStorage.setItem(localAccountBackupKey(previousUsername), JSON.stringify({
      encryptedEntries: previousEntries,
      passwordHash: previousHash,
      alias: previousAlias
    }));
  }

  const backup = readLocalAccountBackup(username);
  const canRestore = backup && backup.passwordHash &&
    await verifyPasswordHash(password, backup.passwordHash);
  if (canRestore && backup.encryptedEntries !== null) {
    localStorage.setItem('intima-entries', backup.encryptedEntries);
  } else {
    localStorage.removeItem('intima-entries');
  }

  userAlias = (canRestore && backup.alias) ||
    localStorage.getItem(`intima-alias:${username}`) ||
    username;
  localStorage.setItem(`intima-alias:${username}`, userAlias);
  localStorage.setItem('intima-username', username);
  localStorage.setItem('intima-password-hash', await hashPassword(password));
  userPassword = password;
}

function switchToAccountSignIn() {
  accountMode = 'sign-in';
  accountLoginMode = true;
  document.getElementById('account-username').value = '';
  document.getElementById('account-username').readOnly = false;
  document.getElementById('password-input').value = '';
  document.getElementById('password-confirm').value = '';
  document.getElementById('account-error').hidden = true;
  document.getElementById('account-username-error').hidden = true;
  document.getElementById('password-error').style.display = 'none';
  showAccountStep(1);
  document.getElementById('account-username').focus();
}

function firebaseAuthMessage(error) {
  const messages = {
    'auth/email-already-in-use': "Ce nom d'utilisateur est déjà utilisé.",
    'auth/invalid-email': "Ce nom d'utilisateur n'est pas valide.",
    'auth/invalid-credential': "Nom d'utilisateur ou mot de passe incorrect.",
    'auth/user-not-found': "Nom d'utilisateur ou mot de passe incorrect.",
    'auth/wrong-password': "Nom d'utilisateur ou mot de passe incorrect.",
    'auth/weak-password': 'Choisis un mot de passe plus fort (au moins 6 caractères).',
    'auth/operation-not-allowed': "L'authentification par e-mail/mot de passe doit être activée dans Firebase.",
    'auth/network-request-failed': 'Connexion impossible. Vérifie ton accès Internet.',
    'auth/too-many-requests': 'Trop de tentatives. Réessaie un peu plus tard.',
    'auth/user-disabled': 'Ce compte est désactivé. Contacte la personne qui gère Firebase.',
    'auth/invalid-api-key': "La configuration Firebase de l'application est invalide.",
    'auth/app-not-authorized': "Ce site n'est pas autorisé à utiliser ce projet Firebase."
  };
  return messages[error.code] || error.message || 'Impossible de se connecter à Firebase.';
}

async function submitAccount() {
  const usernameInput = document.getElementById('account-username');
  const username = usernameInput.value.trim().toLowerCase();
  const password = document.getElementById('password-input').value;
  const confirmPassword = document.getElementById('password-confirm').value;
  const errorEl = document.getElementById('password-error');

  document.getElementById('account-error').hidden = true;
  errorEl.style.display = 'none';
  if (!/^[a-z0-9][a-z0-9_-]{2,23}$/.test(username)) {
    showAccountError(accountCopy().usernameInvalid);
    return;
  }
  if (!password || (accountMode === 'create' && password.length < 6)) {
    showAccountError(accountCopy().minPassword);
    return;
  }
  if (accountMode === 'create' && password !== confirmPassword) {
    showAccountError(t('passwordMatch'));
    return;
  }
  if (!window.IntimaCloud) {
    showAccountError('Firebase ne peut pas être chargé. Reconnecte-toi et réessaie.');
    return;
  }

  try {
    if (accountMode === 'create') {
      await window.IntimaCloud.createAccount(username, password);
      userAlias = localStorage.getItem(`intima-alias:${username}`) || username;
    } else {
      await window.IntimaCloud.signIn(username, password);
      await prepareLocalAccount(username, password);
    }
    if (accountMode === 'create') {
      localStorage.setItem('intima-username', username);
      localStorage.setItem('intima-password-hash', await hashPassword(password));
      userPassword = password;
    }
  } catch (error) {
    console.error('Could not create or sign in to the Intima account.', error);
    showAccountError(firebaseAuthMessage(error));
    return;
  }

  usernameInput.value = username;
  document.getElementById('password-screen').classList.remove('active');
  localStorage.setItem('intima-alias', userAlias);
  if (accountMode === 'create') {
    document.getElementById('user-alias').value = userAlias;
    document.getElementById('welcome-screen').classList.add('active');
  } else {
    const loaded = await loadEntries();
    if (!loaded) return;
    document.getElementById('journal-screen').classList.add('active');
    updateUITexts();
    syncCloudJournal();
  }
}

async function verifyPassword() {
  const password = document.getElementById('password-input').value;
  const savedHash = localStorage.getItem('intima-password-hash');
  const errorEl = document.getElementById('password-error');
  
  let passwordMatches;
  try {
    passwordMatches = await verifyPasswordHash(password, savedHash);
  } catch (error) {
    console.error('Could not verify the journal password.', error);
    errorEl.textContent = currentLang === 'en'
      ? 'Could not verify this password on this device.'
      : currentLang === 'es'
        ? 'No se pudo verificar esta contraseña en este dispositivo.'
        : "Impossible de vérifier ce mot de passe sur cet appareil.";
    errorEl.style.display = 'block';
    return;
  }

  if (passwordMatches) {
    if (!savedHash.startsWith('pbkdf2$')) {
      localStorage.setItem('intima-password-hash', await hashPassword(password));
    }
    userPassword = password;
    const username = localStorage.getItem('intima-username');
    userAlias = localStorage.getItem(`intima-alias:${username}`) ||
      localStorage.getItem('intima-alias') ||
      username;
    updateConnectionStatus();
    
    if (userAlias) {
      const loaded = await loadEntries();
      if (!loaded) return;
      document.getElementById('password-screen').classList.remove('active');
      document.getElementById('journal-screen').classList.add('active');
      updateUITexts();
      if (navigator.onLine && window.IntimaCloud && username) {
        try {
          await window.IntimaCloud.signIn(username, password);
        } catch (error) {
          console.error('Could not reconnect the account to Firebase.', error);
          setCloudStatus('error', `Compte Firebase indisponible : ${firebaseAuthMessage(error)}`);
        }
      }
      syncCloudJournal();
      checkReminder();
    } else {
      // Aller à l'écran de bienvenue
      document.getElementById('password-screen').classList.remove('active');
      document.getElementById('welcome-screen').classList.add('active');
    }
  } else {
    errorEl.textContent = t('passwordWrong');
    errorEl.style.display = 'block';
    document.getElementById('password-input').value = '';
  }
}

document.getElementById('create-account-mode').addEventListener('click', () => {
  accountMode = 'create';
  document.getElementById('password-input').value = '';
  document.getElementById('password-confirm').value = '';
  showAccountStep(1);
  document.getElementById('account-username').focus();
});

document.getElementById('sign-in-mode').addEventListener('click', () => {
  accountMode = 'sign-in';
  document.getElementById('password-input').value = '';
  document.getElementById('password-confirm').value = '';
  showAccountStep(1);
  document.getElementById('account-username').focus();
});

document.getElementById('account-continue').addEventListener('click', continueAccountSetup);
document.getElementById('account-back-to-mode').addEventListener('click', () => {
  if (accountLoginMode && localStorage.getItem('intima-password-hash')) {
    accountLoginMode = false;
    accountMode = 'create';
    initPasswordScreen();
    return;
  }
  document.getElementById('account-username-error').hidden = true;
  showAccountStep(0);
});
document.getElementById('switch-account').addEventListener('click', switchToAccountSignIn);
document.getElementById('account-back-to-username').addEventListener('click', () => {
  document.getElementById('account-error').hidden = true;
  document.getElementById('password-error').style.display = 'none';
  showAccountStep(1);
});
document.getElementById('account-username').addEventListener('keydown', event => {
  if (event.key === 'Enter') continueAccountSetup();
});
document.getElementById('password-input').addEventListener('keydown', event => {
  if (event.key === 'Enter') document.getElementById('password-btn').click();
});
document.getElementById('password-confirm').addEventListener('keydown', event => {
  if (event.key === 'Enter') document.getElementById('password-btn').click();
});

//  Gestion des langues et thèmes
function setLanguage(lang) {
  currentLang = ['fr', 'en', 'es'].includes(lang) ? lang : 'fr';
  localStorage.setItem('intima-lang', currentLang);
  document.getElementById('html-root').setAttribute('lang', currentLang);
  document.getElementById('lang-select').value = currentLang;
  document.getElementById('journal-lang-select').value = currentLang;
  updateUITexts();
}

function setTheme(theme) {
  const allowedThemes = ['default', 'dark', 'ocean', 'sunset', 'lavender', 'cherry', 'noir', 'graphite', 'midnight', 'forest-night'];
  const selectedTheme = allowedThemes.includes(theme) ? theme : 'default';
  document.body.setAttribute('data-theme', selectedTheme);
  document.body.classList.toggle('dark-theme', ['dark', 'noir', 'graphite', 'midnight', 'forest-night'].includes(selectedTheme));
  localStorage.setItem('intima-theme', selectedTheme);
}

function setAccentColor(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return;
  const channels = color.slice(1).match(/.{2}/g).map(value => parseInt(value, 16) / 255);
  const luminance = channels.map(channel => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
  document.body.style.setProperty('--dark', color);
  document.body.style.setProperty('--secondary', color);
  document.body.style.setProperty('--button', color);
  document.body.style.setProperty('--button-text', luminance > 0.45 ? '#241b18' : '#ffffff');
  localStorage.setItem('intima-accent-color', color);
}

function setTextStyle(style) {
  const fonts = {
    system: 'Inter, "Segoe UI", system-ui, sans-serif',
    rounded: '"Trebuchet MS", "Segoe UI", sans-serif',
    serif: 'Georgia, "Times New Roman", serif'
  };
  document.body.style.fontFamily = fonts[style] || fonts.system;
  localStorage.setItem('intima-font-style', fonts[style] ? style : 'system');
}

function updateUITexts() {
  if (userAlias) {
    document.getElementById('greeting').textContent = t('greeting', { name: userAlias });
  }
  const copy = {
    fr: {
      subtitle: 'Un espace à toi, pour faire le point et écrire sans pression.',
      setup: 'Préparons ton espace',
      checkinStep: 'Ton premier point du jour',
      reminderStep: 'Ton rappel quotidien',
      alias: "Comment veux-tu qu'on t'appelle ?",
      language: 'Langue / Language / Idioma',
      mood: "Comment te sens-tu aujourd'hui ?",
      reflection: "Comment s'est passée ta journée ?",
      reflectionPlaceholder: 'Quelques mots pour commencer…',
      privacy: "Les entrées synchronisées dans Firebase sont stockées sans chiffrement. Ton mot de passe n'est jamais envoyé à Firebase.",
      reminder: 'Un petit rappel pour écrire',
      reminderDescription: "Choisis l'heure. Le rappel quotidien est facultatif.",
      time: 'Heure',
      enable: 'Autoriser les notifications',
      notificationHelp: "Sur iPhone, ajoute Intima à l'écran d'accueil et autorise les notifications. Un rappel local est affiché lorsque l'app peut s'exécuter.",
      tourNext: 'Suivant',
      tourSkip: 'Passer la visite',
      continue: 'Continuer',
      back: 'Retour',
      create: 'Créer mon espace',
      daily: 'Ton point du jour',
      dailyTitle: "Comment te sens-tu aujourd'hui ?",
      dailyButton: 'Raconter ma journée',
      entryReflection: "Comment s'est passée ta journée ?",
      entryReflectionPlaceholder: "Ce qui t'a fait du bien, ce qui a été difficile…",
      save: 'Enregistrer mon entrée',
      moodPrompt: 'Comment te sens-tu ?'
    },
    en: {
      subtitle: 'A space of your own to reflect and write without pressure.',
      setup: 'Set up your space',
      checkinStep: 'Your first daily check-in',
      reminderStep: 'Your daily reminder',
      alias: 'What should we call you?',
      language: 'Language',
      mood: 'How are you feeling today?',
      reflection: 'How was your day?',
      reflectionPlaceholder: 'A few words to get started…',
      privacy: 'Entries synced to Firebase are stored without encryption. Your password is never sent to Firebase.',
      reminder: 'A gentle writing reminder',
      reminderDescription: 'Choose a time. Daily reminders are optional.',
      time: 'Time',
      enable: 'Allow notifications',
      notificationHelp: 'On iPhone, add Intima to your Home Screen and allow notifications. A local reminder appears when the app can run.',
      tourNext: 'Next',
      tourSkip: 'Skip tour',
      continue: 'Continue',
      back: 'Back',
      create: 'Create my space',
      daily: 'Daily check-in',
      dailyTitle: 'How are you feeling today?',
      dailyButton: 'Write about my day',
      entryReflection: 'How was your day?',
      entryReflectionPlaceholder: 'What felt good, or what was difficult…',
      save: 'Save entry',
      moodPrompt: 'How are you feeling?'
    },
    es: {
      subtitle: 'Un espacio propio para reflexionar y escribir sin presión.',
      setup: 'Prepara tu espacio',
      checkinStep: 'Tu primer momento del día',
      reminderStep: 'Tu recordatorio diario',
      alias: '¿Cómo quieres que te llamemos?',
      language: 'Idioma',
      mood: '¿Cómo te sientes hoy?',
      reflection: '¿Cómo fue tu día?',
      reflectionPlaceholder: 'Unas palabras para empezar…',
      privacy: 'Las entradas sincronizadas con Firebase se guardan sin cifrar. Tu contraseña nunca se envía a Firebase.',
      reminder: 'Un recordatorio para escribir',
      reminderDescription: 'Elige una hora. Los recordatorios diarios son opcionales.',
      time: 'Hora',
      enable: 'Permitir notificaciones',
      notificationHelp: 'En iPhone, añade Intima a la pantalla de inicio y permite las notificaciones. El recordatorio local aparece cuando la app puede ejecutarse.',
      tourNext: 'Siguiente',
      tourSkip: 'Saltar visita',
      continue: 'Continuar',
      back: 'Volver',
      create: 'Crear mi espacio',
      daily: 'Tu momento del día',
      dailyTitle: '¿Cómo te sientes hoy?',
      dailyButton: 'Contar mi día',
      entryReflection: '¿Cómo fue tu día?',
      entryReflectionPlaceholder: 'Lo que te hizo bien o lo que fue difícil…',
      save: 'Guardar entrada',
      moodPrompt: '¿Cómo te sientes?'
    }
  }[currentLang];

  document.querySelector('.subtitle').textContent = copy.subtitle;
  document.getElementById('profile-step-title').textContent = copy.setup;
  document.getElementById('checkin-step-title').textContent = copy.checkinStep;
  document.getElementById('reminder-step-title').textContent = copy.reminderStep;
  document.querySelector('label[for="user-alias"]').textContent = copy.alias;
  document.querySelector('.language-switcher label').textContent = copy.language;
  document.querySelector('.setup-mood > p').textContent = copy.mood;
  document.querySelector('label[for="setup-reflection"]').textContent = copy.reflection;
  document.getElementById('setup-reflection').placeholder = copy.reflectionPlaceholder;
  document.querySelector('.privacy-note').textContent = copy.privacy;
  document.querySelector('.reminder-setup strong').textContent = copy.reminder;
  document.querySelector('.reminder-setup > div p').textContent = copy.reminderDescription;
  document.querySelector('.reminder-time-label').textContent = copy.time;
  document.getElementById('enable-notifications-btn').innerHTML = `${svgIcon('bell')} ${copy.enable}`;
  document.getElementById('notification-help').textContent = copy.notificationHelp;
  document.getElementById('tour-next').innerHTML = `${copy.tourNext} ${svgIcon('arrow-right')}`;
  document.getElementById('tour-skip').textContent = copy.tourSkip;
  document.getElementById('start-btn').innerHTML = `${copy.create} ${svgIcon('arrow-right')}`;
  document.querySelector('.daily-checkin .eyebrow').textContent = copy.daily;
  document.querySelector('.daily-checkin h2').textContent = copy.dailyTitle;
  document.getElementById('daily-checkin-btn').innerHTML = `${svgIcon('pen')} ${copy.dailyButton}`;
  document.querySelector('.daily-reflection-field label').textContent = copy.entryReflection;
  document.getElementById('entry-reflection').placeholder = copy.entryReflectionPlaceholder;
  document.querySelector('.mood-selector > span').textContent = copy.moodPrompt;
  document.getElementById('save-entry-btn').innerHTML = `${copy.save} ${svgIcon('check')}`;
  const navLabels = {
    fr: { journal: 'Journal', search: 'Rechercher', add: 'Écrire', stats: 'Stats', settings: 'Réglages', theme: 'Choisir un thème' },
    en: { journal: 'Journal', search: 'Search', add: 'Write', stats: 'Stats', settings: 'Settings', theme: 'Choose a theme' },
    es: { journal: 'Diario', search: 'Buscar', add: 'Escribir', stats: 'Stats', settings: 'Ajustes', theme: 'Elegir un tema' }
  }[currentLang];
  document.querySelectorAll('#bottom-nav [data-nav-action]').forEach(button => {
    const label = navLabels[button.dataset.navAction];
    button.setAttribute('aria-label', label);
    button.querySelector('[data-nav-label]').textContent = label;
  });
  document.getElementById('settings-theme-btn').innerHTML = `${svgIcon('palette')} ${navLabels.theme}`;
  document.querySelectorAll('.setup-nav [data-setup-back]').forEach(button => {
    button.textContent = copy.back;
  });
  document.querySelectorAll('.setup-nav [data-setup-next]').forEach(button => {
    button.innerHTML = `${copy.continue} ${svgIcon('arrow-right')}`;
  });
  document.querySelectorAll('.setup-moods [data-onboarding-mood]').forEach(button => {
    button.setAttribute('aria-label', moodLabels[currentLang][button.dataset.onboardingMood]);
  });
  document.querySelectorAll('.mood-btn').forEach(button => {
    button.setAttribute('aria-label', moodLabels[currentLang][button.dataset.mood]);
  });
  renderCustomMoodEmojis();
  initPasswordScreen();
  updateTourSlide();
  showSetupStep(currentSetupStep);
}

function showSetupStep(step) {
  currentSetupStep = Math.max(0, Math.min(3, step));
  document.querySelectorAll('[data-setup-step]').forEach(panel => {
    const active = Number(panel.dataset.setupStep) === currentSetupStep;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });
  document.querySelector('.setup-card').hidden = currentSetupStep === 0;
  const progress = document.getElementById('setup-progress-label');
  progress.textContent = currentLang === 'en'
    ? `Step ${currentSetupStep + 1} of 4`
    : currentLang === 'es'
      ? `Paso ${currentSetupStep + 1} de 4`
      : `Étape ${currentSetupStep + 1} sur 4`;
  document.getElementById('setup-progress-bar').style.width = `${((currentSetupStep + 1) / 4) * 100}%`;
}

function updateTourSlide() {
  const slide = tourSlides[currentTourSlide];
  if (!slide) return;
  document.getElementById('tour-icon').innerHTML = `<use href="#icon-${slide.icon}"></use>`;
  document.getElementById('tour-title').textContent = slide.title[currentLang];
  document.getElementById('tour-description').textContent = slide.description[currentLang];
  document.getElementById('tour-count').textContent = `${String(currentTourSlide + 1).padStart(2, '0')} / ${String(tourSlides.length).padStart(2, '0')}`;
  document.getElementById('tour-back').disabled = currentTourSlide === 0;
  document.getElementById('tour-next').innerHTML = currentTourSlide === tourSlides.length - 1
    ? `${currentLang === 'en' ? 'Continue setup' : currentLang === 'es' ? 'Continuar' : 'Continuer'} ${svgIcon('arrow-right')}`
    : `${currentLang === 'en' ? 'Next' : currentLang === 'es' ? 'Siguiente' : 'Suivant'} ${svgIcon('arrow-right')}`;
}

document.getElementById('tour-back').addEventListener('click', () => {
  currentTourSlide = Math.max(0, currentTourSlide - 1);
  updateTourSlide();
});

document.getElementById('tour-next').addEventListener('click', () => {
  if (currentTourSlide === tourSlides.length - 1) {
    showSetupStep(1);
    return;
  }
  currentTourSlide++;
  updateTourSlide();
});

document.getElementById('tour-skip').addEventListener('click', () => {
  showSetupStep(1);
});

document.querySelectorAll('[data-setup-next]').forEach(button => {
  button.addEventListener('click', () => showSetupStep(currentSetupStep + 1));
});

document.querySelectorAll('[data-setup-back]').forEach(button => {
  button.addEventListener('click', () => showSetupStep(currentSetupStep - 1));
});

document.getElementById('enable-notifications-btn').addEventListener('click', async event => {
  if (!('Notification' in window)) {
    document.getElementById('notification-help').textContent = currentLang === 'en'
      ? 'Notifications are not supported by this browser.'
      : currentLang === 'es'
        ? 'Este navegador no admite notificaciones.'
        : 'Les notifications ne sont pas prises en charge par ce navigateur.';
    return;
  }
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isInstalled = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (isIOS && !isInstalled) {
    document.getElementById('notification-help').textContent = currentLang === 'en'
      ? 'Install Intima from Safari using Share → Add to Home Screen, then allow notifications.'
      : currentLang === 'es'
        ? 'Instala Intima desde Safari con Compartir → Añadir a pantalla de inicio y permite las notificaciones.'
        : 'Installe Intima depuis Safari avec Partager → Sur l’écran d’accueil, puis autorise les notifications.';
    return;
  }
  const button = event.currentTarget;
  const permission = await Notification.requestPermission();
  if (permission === 'granted') {
    localStorage.setItem('intima-reminders-enabled', 'true');
    button.dataset.enabled = 'true';
    document.getElementById('notification-help').textContent = currentLang === 'en'
      ? 'Notifications are enabled. The reminder will be shown when Intima can run.'
      : currentLang === 'es'
        ? 'Las notificaciones están activadas. El recordatorio aparecerá cuando Intima pueda ejecutarse.'
        : 'Notifications activées. Le rappel sera affiché lorsque Intima pourra s’exécuter.';
    scheduleReminder();
  } else {
    document.getElementById('notification-help').textContent = currentLang === 'en'
      ? 'Permission was not granted. You can enable it later in your browser settings.'
      : currentLang === 'es'
        ? 'No se concedió el permiso. Puedes activarlo más tarde en la configuración del navegador.'
        : 'Autorisation non accordée. Tu peux l’activer plus tard dans les réglages du navigateur.';
  }
});

//  Démarrage après mot de passe
document.getElementById('start-btn').addEventListener('click', async () => {
  const aliasInput = document.getElementById('user-alias');
  const alias = aliasInput.value.trim() || 'Intima';

  userAlias = alias;
  localStorage.setItem('intima-alias', alias);
  localStorage.setItem(`intima-alias:${localStorage.getItem('intima-username')}`, alias);
  localStorage.setItem('intima-lang', document.getElementById('lang-select').value);
  localStorage.setItem('intima-reminder-time', document.getElementById('reminder-time').value || '19:00');
  localStorage.setItem('intima-reminders-enabled', document.getElementById('enable-notifications-btn').dataset.enabled === 'true');

  const loaded = await loadEntries();
  if (!loaded) return;
  document.getElementById('welcome-screen').classList.remove('active');
  document.getElementById('journal-screen').classList.add('active');
  const reflection = document.getElementById('setup-reflection').value.trim();
  if (selectedSetupMood || reflection) {
    const moodKey = selectedSetupMood && selectedSetupMood !== 'custom' ? selectedSetupMood : 'peace';
    const moodEmoji = selectedSetupMood === 'custom'
      ? selectedSetupMoodEmoji
      : moodEmojis[moodKey];
    entries.push({
      title: currentLang === 'en' ? 'Daily check-in' : currentLang === 'es' ? 'Registro diario' : 'Point du jour',
      content: reflection || (selectedSetupMood === 'custom' ? moodEmoji : moodLabels[currentLang][moodKey]),
      reflection,
      moodKey: selectedSetupMood === 'custom' ? 'custom' : moodKey,
      mood: selectedSetupMood === 'custom' ? moodEmoji : moodLabels[currentLang][moodKey],
      moodEmoji,
      tags: [],
      image: null,
      date: new Date().toISOString(),
      pinned: false
    });
    await saveEntries();
    await loadEntries();
  }
  localStorage.setItem('intima-onboarding-complete', 'true');
  updateUITexts();
  syncCloudJournal();
  checkReminder();
});

async function encryptData(data, password = userPassword) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('Secure local storage requires HTTPS or localhost.');
  }
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveJournalKey(salt, password);
  const ciphertext = new Uint8Array(await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(data))
  ));
  const payload = new Uint8Array(salt.length + iv.length + ciphertext.length);
  payload.set(salt);
  payload.set(iv, salt.length);
  payload.set(ciphertext, salt.length + iv.length);
  return `v2:${bytesToBase64(payload)}`;
}

async function decryptData(encrypted) {
  if (!encrypted) return null;
  if (encrypted.startsWith('v2:')) {
    const payload = Uint8Array.from(atob(encrypted.slice(3)), character => character.charCodeAt(0));
    if (payload.length < 29) throw new Error('The saved journal data is incomplete.');
    const salt = payload.slice(0, 16);
    const iv = payload.slice(16, 28);
    const ciphertext = payload.slice(28);
    const key = await deriveJournalKey(salt);
    const plaintext = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    return JSON.parse(new TextDecoder().decode(plaintext));
  }
  if (!window.CryptoJS) {
    throw new Error('This journal uses an older format. Reconnect once to migrate it safely.');
  }
  const digest = new Uint8Array(await window.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${userPassword}${userAlias}`)
  ));
  const legacyKey = bytesToHex(digest);
  const plaintext = window.CryptoJS.AES.decrypt(encrypted, legacyKey).toString(window.CryptoJS.enc.Utf8);
  if (!plaintext) throw new Error('The saved journal could not be decrypted.');
  return JSON.parse(plaintext);
}

function getMoodKey(entry) {
  if (entry.moodKey === 'custom') return null;
  if (entry.moodKey && moodEmojis[entry.moodKey]) return entry.moodKey;
  return legacyMoodKeys[entry.mood] || null;
}

function normalizeEmoji(value) {
  const emoji = typeof value === 'string' ? value.trim() : '';
  const emojiSequence = /^(?:[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]+|[0-9#*]\uFE0F?\u20E3)$/u;
  if (!emoji || emoji.length > 16 || !emojiSequence.test(emoji)) return null;
  const flag = /^[\u{1F1E6}-\u{1F1FF}]{2}$/u.test(emoji);
  const keycap = /^[0-9#*]\uFE0F?\u20E3$/u.test(emoji);
  const hasEmojiBase = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(emoji);
  if (!flag && !keycap && !hasEmojiBase) return null;

  if (typeof Intl.Segmenter === 'function') {
    const segments = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(emoji));
    if (segments.length !== 1) return null;
  } else if (!emoji.includes('\u200D') && Array.from(emoji).length > 2 && !flag && !keycap) {
    return null;
  }

  return emoji;
}

function customMoodStorageKey() {
  return `intima-custom-moods:${localStorage.getItem('intima-username') || 'local'}`;
}

function getCustomMoodEmojis() {
  const stored = localStorage.getItem(customMoodStorageKey());
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new TypeError('Expected an array of custom mood emojis.');
    return Array.from(new Set(parsed.map(normalizeEmoji).filter(Boolean))).slice(0, 24);
  } catch (error) {
    console.error('Could not read the saved custom mood emojis.', error);
    return [];
  }
}

function customMoodCopy() {
  return {
    fr: { label: 'Mon emoji', group: 'Mes emojis personnalisés', placeholder: '😊', add: 'Ajouter cet emoji', invalid: 'Choisis un seul emoji valide.', saved: 'Cet emoji est déjà dans tes favoris.' },
    en: { label: 'My emoji', group: 'My custom emojis', placeholder: '😊', add: 'Add this emoji', invalid: 'Choose one valid emoji.', saved: 'This emoji is already in your favorites.' },
    es: { label: 'Mi emoji', group: 'Mis emojis personalizados', placeholder: '😊', add: 'Añadir este emoji', invalid: 'Elige un solo emoji válido.', saved: 'Este emoji ya está en tus favoritos.' }
  }[currentLang];
}

function renderCustomMoodEmojis() {
  const copy = customMoodCopy();
  const savedEmojis = getCustomMoodEmojis();
  document.querySelectorAll('[data-custom-mood-list]').forEach(list => {
    list.replaceChildren();
    list.setAttribute('aria-label', copy.group);
    savedEmojis.forEach(emoji => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'custom-mood-option';
      option.dataset.moodOption = '';
      option.dataset.customMoodOption = 'true';
      option.dataset.moodEmoji = emoji;
      option.textContent = emoji;
      option.setAttribute('aria-label', `${copy.label}: ${emoji}`);
      option.setAttribute('aria-pressed', 'false');
      list.appendChild(option);
    });
  });

  document.querySelectorAll('[data-custom-mood-label]').forEach(label => {
    label.textContent = copy.label;
  });
  document.querySelectorAll('[data-custom-mood-input]').forEach(input => {
    input.placeholder = copy.placeholder;
    input.setAttribute('aria-label', copy.label);
  });
  document.querySelectorAll('[data-custom-mood-add]').forEach(button => {
    button.title = copy.add;
    button.setAttribute('aria-label', copy.add);
  });
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('app-toast');
  if (!toast) {
    console.error('The app toast region is missing.');
    return;
  }

  window.clearTimeout(toastTimer);
  window.clearTimeout(toastHideTimer);
  toast.textContent = message;
  toast.dataset.type = type;
  toast.setAttribute('aria-live', type === 'error' ? 'assertive' : 'polite');
  toast.hidden = false;
  window.requestAnimationFrame(() => toast.classList.add('visible'));
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('visible');
    toastHideTimer = window.setTimeout(() => {
      if (!toast.classList.contains('visible')) toast.hidden = true;
    }, 220);
  }, type === 'error' ? 4500 : 3200);
}

function selectMoodOption(button) {
  const picker = button.closest('[data-mood-picker]');
  if (!picker) return;
  picker.querySelectorAll('[data-mood-option]').forEach(option => {
    const selected = option === button;
    option.classList.toggle('selected', selected);
    option.setAttribute('aria-pressed', String(selected));
  });

  if (picker.dataset.moodPicker === 'setup') {
    selectedSetupMood = button.dataset.customMoodOption === 'true'
      ? 'custom'
      : button.dataset.moodKey;
    selectedSetupMoodEmoji = button.dataset.customMoodOption === 'true'
      ? normalizeEmoji(button.dataset.moodEmoji)
      : moodEmojis[selectedSetupMood];
  }
}

function addCustomMoodEmoji(input, picker) {
  const emoji = normalizeEmoji(input.value);
  const error = picker.querySelector('[data-custom-mood-error]');
  const copy = customMoodCopy();
  if (!emoji) {
    error.textContent = copy.invalid;
    error.hidden = false;
    return;
  }

  const savedEmojis = getCustomMoodEmojis();
  if (savedEmojis.includes(emoji)) {
    error.textContent = copy.saved;
    error.hidden = false;
    return;
  }
  if (savedEmojis.length >= 24) {
    error.textContent = currentLang === 'en'
      ? 'You can save up to 24 custom emojis.'
      : currentLang === 'es'
        ? 'Puedes guardar hasta 24 emojis personalizados.'
        : 'Tu peux enregistrer jusqu’à 24 emojis personnalisés.';
    error.hidden = false;
    return;
  }

  savedEmojis.push(emoji);
  localStorage.setItem(customMoodStorageKey(), JSON.stringify(savedEmojis));
  renderCustomMoodEmojis();
  const newOption = Array.from(picker.querySelectorAll('[data-custom-mood-option]'))
    .find(option => option.dataset.moodEmoji === emoji);
  if (newOption) selectMoodOption(newOption);
  input.value = '';
  error.hidden = true;
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function getMoodEmoji(entry) {
  const customEmoji = normalizeEmoji(entry.moodEmoji);
  if (customEmoji) return customEmoji;
  const moodKey = getMoodKey(entry);
  return moodKey ? moodEmojis[moodKey] : null;
}

function getMoodMarkup(entry) {
  const moodKey = getMoodKey(entry);
  const emoji = getMoodEmoji(entry);
  if (!emoji) return '';
  const label = moodKey ? moodLabels[currentLang][moodKey] : customMoodCopy().label;
  return `<span class="mood-emoji" aria-hidden="true">${escapeHTML(emoji)}</span><span>${label}</span>`;
}

function setCloudStatus(state, message) {
  const status = document.getElementById('cloud-status');
  if (!status) return;
  status.dataset.state = state;
  status.textContent = message;
}

async function syncCloudJournal() {
  if (!userPassword || !userAlias || !window.IntimaCloud) return;
  if (!navigator.onLine) {
    setCloudStatus('local', 'Hors ligne — journal enregistré sur cet appareil');
    return;
  }
  setCloudStatus('syncing', 'Synchronisation avec Firebase…');

  try {
    const remoteEntries = await window.IntimaCloud.readJournal();
    if (remoteEntries) {
      if (!Array.isArray(remoteEntries)) {
        throw new Error('Firebase a renvoyé un format de journal invalide.');
      }
      const mergedEntries = new Map();
      [...remoteEntries, ...entries].forEach(entry => {
        mergedEntries.set(entry.id || `${entry.date}|${entry.title}`, entry);
      });
      entries = Array.from(mergedEntries.values());
      localStorage.setItem('intima-entries', await encryptData(entries));
      showEntries(entries);
      updateStats();
      updateFilterTags();
    }

    await window.IntimaCloud.saveJournal(entries);
    setCloudStatus('synced', 'Journal synchronisé avec Firebase');
  } catch (error) {
    console.error('Firebase journal sync failed.', error);
    setCloudStatus('error', `Synchronisation indisponible : ${error.message}`);
  }
}

async function saveCloudJournal() {
  if (!userPassword || !userAlias || !window.IntimaCloud) return;
  if (!navigator.onLine) {
    setCloudStatus('local', 'Hors ligne — journal enregistré sur cet appareil');
    return;
  }
  setCloudStatus('syncing', 'Synchronisation avec Firebase…');
  try {
    if (JSON.stringify(entries).length > 900000) {
      throw new Error('Le journal est trop volumineux pour Firestore. Exporte-le pour en garder une copie.');
    }
    await window.IntimaCloud.saveJournal(entries);
    setCloudStatus('synced', 'Journal synchronisé avec Firebase');
  } catch (error) {
    console.error('Firebase journal save failed.', error);
    setCloudStatus('error', `Sauvegarde cloud indisponible : ${error.message}`);
  }
}

function hasEntryForToday() {
  const today = new Date().toDateString();
  return entries.some(entry => new Date(entry.date).toDateString() === today);
}

function showJournalReminder() {
  const registration = navigator.serviceWorker && navigator.serviceWorker.ready;
  if (registration) {
    registration.then(serviceWorkerRegistration => serviceWorkerRegistration.showNotification('Intima', {
      body: currentLang === 'en'
        ? 'Take a moment to write in your journal today.'
        : currentLang === 'es'
          ? 'Tómate un momento para escribir en tu diario hoy.'
          : "Prends un moment pour écrire dans ton journal aujourd'hui.",
      icon: './assets/icons/icon-192x192.png',
      badge: './assets/icons/icon-192x192.png',
      tag: 'intima-daily-reminder',
      data: { url: './' }
    })).catch(error => console.error('Could not show the journal reminder.', error));
    return;
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Intima', { body: 'Prends un moment pour écrire dans ton journal.' });
  }
}

function scheduleReminder() {
  if (reminderTimer) window.clearTimeout(reminderTimer);
  if (localStorage.getItem('intima-reminders-enabled') !== 'true' ||
      !('Notification' in window) ||
      Notification.permission !== 'granted' ||
      entries.length === 0) {
    localStorage.removeItem('intima-next-reminder');
    return;
  }

  const now = new Date();
  const [hours, minutes] = (localStorage.getItem('intima-reminder-time') || '19:00')
    .split(':')
    .map(Number);
  const reminder = new Date(now);
  reminder.setDate(reminder.getDate() + 1);
  reminder.setHours(hours || 0, minutes || 0, 0, 0);
  localStorage.setItem('intima-next-reminder', reminder.toISOString());
  reminderTimer = window.setTimeout(() => {
    if (!hasEntryForToday()) showJournalReminder();
    localStorage.removeItem('intima-next-reminder');
  }, Math.min(reminder.getTime() - now.getTime(), 2147483647));
}

function checkReminder() {
  if (localStorage.getItem('intima-reminders-enabled') !== 'true' ||
      !('Notification' in window) ||
      Notification.permission !== 'granted') return;
  const dueAt = localStorage.getItem('intima-next-reminder');
  if (dueAt && new Date(dueAt) <= new Date() && !hasEntryForToday()) {
    showJournalReminder();
    localStorage.removeItem('intima-next-reminder');
  } else if (dueAt) {
    const delay = new Date(dueAt).getTime() - Date.now();
    reminderTimer = window.setTimeout(checkReminder, Math.min(delay, 2147483647));
  }
}

async function saveEntries() {
  try {
    localStorage.setItem('intima-entries', await encryptData(entries));
    scheduleReminder();
    await saveCloudJournal();
    return true;
  } catch (error) {
    console.error('Could not save the journal locally.', error);
    setCloudStatus('error', `Enregistrement local impossible : ${error.message}`);
    return false;
  }
}

//  Gestion des entrées
async function loadEntries() {
  const encrypted = localStorage.getItem('intima-entries');
  try {
    const storedEntries = await decryptData(encrypted);
    if (storedEntries !== null && !Array.isArray(storedEntries)) {
      throw new Error('The saved journal has an invalid format.');
    }
    entries = storedEntries || [];
  } catch (error) {
    console.error('Could not load the local journal.', error);
    setCloudStatus('error', `Journal local inaccessible : ${error.message}`);
    return false;
  }
  showEntries(entries);
  updateStats();
  updateFilterTags();
  return true;
}

function showEntries(entriesToShow) {
  const container = document.getElementById('entries-container');
  container.innerHTML = '';

  if (entriesToShow.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">${svgIcon('pen-to-square')}</div>
        <p>${t('noEntries')}</p>
      </div>
    `;
    return;
  }

  // Trier: épinglés en premier, puis par date
  const sortedEntries = [...entriesToShow].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.date) - new Date(a.date);
  });

  sortedEntries.forEach(entry => {
    const realIndex = entries.indexOf(entry);
    const card = document.createElement('div');
    card.className = 'entry-card' + (entry.pinned ? ' pinned' : '');
    card.onclick = () => openReadModal(realIndex);
    if (entry.pinned) {
      const pin = document.createElement('span');
      pin.className = 'pin-badge';
      pin.innerHTML = svgIcon('thumbtack');
      card.appendChild(pin);
    }

    const title = document.createElement('h3');
    title.textContent = entry.title || 'Sans titre';
    const date = document.createElement('div');
    date.className = 'date';
    date.textContent = new Date(entry.date).toLocaleDateString(currentLang, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const mood = document.createElement('div');
    mood.className = 'mood';
    mood.innerHTML = getMoodMarkup(entry);
    card.append(title, date, mood);

    if (entry.tags && entry.tags.length > 0) {
      const tagsContainer = document.createElement('div');
      tagsContainer.className = 'entry-tags';
      entry.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'entry-tag';
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
      });
      card.appendChild(tagsContainer);
    }
    if (entry.image) {
      const image = document.createElement('img');
      image.src = entry.image;
      image.className = 'entry-card-image';
      image.alt = '';
      card.appendChild(image);
    }
    if (entry.reflection) {
      const reflection = document.createElement('p');
      reflection.className = 'entry-reflection';
      reflection.textContent = entry.reflection;
      card.appendChild(reflection);
    }
    const content = document.createElement('p');
    content.textContent = entry.content || '';
    card.appendChild(content);
    container.appendChild(card);
  });
}

//  Nouvelle entrée
document.getElementById('new-entry-btn').addEventListener('click', () => {
  currentEditingIndex = null;
  document.getElementById('modal-title').textContent = currentLang === 'en' ? 'New entry' : currentLang === 'es' ? 'Nueva entrada' : 'Nouvelle entrée';
  document.getElementById('entry-title').value = '';
  document.getElementById('entry-content').value = '';
  document.getElementById('entry-reflection').value = '';
  document.getElementById('entry-tags').value = '';
  document.getElementById('image-preview').innerHTML = '';
  document.querySelectorAll('#entry-modal [data-mood-option]').forEach(button => {
    button.classList.remove('selected');
    button.setAttribute('aria-pressed', 'false');
  });
  document.querySelectorAll('#entry-modal [data-custom-mood-input]').forEach(input => {
    input.value = '';
  });
  document.querySelectorAll('#entry-modal [data-custom-mood-error]').forEach(error => {
    error.hidden = true;
  });
  document.getElementById('entry-modal').style.display = 'block';
});

// Sélection des humeurs et emojis personnalisés
document.querySelectorAll('[data-mood-picker]').forEach(picker => {
  picker.addEventListener('click', event => {
    const option = event.target.closest('[data-mood-option]');
    if (option && picker.contains(option)) selectMoodOption(option);
  });
});

document.querySelectorAll('[data-custom-mood-add]').forEach(button => {
  button.addEventListener('click', () => {
    const picker = button.closest('[data-mood-picker]');
    addCustomMoodEmoji(picker.querySelector('[data-custom-mood-input]'), picker);
  });
});

document.querySelectorAll('[data-custom-mood-input]').forEach(input => {
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      input.closest('[data-mood-picker]').querySelector('[data-custom-mood-add]').click();
    }
  });
  input.addEventListener('input', () => {
    input.closest('[data-mood-picker]').querySelector('[data-custom-mood-error]').hidden = true;
  });
});

//  Upload d'image
document.getElementById('entry-image').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    const preview = document.getElementById('image-preview');
    preview.innerHTML = `
      <img src="${event.target.result}" alt="Aperçu">
      <button onclick="document.getElementById('image-preview').innerHTML=''; document.getElementById('entry-image').value='';">
        ${svgIcon('xmark')} Retirer l'image
      </button>
    `;
  };
  reader.readAsDataURL(file);
});

document.querySelector('.image-upload-label').addEventListener('click', () => {
  document.getElementById('entry-image').click();
});

//  Sauvegarde d'entrée
document.getElementById('save-entry-btn').addEventListener('click', async () => {
  const title = document.getElementById('entry-title').value.trim();
  const content = document.getElementById('entry-content').value.trim();
  const reflection = document.getElementById('entry-reflection').value.trim();
  const tagsInput = document.getElementById('entry-tags').value.trim();
  const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(t => t) : [];
  const moodBtn = document.querySelector('#entry-modal [data-mood-picker] [data-mood-option].selected');
  const isCustomMood = moodBtn && moodBtn.dataset.customMoodOption === 'true';
  const moodKey = moodBtn
    ? (isCustomMood ? 'custom' : moodBtn.dataset.moodKey)
    : 'peace';
  const moodEmoji = moodBtn
    ? (isCustomMood ? normalizeEmoji(moodBtn.dataset.moodEmoji) : moodEmojis[moodKey])
    : moodEmojis.peace;
  const imagePreview = document.querySelector('#image-preview img');
  const image = imagePreview ? imagePreview.src : null;

  if (!content && !reflection) {
    showToast(currentLang === 'en' ? 'Write a reflection or a journal entry first.' : currentLang === 'es' ? 'Escribe una reflexión o una entrada primero.' : 'Écris une réflexion ou une entrée avant de continuer.', 'error');
    return;
  }

  const entry = {
    id: currentEditingIndex !== null
      ? entries[currentEditingIndex].id
      : (window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`),
    title: title || (currentLang === 'en' ? 'Untitled' : currentLang === 'es' ? 'Sin título' : 'Sans titre'),
    content,
    reflection,
    moodKey,
    mood: isCustomMood ? moodEmoji : moodLabels[currentLang][moodKey],
    moodEmoji,
    tags,
    image,
    date: currentEditingIndex !== null ? entries[currentEditingIndex].date : new Date().toISOString(),
    pinned: false
  };

  if (currentEditingIndex !== null) {
    entry.pinned = entries[currentEditingIndex].pinned;
    entries[currentEditingIndex] = entry;
  } else {
    // Nouvelle entrée
    entries.push(entry);
  }

  await saveEntries();
  document.getElementById('entry-modal').style.display = 'none';
  currentEditingIndex = null;
  await loadEntries();
});

document.getElementById('daily-checkin-btn').addEventListener('click', () => {
  document.getElementById('new-entry-btn').click();
  document.getElementById('entry-title').focus();
});

//  Lecture d'entrée
function openReadModal(index) {
  currentEditingIndex = index;
  const entry = entries[index];
  
  document.getElementById('read-title').textContent = entry.title;
  document.getElementById('read-date').textContent = new Date(entry.date).toLocaleDateString(currentLang, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  document.getElementById('read-mood').innerHTML = getMoodMarkup(entry);
  const reflection = document.getElementById('read-reflection');
  if (reflection) reflection.textContent = entry.reflection || '';
  
  const tagsContainer = document.getElementById('read-tags');
  if (entry.tags && entry.tags.length > 0) {
    tagsContainer.replaceChildren();
    entry.tags.forEach(tag => {
      const tagElement = document.createElement('span');
      tagElement.className = 'entry-tag';
      tagElement.textContent = tag;
      tagsContainer.appendChild(tagElement);
    });
  } else {
    tagsContainer.replaceChildren();
  }
  
  const imageContainer = document.getElementById('read-image');
  if (entry.image) {
    imageContainer.innerHTML = `<img src="${entry.image}" alt="Image">`;
  } else {
    imageContainer.innerHTML = '';
  }
  
  document.getElementById('read-content').textContent = entry.content;
  document.getElementById('pin-entry-btn').innerHTML = svgIcon('thumbtack', entry.pinned ? 'pinned-icon' : '');
  
  document.getElementById('read-modal').style.display = 'block';
}

//  Épingler
document.getElementById('pin-entry-btn').addEventListener('click', async () => {
  if (currentEditingIndex !== null) {
    entries[currentEditingIndex].pinned = !entries[currentEditingIndex].pinned;
    await saveEntries();
    document.getElementById('read-modal').style.display = 'none';
    await loadEntries();
  }
});

//  Modifier
document.getElementById('edit-entry-btn').addEventListener('click', () => {
  if (currentEditingIndex !== null) {
    const entry = entries[currentEditingIndex];
    
    document.getElementById('modal-title').textContent = currentLang === 'en' ? 'Edit entry' : currentLang === 'es' ? 'Editar entrada' : 'Modifier mon entrée';
    document.getElementById('entry-title').value = entry.title;
    document.getElementById('entry-content').value = entry.content;
    document.getElementById('entry-reflection').value = entry.reflection || '';
    document.getElementById('entry-tags').value = entry.tags ? entry.tags.join(', ') : '';
    document.querySelectorAll('#entry-modal [data-mood-option]').forEach(button => {
      button.classList.remove('selected');
      button.setAttribute('aria-pressed', 'false');
    });
    
    // Sélectionner l'humeur
    const moodKey = getMoodKey(entry);
    const moodEmoji = getMoodEmoji(entry);
    if (moodKey) {
      const moodBtn = document.querySelector(`#entry-modal [data-mood-key="${moodKey}"]`);
      if (moodBtn) selectMoodOption(moodBtn);
    } else if (moodEmoji) {
      const savedEmojis = getCustomMoodEmojis();
      if (!savedEmojis.includes(moodEmoji)) {
        savedEmojis.push(moodEmoji);
        localStorage.setItem(customMoodStorageKey(), JSON.stringify(savedEmojis.slice(-24)));
        renderCustomMoodEmojis();
      }
      const customOption = Array.from(document.querySelectorAll('#entry-modal [data-custom-mood-option]'))
        .find(option => option.dataset.moodEmoji === moodEmoji);
      if (customOption) selectMoodOption(customOption);
    }
    
    // Afficher l'image si elle existe
    const imagePreview = document.getElementById('image-preview');
    if (entry.image) {
      imagePreview.innerHTML = `
        <img src="${entry.image}" alt="Image">
        <button onclick="document.getElementById('image-preview').innerHTML=''; document.getElementById('entry-image').value='';">
          ${svgIcon('xmark')} Retirer l'image
        </button>
      `;
    } else {
      imagePreview.innerHTML = '';
    }
    
    document.getElementById('read-modal').style.display = 'none';
    document.getElementById('entry-modal').style.display = 'block';
  }
});

//  Supprimer
document.getElementById('delete-entry-btn').addEventListener('click', async () => {
  if (currentEditingIndex !== null) {
    if (confirm(t('deleteConfirm'))) {
      entries.splice(currentEditingIndex, 1);
      await saveEntries();
      document.getElementById('read-modal').style.display = 'none';
      await loadEntries();
    }
  }
});

//  Recherche
document.getElementById('search-box').addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  filterAndShowEntries(searchTerm, activeFilters);
});

//  Filtres par tags
function updateFilterTags() {
  const allTags = new Set();
  entries.forEach(entry => {
    if (entry.tags) {
      entry.tags.forEach(tag => allTags.add(tag));
    }
  });
  
  const filterContainer = document.getElementById('filter-tags');
  filterContainer.innerHTML = '';
  
  allTags.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-filter';
    btn.innerHTML = `${svgIcon('tag')} `;
    btn.append(document.createTextNode(tag));
    btn.onclick = () => toggleFilter(tag, btn);
    filterContainer.appendChild(btn);
  });
}

function toggleFilter(tag, btn) {
  const index = activeFilters.indexOf(tag);
  if (index > -1) {
    activeFilters.splice(index, 1);
    btn.classList.remove('active');
  } else {
    activeFilters.push(tag);
    btn.classList.add('active');
  }
  
  const searchTerm = document.getElementById('search-box').value.toLowerCase();
  filterAndShowEntries(searchTerm, activeFilters);
}

document.getElementById('clear-filters-btn').addEventListener('click', () => {
  activeFilters = [];
  document.getElementById('search-box').value = '';
  document.querySelectorAll('.tag-filter').forEach(btn => btn.classList.remove('active'));
  showEntries(entries);
});

function filterAndShowEntries(searchTerm, filters) {
  let filtered = entries;
  
  // Filtrer par recherche
  if (searchTerm) {
    filtered = filtered.filter(entry => 
      (entry.title || '').toLowerCase().includes(searchTerm) ||
      (entry.content || '').toLowerCase().includes(searchTerm) ||
      (entry.reflection || '').toLowerCase().includes(searchTerm) ||
      (entry.tags && entry.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
    );
  }
  
  // Filtrer par tags
  if (filters.length > 0) {
    filtered = filtered.filter(entry =>
      entry.tags && filters.every(filter => entry.tags.includes(filter))
    );
  }
  
  showEntries(filtered);
}

//  Statistiques
function updateStats() {
  const total = entries.length;
  document.getElementById('stat-total').textContent = total;
  
  // Entrées ce mois-ci
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonth = entries.filter(entry => {
    const date = new Date(entry.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  }).length;
  document.getElementById('stat-month').textContent = thisMonth;
  
  // Humeur dominante
  const moodCount = {};
  entries.forEach(entry => {
    const moodKey = getMoodKey(entry);
    const moodEmoji = getMoodEmoji(entry);
    const moodToken = moodKey || (moodEmoji ? `custom:${moodEmoji}` : null);
    if (moodToken) moodCount[moodToken] = (moodCount[moodToken] || 0) + 1;
  });
  const dominantMood = Object.keys(moodCount).reduce((a, b) => 
    moodCount[a] > moodCount[b] ? a : b, null
  );
  document.getElementById('stat-mood').textContent = dominantMood
    ? (dominantMood.startsWith('custom:') ? dominantMood.slice(7) : moodEmojis[dominantMood])
    : moodEmojis.joy;
  
  // Streak (jours consécutifs)
  const streak = calculateStreak();
  document.getElementById('stat-streak').textContent = streak;
}

function calculateStreak() {
  if (entries.length === 0) return 0;
  
  const dates = entries.map(e => new Date(e.date).toDateString()).sort();
  const uniqueDates = [...new Set(dates)].sort((a, b) => new Date(b) - new Date(a));
  
  let streak = 1;
  const today = new Date().toDateString();
  
  if (uniqueDates[0] !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (uniqueDates[0] !== yesterday.toDateString()) {
      return 0;
    }
  }
  
  for (let i = 1; i < uniqueDates.length; i++) {
    const current = new Date(uniqueDates[i]);
    const previous = new Date(uniqueDates[i - 1]);
    const diffTime = previous - current;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    
    if (diffDays === 1) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

document.getElementById('stats-btn').addEventListener('click', () => {
  const panel = document.getElementById('stats-panel');
  const isActive = panel.classList.toggle('active');
  setBottomNavPressed('stats', isActive);
  updateStats();
});

function setBottomNavPressed(action, isPressed) {
  const button = document.querySelector(`#bottom-nav [data-nav-action="${action}"]`);
  if (!button) return;
  button.setAttribute('aria-pressed', String(isPressed));
  button.classList.toggle('is-active', isPressed);
}

document.getElementById('bottom-nav').addEventListener('click', event => {
  const button = event.target.closest('[data-nav-action]');
  if (!button) return;

  switch (button.dataset.navAction) {
    case 'journal':
      document.getElementById('journal-screen').scrollTo({ top: 0, behavior: 'smooth' });
      document.getElementById('stats-panel').classList.remove('active');
      setBottomNavPressed('stats', false);
      document.getElementById('search-box').blur();
      break;
    case 'search':
      document.getElementById('search-box').scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('search-box').focus();
      break;
    case 'add':
      document.getElementById('new-entry-btn').click();
      break;
    case 'stats':
      document.getElementById('stats-btn').click();
      break;
    case 'settings':
      document.getElementById('settings-btn').click();
      break;
  }
});

document.getElementById('search-box').addEventListener('focus', () => setBottomNavPressed('search', true));
document.getElementById('search-box').addEventListener('blur', () => setBottomNavPressed('search', false));

//  Thèmes
document.getElementById('theme-btn').addEventListener('click', () => {
  document.getElementById('theme-modal').style.display = 'block';
});

document.getElementById('settings-theme-btn').addEventListener('click', () => {
  document.getElementById('settings-modal').style.display = 'none';
  setBottomNavPressed('settings', false);
  document.getElementById('theme-btn').click();
});

document.querySelectorAll('.theme-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.theme;
    setTheme(theme);
    document.getElementById('theme-modal').style.display = 'none';
  });
});

document.getElementById('accent-color-input').addEventListener('input', event => {
  setAccentColor(event.target.value);
});

document.getElementById('font-style-select').addEventListener('change', event => {
  setTextStyle(event.target.value);
});

document.getElementById('text-size-select').addEventListener('change', event => {
  const size = ['normal', 'large', 'larger'].includes(event.target.value) ? event.target.value : 'normal';
  document.body.dataset.textSize = size;
  localStorage.setItem('intima-text-size', size);
});

document.getElementById('density-select').addEventListener('change', event => {
  const density = ['comfortable', 'compact'].includes(event.target.value) ? event.target.value : 'comfortable';
  document.body.dataset.density = density;
  localStorage.setItem('intima-card-density', density);
});

document.getElementById('reduce-motion-input').addEventListener('change', event => {
  document.body.dataset.reduceMotion = String(event.target.checked);
  localStorage.setItem('intima-reduce-motion', String(event.target.checked));
});

//  Paramètres
document.getElementById('settings-btn').addEventListener('click', () => {
  document.getElementById('settings-modal').style.display = 'block';
  setBottomNavPressed('settings', true);
});

document.getElementById('about-btn').addEventListener('click', () => {
  document.getElementById('settings-modal').style.display = 'none';
  document.getElementById('about-modal').style.display = 'block';
});

document.getElementById('clear-cache-btn').addEventListener('click', () => {
  if (!navigator.serviceWorker || !navigator.serviceWorker.controller) {
    showToast(currentLang === 'en' ? 'The app cache is not available yet.' : currentLang === 'es' ? 'La caché de la app aún no está disponible.' : "Le cache de l'application n'est pas encore disponible.", 'error');
    return;
  }
  navigator.serviceWorker.controller.postMessage({ type: 'CLEAR_CACHE' });
  showToast(currentLang === 'en' ? 'Cache reset requested. Reload while online to rebuild it.' : currentLang === 'es' ? 'Reinicio de caché solicitado. Recarga con conexión para reconstruirla.' : 'Réinitialisation du cache demandée. Recharge avec une connexion pour le reconstruire.', 'success');
});

document.getElementById('change-password-btn').addEventListener('click', async () => {
  const newPassword = prompt('Entre ton nouveau mot de passe (min. 4 caractères) :');
  if (newPassword && newPassword.length >= 6) {
    const confirmPassword = prompt('Confirme ton nouveau mot de passe :');
    if (newPassword === confirmPassword) {
      const username = localStorage.getItem('intima-username');
      if (username && (!navigator.onLine || !window.IntimaCloud)) {
        showToast('Connecte-toi à Internet pour modifier le mot de passe de ton compte.', 'error');
        return;
      }
      const previousPassword = userPassword;
      const previousHash = localStorage.getItem('intima-password-hash');
      const previousEntries = localStorage.getItem('intima-entries');
      try {
        const newPasswordHash = await hashPassword(newPassword);
        const encryptedEntries = await encryptData(entries, newPassword);
        localStorage.setItem('intima-entries', encryptedEntries);
        if (username) await window.IntimaCloud.updatePassword(newPassword);
        userPassword = newPassword;
        localStorage.setItem('intima-password-hash', newPasswordHash);
        await saveCloudJournal();
      } catch (error) {
        userPassword = previousPassword;
        localStorage.setItem('intima-password-hash', previousHash);
        if (previousEntries === null) localStorage.removeItem('intima-entries');
        else localStorage.setItem('intima-entries', previousEntries);
        console.error('Could not update the Intima account password.', error);
        showToast(firebaseAuthMessage(error), 'error');
        return;
      }
      
      document.getElementById('settings-modal').style.display = 'none';
      setBottomNavPressed('settings', false);
      showToast('Mot de passe changé avec succès.', 'success');
    } else {
      showToast(t('passwordMatch'), 'error');
    }
  } else if (newPassword !== null) {
    showToast('Le mot de passe doit contenir au moins 6 caractères.', 'error');
  }
});

document.getElementById('change-alias-btn').addEventListener('click', async () => {
  const newAlias = prompt('Choisis ton nouveau petit nom :', userAlias);
  if (newAlias && newAlias.trim()) {
    // Récupérer les entrées actuelles
    const currentEntries = entries;
    
    // Changer l'alias
    const previousAlias = userAlias;
    userAlias = newAlias.trim();
    
    entries = currentEntries;
    if (!await saveEntries()) {
      userAlias = previousAlias;
      return;
    }
    localStorage.setItem('intima-alias', userAlias);
    
    updateUITexts();
    document.getElementById('settings-modal').style.display = 'none';
    setBottomNavPressed('settings', false);
    showToast('Ton nouveau petit nom est enregistré.', 'success');
  }
});

document.getElementById('lock-journal-btn').addEventListener('click', () => {
  if (confirm('Verrouiller le journal ? Tu devras entrer ton mot de passe pour y accéder à nouveau.')) {
    document.getElementById('settings-modal').style.display = 'none';
    setBottomNavPressed('settings', false);
    document.getElementById('journal-screen').classList.remove('active');
    document.getElementById('password-screen').classList.add('active');
    document.getElementById('password-input').value = '';
    document.getElementById('password-error').style.display = 'none';
    initPasswordScreen();
  }
});

document.getElementById('delete-all-btn').addEventListener('click', async () => {
  const confirmation = prompt('ATTENTION ! Pour tout supprimer, tape "SUPPRIMER" :');
  if (confirmation === 'SUPPRIMER') {
    if (confirm('Es-tu vraiment sûre ? Cette action est irréversible !')) {
      let cloudDeleted = false;
      if (window.IntimaCloud && navigator.onLine) {
        try {
          await window.IntimaCloud.deleteJournal();
          cloudDeleted = true;
        } catch (error) {
          console.error('Could not delete the Firebase journal.', error);
        }
      }
      localStorage.clear();
      entries = [];
      showToast(cloudDeleted || !window.IntimaCloud
        ? 'Toutes les données de cet appareil et du cloud ont été supprimées.'
        : 'Les données locales ont été supprimées, mais la copie Firebase est toujours en ligne. Reconnecte-toi pour la supprimer.',
      cloudDeleted || !window.IntimaCloud ? 'success' : 'warning');
      window.setTimeout(() => location.reload(), 1600);
    }
  }
});

//  Export
document.getElementById('export-btn').addEventListener('click', async () => {
  if (entries.length === 0) {
    showToast('Ton journal est vide, il n\'y a rien à exporter.', 'info');
    return;
  }
  
  const dataToExport = {
    alias: userAlias,
    entries: entries,
    exportDate: new Date().toISOString(),
    version: '2.0'
  };
  
  const encrypted = await encryptData(dataToExport);
  const blob = new Blob([encrypted], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `intima-${userAlias}-${new Date().toISOString().split('T')[0]}.secret`;
  a.click();
  URL.revokeObjectURL(url);
  
  showToast(t('exportSuccess'), 'success');
});

//  Import
document.getElementById('import-btn').addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.secret';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async event => {
      const encrypted = event.target.result;
      let imported;
      try {
        imported = await decryptData(encrypted);
      } catch (error) {
        console.error('Could not decrypt the selected journal export.', error);
        showToast(t('invalidFile'), 'error');
        return;
      }
      
      if (!imported || !imported.entries) {
        showToast(t('invalidFile'), 'error');
        return;
      }

      if (confirm(`Importer ${imported.entries.length} entrées ? Cela va fusionner avec tes entrées actuelles.`)) {
        // Fusionner les entrées
        entries = [...entries, ...imported.entries];
        
        // Supprimer les doublons par date
        const uniqueEntries = [];
        const seenDates = new Set();
        entries.forEach(entry => {
          if (!seenDates.has(entry.date)) {
            seenDates.add(entry.date);
            uniqueEntries.push(entry);
          }
        });
        entries = uniqueEntries;
        
        await saveEntries();
        await loadEntries();
        showToast(t('importSuccess'), 'success');
      }
    };
    reader.readAsText(file);
  };
  input.click();
});

//  Changement de langue
document.getElementById('lang-select').addEventListener('change', e => {
  setLanguage(e.target.value);
  loadEntries();
});

document.getElementById('journal-lang-select').addEventListener('change', event => {
  setLanguage(event.target.value);
  loadEntries();
});

function closeModal(modal) {
  modal.style.display = 'none';
  if (modal.id === 'settings-modal' || modal.id === 'about-modal') {
    setBottomNavPressed('settings', false);
  }
}

//  Fermer les modaux
document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => {
    closeModal(btn.closest('.modal'));
  });
});

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    closeModal(e.target);
  }
});

//  Easter Egg
document.getElementById('easter-egg-trigger').addEventListener('click', () => {
  easterEggClicks++;
  if (easterEggClicks >= 5) {
    document.getElementById('easter-egg-message').style.display = 'block';
    easterEggClicks = 0;
    
    // Animation surprise
    document.body.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
      document.body.style.animation = '';
    }, 500);
  }
});

//  Initialisation
document.addEventListener('DOMContentLoaded', () => {
  // Charger la langue
  currentLang = localStorage.getItem('intima-lang') || 'fr';
  document.getElementById('lang-select').value = currentLang;
  document.getElementById('journal-lang-select').value = currentLang;
  setLanguage(currentLang);
  const savedReminderTime = localStorage.getItem('intima-reminder-time');
  if (savedReminderTime) document.getElementById('reminder-time').value = savedReminderTime;
  document.getElementById('enable-notifications-btn').dataset.enabled =
    localStorage.getItem('intima-reminders-enabled') === 'true' ? 'true' : 'false';
  
  // Charger le thème
  const savedTheme = localStorage.getItem('intima-theme') || 'default';
  setTheme(savedTheme);
  const savedAccent = localStorage.getItem('intima-accent-color') || '#8d5a48';
  document.getElementById('accent-color-input').value = savedAccent;
  setAccentColor(savedAccent);
  const fontStyle = localStorage.getItem('intima-font-style') || 'system';
  document.getElementById('font-style-select').value = fontStyle;
  setTextStyle(fontStyle);
  const textSize = ['normal', 'large', 'larger'].includes(localStorage.getItem('intima-text-size'))
    ? localStorage.getItem('intima-text-size')
    : 'normal';
  document.getElementById('text-size-select').value = textSize;
  document.body.dataset.textSize = textSize;
  const density = localStorage.getItem('intima-card-density') === 'compact' ? 'compact' : 'comfortable';
  document.getElementById('density-select').value = density;
  document.body.dataset.density = density;
  const reduceMotion = localStorage.getItem('intima-reduce-motion') === 'true';
  document.getElementById('reduce-motion-input').checked = reduceMotion;
  document.body.dataset.reduceMotion = String(reduceMotion);
  
  // Vérifier si un mot de passe existe
  const hasPassword = localStorage.getItem('intima-password-hash');
  userAlias = localStorage.getItem('intima-alias');
  
  if (!hasPassword) {
    // Premier lancement - créer le mot de passe
    document.getElementById('password-screen').classList.add('active');
    initPasswordScreen();
  } else {
    // Demander le mot de passe
    document.getElementById('password-screen').classList.add('active');
    initPasswordScreen();
  }
});

//  PWA Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(registration => {
        console.log('Service Worker enregistré avec succès:', registration.scope);
      })
      .catch(error => {
        console.error('Échec de l\'enregistrement du Service Worker:', error);
      });
  });
}

function updateConnectionStatus() {
  const indicator = document.getElementById('connection-indicator');
  const online = navigator.onLine;
  indicator.classList.toggle('show', !online);
  indicator.classList.toggle('offline', !online);
  indicator.classList.toggle('online', online);
  document.getElementById('connection-icon').innerHTML = online
    ? svgIcon('wifi')
    : svgIcon('wifi-slash');
  document.getElementById('connection-text').textContent = online
    ? (currentLang === 'en' ? 'Online' : currentLang === 'es' ? 'En línea' : 'En ligne')
    : (currentLang === 'en' ? 'Offline — saved on this device' : currentLang === 'es' ? 'Sin conexión — guardado en este dispositivo' : 'Hors ligne — enregistré sur cet appareil');
  document.getElementById('offline-status').textContent = online
    ? (currentLang === 'en' ? 'Ready' : currentLang === 'es' ? 'Listo' : 'Prêt')
    : (currentLang === 'en' ? 'Offline' : currentLang === 'es' ? 'Sin conexión' : 'Hors ligne');
}

window.addEventListener('online', () => {
  updateConnectionStatus();
  syncCloudJournal();
});

window.addEventListener('offline', () => {
  updateConnectionStatus();
  setCloudStatus('local', 'Hors ligne — journal enregistré sur cet appareil');
});

window.addEventListener('intima-cloud-ready', syncCloudJournal);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) checkReminder();
});

//  Drag & Drop pour réorganiser (fonctionnalité future)
// Cette fonctionnalité peut être ajoutée plus tard pour permettre
// de réorganiser les entrées par glisser-déposer

//  Tips: Appuyer sur Échap pour fermer les modaux
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.style.display = 'none';
    });
  }
});