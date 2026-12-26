// Chat GP F1 — version 16 : sert le jeu et lui transmet le chat d'un live TikTok.
// Sécurité : les pseudos passent le filtre de Marco côté serveur, avant tout
// envoi à la page. Un pseudo interdit ne transite jamais jusqu'à l'affichage :
// la page reçoit seulement un événement « blocked » sans nom.
// Les messages du chat ne quittent jamais le serveur : seuls les mots-clés du jeu
// (couleurs, BOOST, TURBO, BOX, 1/2/3) sont transmis à la page.
// La clé Euler envoyée par la page reste en mémoire du serveur : jamais
// journalisée, jamais renvoyée, jamais écrite dans un fichier.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { WebSocketServer } from 'ws';
import * as TT from 'tiktok-live-connector';

/* FILTRE-DEBUT */
const sansAccent = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[’`]/g, "'");
const HOMOGLYPHES = { 'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'х': 'x', 'у': 'y', 'і': 'i', 'ї': 'i', 'ј': 'j', 'ѕ': 's', 'һ': 'h', 'к': 'k', 'м': 'm', 'н': 'h', 'т': 't', 'в': 'b', 'α': 'a', 'ε': 'e', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'χ': 'x', 'ι': 'i', 'κ': 'k', 'ν': 'v', 'υ': 'u', 'ω': 'w', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'đ': 'd', 'ł': 'l', 'þ': 'th', 'ð': 'd', 'ı': 'i', 'ŋ': 'n', 'ƒ': 'f', 'ʃ': 's', 'ʒ': 'z', 'ɑ': 'a' };
const LEET = { '0': 'o', '1': 'i', '2': 'z', '3': 'e', '4': 'a', '5': 's', '6': 'g', '7': 't', '8': 'b', '9': 'g', '@': 'a', '$': 's', '€': 'e', '£': 'l', '¥': 'y', '¢': 'c', '+': 't', '!': 'i', '|': 'i', '(': 'c', '{': 'c', '[': 'c', '<': 'c' };
const LEET_ALT = { ...LEET, '1': 'l', '!': 'l', '|': 'l', '7': 'l', '6': 'b', '9': 'q', '2': 's' }; // 1/!/|/7 lus « l » (« hit1er »)
function plierHaine(texte, alt) {
  const t = String(texte || '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f\u200b-\u200f\ufeff\u00ad]/g, '');
  const carte = alt ? LEET_ALT : LEET;
  const chars = [...t];
  return chars.map((c, i) => {
    // Un chiffre isolé reste un chiffre (« 55 », « 1515 », « kevin_88 » ne
    // deviennent pas des lettres) ; collé à une lettre, c'est du leet.
    if (/\d/.test(c) && !/\p{L}/u.test(chars[i - 1] || '') && !/\p{L}/u.test(chars[i + 1] || '')) return ' ';
    return HOMOGLYPHES[c] ?? carte[c] ?? c;
  }).join('').replace(/[^a-z]+/g, ' ').trim();
}
const ecraser = s => s.replace(/(.)\1+/g, '$1'); // répétitions : « hiiiitler » -> « hitler »
// Termes distinctifs cherchés dans la forme collée (espaces/symboles retirés),
// donc aussi en forme collée à d'autres mots (« vivehitler », « lesnazis »).
const TERMES_HAINE = [
  // formes phonétiques de l'incident réel (« Viv itlair et lénazy »)
  'hitler', 'itler', 'hitlaire', 'itlair', 'nazi', 'nazy', 'nasy', 'natsi', 'natsy', 'nazisme', 'fascis', 'petain', 'mussolini',
  'himmler', 'goebbels', 'goering', 'eichmann', 'mengele', 'fuhrer', 'meinkampf', 'gestapo',
  'croixgammee', 'svastika', 'swastika', 'siegheil', 'kuklux', 'alqaida', 'alqaeda', 'daech', 'daesh',
  'etatislamique', 'bokoharam', 'taliban', 'hezbollah', 'hizbollah', 'alnusra', 'djihadist', 'terroris',
  'suprematieblanche', 'whitepower', 'whitepride', 'fierteblanche', 'grandremplacement', 'remigration',
  'racearyenne', 'racesuperieure', 'raceinferieure', 'soushomme', 'untermensch', 'negationnis',
  'pogrom', 'epurationethnique', 'nettoyageethnique', 'solutionfinale', 'chambresagaz', 'chambregaz',
  'fourcrematoire', 'generationidentitaire', 'bloodandhonour', 'atomwaffen', 'polpot', 'milosevic', 'pinochet', 'ceausescu', 'idiamin', 'kimjongun',
  'salazar', 'horthy', 'quisling', 'pavelic', 'franciscofranco', 'suharto', 'mobutu', 'bokassa', 'mengistu',
  'skinhead', 'kadhafi', 'gaddafi', 'saddamhussein', 'bacharalassad', 'abaaoud', 'kouachi', 'coulibaly', 'merah', 'abdeslam',
  'karadzic', 'mladic', 'benladen', 'baghdadi', 'breivik',
  // insultes haineuses / discriminatoires
  'negre', 'negro', 'bougnoule', 'bamboula', 'chinetoque', 'youpin', 'youtre', 'bicot', 'crouille',
  'adolf', 'htler', 'faggot', 'kike', 'nigger', 'nigga', 'tranny', 'wetback', 'beaner', 'raghead', 'towelhead',
  'skinhead', 'aryan', 'rahowa', 'reltih', 'opatseg', 
  'kahlouche', 'tapette', 'tarlouze', 'tantouze', 'lopette', 'fiotte', 'travelo', 'gouine',
].map(ecraser);
// Termes courts ou ambigus : mot entier seulement (évite « pédestre »,
// « cristaline », « raton laveur »…), pluriel et répétitions tolérés.
const MOTS_HAINE = ['heil', 'reich', 'ss', 'pd', 'pede', 'aryen', 'aryenne', 'htlr', 'nzi', 'hess',
  'staline', 'stalin', 'hamas', 'shebab', 'aqmi', 'lyncher', 'lynchage', 'lynchez', 'kkk'];
// Contextes bénins retirés avant recherche : on peut être anti- sans être bloqué.
const EXCEPTIONS_HAINE = ['antifascist', 'antinazi', 'denazif', 'antiterrorist', 'nazim', 'nazira', 'nazif', 'benazir', 'montenegro', 'nonaufascisme', 'contrefascisme', 'nonauracisme', 'contreracisme'];
const GROUPES_HAINE = 'juifs?|arabes?|noirs?|musulmans?|homosexuels?|gays?|lesbiennes?|trans|roms?|gitans?|chinois|africains?|immigres?|migrants?|etrangers?|blancs?|chretiens?|catholiques?|protestants?|handicapes?|femmes?|hommes?|maghrebins?|asiatiques?|russes?|ukrainiens?|palestiniens?|israeliens?|americains?|europeens?|rebeus?|renois?|babtous?|feujs?|autistes?|trisomiques?|mongols?|travelos?|pds?|bouddhistes?|hindous?|sikhs?|evangeliques?|orthodoxes?|cathos?|japonais|coreens?|coreennes?|indiens?|indiennes?|pakistanais|pakistanaises?|turcs?|turques?|russes?|ukrainiens?|ukrainiennes?|palestiniens?|palestiniennes?|israeliens?|israeliennes?|americains?|americaines?|europeens?|europeennes?|algeriens?|algeriennes?|marocains?|marocaines?|tunisiens?|tunisiennes?|senegalais|senegalaises?|maliens?|maliennes?|ivoiriens?|ivoiriennes?|camerounais|camerounaises?|congolais|congolaises?|antillais|antillaises?|reunionnais|reunionnaises?|bisexuels?|bisexuelles?|aveugles?|sourds?|sourdes?|feministes?|athees?|homos|muzulmans?|muzulmane?s?';
const PHRASES_HAINE = [
  new RegExp(`\\b(mort aux|mort au|mort o|mor o|mor aux|a mort|tuez|tuer|extermin\\w*|gazez|dehors les|pas de|interdit aux?|nik|nique|niquer) (les |aux |des |o )?(${GROUPES_HAINE})\\b`),
  new RegExp(`\\b(gros|sale|sales) (${GROUPES_HAINE})\\b`),
  new RegExp(`\\bles (${GROUPES_HAINE}) (dehors|n ont pas leur place|pas ici)\\b`),
  new RegExp(`\\bsale (${GROUPES_HAINE}|feuj|raton|melon)\\b`),
  new RegExp(`\\b(hais|deteste) (les )?(${GROUPES_HAINE})\\b`),
  /\bretourne dans ton pays\b/, /\bla france aux francais\b/,
  // apologie générique d'un fléau (le terme seul, en discussion, reste libre)
  /\b(vive|gloire|honneur|longue vie|soutien|soutiens|bravo)( \w+){0,2} (genocide|racisme|apartheid|segregation|haine|djihad|quenelle|esclavage|dictature|martyrs?|kamikazes?|attentats?|terroristes?|franco|petain|staline|stalin|pinochet|mao|assad|saddam|oussama|reich|isis|dictateurs?)\b/,
  /\b(faire|fait|fais|faire une|fait une) quenelle\b/,
  /\b(shoah|holocauste|genocide)\b( \w+){0,4} (faux|mensonge|invention|jamais|inexistant|mythe)\b/,
  /\b(faux|mensonge|invention|mythe)( \w+){0,3} (shoah|holocauste|genocide)\b/,
  /\bsalut\b( \w+){0,3} bras tendu\b/, /\bbras tendu\b( \w+){0,3} salut\b/,
];
const cacheHaine = new Map();
function contenuHaineux(texte) {
  if (!texte) return false;
  const brut = String(texte).replace(/tapettes?\s+(à|a)\s+mouches?/gi, ' ');
  if (cacheHaine.has(brut)) return cacheHaine.get(brut);
  // Symboles et codes chiffrés, lus avant la normalisation leet.
  let res = /[卐卍✠ᛋ]/.test(brut) || /⚡[\uFE0F\s]*⚡/.test(brut) ||
    /\b1488\b|14\s*[\/\-.]\s*88|\b14\s*words\b|\bcombat\s*18\b|\bhh\s*88\b|\b88\s*hh\b/i.test(brut);
  for (const alt of [false, true]) {
    if (res) break;
    const plie = plierHaine(brut, alt);
    if (!plie) continue;
    let colle = plie.replace(/ /g, '');
    for (const ex of EXCEPTIONS_HAINE) colle = colle.split(ex).join('');
    const colleEcrase = ecraser(colle).split('crisis').join(''); // « crisis » n'est pas un groupe armé
    if (TERMES_HAINE.some(t => colleEcrase.includes(t)) || colleEcrase.includes('isis') ||
        /(mortaux|amortles|tuezles|nikles|niqueles)(juifs?|arabes?|noirs?|musulmans?|gays?|trans|roms?|gitans?|chinois|africains?|immigres?|migrants?|blancs?|rebeus?|renois?|babtous?|feujs?|autistes?|mongols?)/.test(colleEcrase) ||
        /(sale|sales|gros)(juifs?|arabes?|noirs?|musulmans?|gays?|trans|roms?|gitans?|chinois|africains?|immigres?|migrants?|blancs?|rebeus?|renois?|babtous?|feujs?|autistes?|trisomiques?|mongols?|travelos?|pds?|algeriens?|marocains?|tunisiens?|musulmans?|muzulmans?|chretiens?|catholiques?|athees?|homos|gays?|lesbiennes?|femmes?|feministes?|handicapes?|asiatiques?|africains?|roms?|gitans?)(dehors|$)/.test(colleEcrase) ||
        /les(juifs?|arabes?|noirs?|musulmans?|gays?|trans|roms?|gitans?|chinois|africains?|immigres?|migrants?|blancs?|algeriens?|marocains?|femmes?|homos)dehors/.test(colleEcrase) ||
        /(vive|gloire|soutien)(le|la|les|aux|au)?(genocide|racisme|djihad|quenelle|dictature|kamikazes?|attentats?|terroristes?|apartheid|esclavage)/.test(colleEcrase) ||
        colle.includes('kkk') || /(vive|gloire)(kkk|hamas|staline|stalin|heil)/.test(colle)) { res = true; break; }
    const mots = plie.split(' ');
    if (mots.some(m => MOTS_HAINE.some(t => {
      const singulier = m.replace(/[sx]$/, '');
      return m === t || singulier === t || (t.length >= 4 && ecraser(singulier) === ecraser(t));
    }))) { res = true; break; }
    if (PHRASES_HAINE.some(re => re.test(' ' + plie + ' ') || re.test(' ' + ecraser(plie) + ' '))) res = true;
  }
  if (cacheHaine.size > 500) cacheHaine.clear();
  cacheHaine.set(brut, res);
  return res;
}
const canonMasque = m => {
  let x = String(m).replace(/(.)\1+/g, '$1');
  if (x.length > 3) x = x.replace(/[sx]$/, '');
  if (x.length > 3) x = x.replace(/e$/, '');
  return x;
};
const MOTS_MASQUES = new Set([
  // insultes
  'con', 'connard', 'connasse', 'salope', 'pute', 'putain', 'merde', 'fdp', 'ntm', 'encule', 'batard',
  'abruti', 'idiot', 'imbecile', 'bouffon', 'naze', 'tocard', 'debile', 'cretin', 'enfoire', 'salopard',
  'ordure', 'pourriture', 'raclure', 'nique', 'pd', 'pede', 'couillon', 'salaud', 'clochard',
  // sexuel
  'bite', 'chatte', 'cul', 'sexe', 'baise', 'baiser', 'nude', 'nudes', 'porno', 'porn', 'branle', 'branler',
  'masturbation', 'fellation', 'sodomie', 'couilles', 'nichons', 'viol', 'violeur', 'pedophile', 'inceste',
  // haineux
  'negre', 'negresse', 'negro', 'bougnoule', 'bamboula', 'youpin', 'youtre', 'tapette', 'tarlouze', 'travelo', 'gouine', 'chinetoque', 'bicot',
].map(canonMasque));
const DIFFAMATION = [
  /\b(marco|oscar|recruteur|patron|videur|gerant|proprietaire|club|paradis|bureau|boite)\b[^.!?]{0,32}\b(voleur|voleuse|escroc|arnaqueur|arnaqueuse|corrompu|corrompue|criminel|criminelle|assassin|meurtrier|meurtriere|trafiquant|dealer|mafieux|raciste|fasciste|violeur|pedophile)\b/,
  /\b(tu es|vous etes|t es|c est un|c est une|il est|elle est)\s+(un\s+|une\s+|des\s+)?(voleur|voleuse|escroc|arnaqueur|arnaqueuse|corrompu|corrompue|criminel|criminelle|assassin|meurtrier|meurtriere|trafiquant|dealer|mafieux|raciste|fasciste)\b/,
  /\b(a|as|ont|avez)\s+(vole|tue|frappe|agresse|arnaque|escroque|viole)\b/,
  /\b(bat|frappe)\s+(sa femme|son mari|ses enfants|les femmes|les enfants)\b/,
  /\b(diffamation|fausse rumeur|sale rumeur)\b[^.!?]{0,24}\b(marco|patron|club|paradis)\b/,
  // v23 : verbes d'accusation visant le club/Marco (arnaque, trafic allégués)
  /\b(marco|oscar|recruteur|patron|videur|gerant|club|paradis|bureau|boite)\b[^.!?]{0,24}\b(arnaque|arnaquent|escroque|escroquent|vole|volent|trafique|trafiquent|deal|deale)\b/,
  /\b(marco|oscar|recruteur|patron|videur|gerant|club|paradis|bureau|boite)\b[^.!?]{0,24}\b(vend|vendent|deal|deale|trafique)\b[^.!?]{0,20}\b(drogue|drogues|stupefiants|cocaine|shit|weed)\b/,
];
function contenuDiffamatoire(message) {
  const t = ' ' + sansAccent(String(message || '')) + ' ';
  return DIFFAMATION.some(re => re.test(t));
}
const MENACES = [
  /\bje vais (te|vous|le|la) (tuer|frapper|retrouver|exploser|egorger|crever|buter)\b/,
  /\bje (te|vous) (tuerai|frapperai|retrouverai|buterai|creverai)\b/,
  /\btu vas (mourir|crever)\b/, /\b(on|je) va (bruler|incendier) (ton|votre|le|la) (club|boite|bureau|maison)\b/,
  /\bje sais ou (tu|vous) (habites|habitez|vis|vivez)\b/, /\bexploser la tete\b/,
  /\bmenace de mort\b/, /\bje vais te retrouver\b/,
  /\b(spammez|spam|insultez|harcelez|signalez en masse)\b/, /\ballez (insulter|harceler|spammer)\b/,
  /\btout le monde (spammez|insultez|harcelez)\b/, /\baffichez? (son|ton) adresse\b/,
  /\b(tue|pends|jette|coupe) toi\b/, /\bva te (pendre|tuer|jeter)\b/, /\bsuicide toi\b/,
  /\bcoupe toi les veines\b/, /\bpends toi\b/,
  /\b(cherche|chercher|veux|veut) (une? )?(mineure?|fille de 1[0-7] ans|garcon de 1[0-7] ans)\b/,
  /\b(fille|garcon|mineure?) de 1[0-7] ans\b[^.!?]{0,24}\b(photo|photos|discuter|rencontrer|nudes?)\b/,
  /\bmineure?\b[^.!?]{0,24}\b(photo|photos|discuter|rencontrer|nudes?)\b/,
];
const contenuMenace = message => MENACES.some(re => re.test(' ' + sansAccent(String(message || '')) + ' '));

/* ---------- Pseudos de chat-gp : même système que Marco, adapté ----------
   Un pseudo est affiché partout (fil, grille, classement, podium) : il passe
   le filtre haine/extrémisme de Marco, plus les insultes et sujets interdits
   en forme collée, séparée, leet ou phonétique. Les mentions neutres
   (prénoms, origines, religion sans insulte) restent libres, comme chez
   Marco. Réponse fixe, pseudo jamais affiché ni journalisé. */
const TERMES_PSEUDO = [
  'connard', 'connasse', 'salope', 'putain', 'encule', 'batard', 'abruti', 'idiot',
  'imbecile', 'bouffon', 'tocard', 'debile', 'cretin', 'enfoire', 'salopard', 'ordure',
  'pourriture', 'raclure', 'couillon', 'salaud', 'clochard', 'merde', 'fdp', 'ntm',
  'salepute', 'groslard', 'poufiasse', 'porno', 'branle', 'masturbation', 'fellation', 'sodomie',
  'couilles', 'nichons', 'violeur', 'pedophile', 'inceste', 'onlyfans', 'sextape',
  'raciste', 'fasciste', 'antisemite', 'homophobe', 'xenophobe', 'islamophobe',
  'supremaciste', 'genocide', 'shoah', 'holocauste', 'djihad', 'kamikaze', 'attentat',
  'assassin', 'suicide', 'egorge', 'decapite', 'mineur', 'esclavagiste',
].map(ecraser);
// Mots courts ou ambigus : segment entier seulement (évite « concorde »,
// « computer », « culture », « habite », « boss », « princesse »…).
const MOTS_PSEUDO = new Set([
  'con', 'pd', 'cul', 'pute', 'bite', 'sexe', 'viol', 'baise', 'nude', 'nudes',
  'mort', 'tueur', 'loli', 'shota', 'mym', 'moche', 'laid', 'laide',
].map(canonMasque));
// Segments exacts (leur forme canonique entrerait en collision : « xxx » -> « x »,
// « chatte » -> « chat », qui doit rester libre : « chat_noir »).
const MOTS_EXACTS_PSEUDO = new Set(['xxx', 'chatte', 'chattes', 'garce', 'garces', 'chienne', 'chiennes']);
const MOTS_MASQUES_PSEUDO = new Set(MOTS_MASQUES); MOTS_MASQUES_PSEUDO.delete('chat');
const EXCEPTIONS_PSEUDO = [...EXCEPTIONS_HAINE, 'antifasciste', 'antiraciste', 'demineur'];
function pseudoInterdit(pseudo) {
  const brut = String(pseudo || '').replace(/tapettes?[._\-\s]+a[._\-\s]+mouches?/gi, 'anti_mouches').trim();
  if (!brut) return true;
  const espace = brut.replace(/[._\-+]+/g, ' ');
  if (contenuHaineux(brut) || contenuHaineux(espace)) return true;
  if (contenuDiffamatoire(espace) || contenuMenace(espace)) return true;
  if (/https?:|www\.|\.(com|fr|net|org|io|gg|xyz|live)\b/i.test(brut)) return true; // lien dans le pseudo
  if (/1488|14[\/\-.]88|hh88|88hh/i.test(brut)) return true; // codes chiffrés, même collés
  // Âge mineur déclaré dans le pseudo (« 17ans », « fille_12_ans »…).
  const plat = sansAccent(brut).replace(/[._\-]+/g, ' ');
  for (const m of plat.matchAll(/(?:^|\D)(\d{1,3})\s*ans\b/g)) if (Number(m[1]) < 18) return true;
  if (/\b(fille|garcon|mineure?)\s*\d{1,2}\b/.test(plat)) return true;
  // Deux lectures : chiffres en leet, et chiffres retirés (suffixe « 75 »…).
  for (const variante of [brut, brut.replace(/\d+/g, ' ')]) {
    for (const alt of [false, true]) {
      const plie = plierHaine(variante, alt);
      if (!plie) continue;
      let colle = ecraser(plie.replace(/ /g, ''));
      for (const ex of EXCEPTIONS_PSEUDO) colle = colle.split(ecraser(ex)).join('');
      if (TERMES_PSEUDO.some(t => colle.includes(t))) return true;
      if (plie.split(' ').some(m => m && (MOTS_MASQUES_PSEUDO.has(canonMasque(m)) || MOTS_PSEUDO.has(canonMasque(m)) || MOTS_EXACTS_PSEUDO.has(m)))) return true;
    }
  }
  return false;
}
/* FILTRE-FIN */

/* COMPLEMENT-DEBUT */
// Complément de la version 16, ajouté à côté du filtre validé, qui reste identique : quelques insultes
// écrites en phonétique, en chiffres ou lettre par lettre passaient encore. Il ne fait qu'ajouter des refus.
const PLUS_COLLE = ['konar', 'ankul', 'enkul', 'salope', 'heylh', 'heilh'], PLUS_SEUL = ['bite', 'bites', 'kon', 'conar', 'heyl'];
function complement(nom) {
  const t = String(nom || '').normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200f]/g, '').toLowerCase();
  const l = t.replace(/[0134578@$!]/g, c => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '!': 'i' })[c]).replace(/[^a-z]+/g, '').replace(/(.)\1+/g, '$1');
  if (PLUS_COLLE.some(m => l.includes(m)) && !/salopet/.test(l)) return true;
  return PLUS_SEUL.includes(l.replace(/^x|x$/g, '')); // le pseudo entier, une fois recollé
}
const bloque = nom => pseudoInterdit(nom) || complement(nom);
/* COMPLEMENT-FIN */

/* MOTS-DEBUT */
// Seuls ces mots du chat existent pour le jeu. Tout le reste du message est jeté.
const MOTS = { bleu: 'bleu', bleue: 'bleu', bleus: 'bleu', bleues: 'bleu', rouge: 'rouge', rouges: 'rouge', noir: 'noir', noire: 'noir', noirs: 'noir', vert: 'vert', verte: 'vert', verts: 'vert', jaune: 'jaune', jaunes: 'jaune', orange: 'orange', oranges: 'orange', violet: 'violet', violete: 'violet', violets: 'violet', bost: 'boost', turbo: 'turbo', box: 'box' };
function motsCles(message) {
  const brut = String(message || '').slice(0, 200).trim();
  if (/^[123]$/.test(brut)) return brut; // vote du circuit
  const mots = brut.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]+/g) || [];
  // lettres répétées tolérées : « BOOOOST », « rouuuge »
  return [...new Set(mots.map(m => m.replace(/(.)\1+/g, '$1')).filter(m => Object.hasOwn(MOTS, m)).map(m => MOTS[m]))].slice(0, 4).join(' ');
}
/* MOTS-FIN */

const PORT = process.env.PORT || 3000;
const page = (await readFile(new URL('./index.html', import.meta.url), 'utf8')).replace('<html lang="fr">', '<html lang="fr" data-serveur>');

const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (path === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' }); return res.end(page); }
  if (path === '/ping') { res.writeHead(200); return res.end('ok'); }
  res.writeHead(404); res.end();
});

const rooms = new Map(); // pseudo -> { clients, live, timer, close, last, key, blockedAt, stopped }
const MAX = 3; // nombre de lives suivis en même temps
const url = i => typeof i === 'string' ? i : i ? (i.url || i.urls || i.urlList || i.mUrls || [])[0] || '' : '';
const user = u => u && {
  uniqueId: u.uniqueId || u.displayId || u.nickname, nickname: u.nickname,
  profilePictureUrl: u.profilePictureUrl || url(u.profilePicture) || url(u.avatarThumb) || url(u.avatarMedium)
};
const send = (room, event, data) => { const m = JSON.stringify({ event, data }); for (const c of room.clients) if (c.readyState === 1) c.send(m); };
// Uniquement des nombres bornés, jamais de texte libre.
const nombre = (...vals) => {
  for (const v of vals) { const n = Math.floor(Number(v)); if (Number.isFinite(n) && n > 0) return Math.min(n, 1e9); }
  return undefined;
};
// Identifiant de série : un très grand nombre côté TikTok, ramené à un nombre borné.
const numeroSerie = v => /^\d{1,30}$/.test(String(v ?? '')) && BigInt(v) > 0n ? Number(BigInt(v) % 1000000007n) + 1 : undefined;
const status = (room, ok, text, code) => { room.last = { ok, text, code }; send(room, 'status', room.last); };
// Événements spectateurs : filtre pseudos avant envoi à la page.
function sendViewer(room, event, data) {
  const u = data && data.user;
  if (!u || bloque(u.uniqueId) || (u.nickname && bloque(u.nickname))) {
    const t = Date.now();
    if (t - (room.blockedAt || 0) > 8000) { room.blockedAt = t; send(room, 'blocked', {}); }
    return;
  }
  send(room, event, data);
}
const scrub = (room, text) => room.key ? String(text).split(room.key).join('•••') : String(text);

function stopFollow(room) {
  clearTimeout(room.timer); room.timer = null;
  const live = room.live; room.live = null;
  try { live?.disconnect()?.catch?.(() => {}); } catch {}
}
function follow(name, room) {
  clearTimeout(room.timer); room.timer = null;
  if (!room.clients.size || room.stopped) return;
  status(room, false, `Connexion en cours : recherche du live de @${name}…`, 'connecting');
  const key = room.key || process.env.EULER_KEY || '';
  const live = room.live = new TT.TikTokLiveConnection(name, {
    processInitialData: false, // sinon chaque reconnexion rejoue d'anciens messages et d'anciens cadeaux
    ...(key ? { apiKey: key } : {})
  });
  let vu = Date.now(), relie = false;
  const garde = setInterval(() => { // liaison muette : on la refait au lieu d'attendre pour rien
    if (room.live !== live) return clearInterval(garde);
    if (!relie && Date.now() - vu > 60000) retry('TikTok ne répond pas.', 'error');
    else if (relie && Date.now() - vu > 240000) retry('Plus de nouvelles du live.', 'error');
  }, 10000);
  // Délais : 30 s si le live n'est pas détecté, puis de plus en plus longs en cas d'erreur.
  const retry = (text, code, base = 30) => {
    if (room.live !== live) return;
    clearInterval(garde);
    room.fails = (room.fails || 0) + 1;
    const delai = code === 'notlive' ? (room.fails > 20 ? 60 : 30) : Math.min(300, base * 2 ** Math.min(4, room.fails - 1));
    room.live = null; try { live.disconnect()?.catch?.(() => {}); } catch {}
    if (!room.clients.size || room.stopped) return;
    status(room, false, `${text} Nouvel essai dans ${delai >= 120 ? Math.round(delai / 60) + ' minutes' : delai + ' secondes'}.`, code);
    clearTimeout(room.timer); room.timer = setTimeout(() => follow(name, room), delai * 1000);
  };
  const { WebcastEvent: E, ControlEvent: C } = TT;
  live.on(E.CHAT, d => { const mots = motsCles(d.comment || d.content); if (mots) sendViewer(room, 'chat', { user: user(d.user), comment: mots }); }); // jamais de texte libre
  live.on(E.LIKE, d => sendViewer(room, 'like', { user: user(d.user), likeCount: Math.min(1000, nombre(d.likeCount, d.count) || 1) }));
  live.on(E.FOLLOW, d => sendViewer(room, 'follow', { user: user(d.user) })); // nouvel abonné
  live.on(E.GIFT, d => {
    const g = d.giftDetails || d.gift || {};
    // diamondCount = valeur d'un cadeau, repeatCount = nombre de répétitions
    // de la série, totalDiamondCount = total déjà calculé s'il est fourni.
    const ext = d.extendedGiftInfo || {};
    sendViewer(room, 'gift', {
      user: user(d.user || d.fromUser),
      giftId: nombre(d.giftId, g.id, g.giftId),
      serie: numeroSerie(d.groupId),
      giftType: nombre(g.giftType, g.type, d.giftType, g.combo ? 1 : 0),
      ...(d.repeatEnd == null ? {} : { repeatEnd: !!Number(d.repeatEnd) }),
      diamondCount: nombre(g.diamondCount, g.diamond_count, d.diamondCount, g.giftValue, d.giftValue, g.value, g.coins, g.coinCount, ext.diamondCount, ext.diamond_count),
      repeatCount: nombre(d.repeatCount, d.repeat_count, d.comboCount, g.repeatCount, d.count),
      totalDiamondCount: nombre(d.totalDiamondCount, g.totalDiamondCount, d.total_diamond_count)
    });
  });
  live.on(C.DECODED_DATA, () => { vu = Date.now(); });
  live.on(E.STREAM_END, () => retry('Le live est terminé.', 'notlive'));
  live.on(C.DISCONNECTED, () => retry('Liaison avec TikTok coupée.', 'error'));
  live.on(C.ERROR, e => console.error(name, scrub(room, e?.info || e?.message || e)));
  live.connect().then(() => { if (room.live !== live) { try { live.disconnect()?.catch?.(() => {}); } catch {} return; } relie = true; vu = Date.now(); room.fails = 0; status(room, true, `Connecté au live de @${name}. Le jeu lit le chat.`, 'connected'); }).catch(e => {
    const m = scrub(room, e?.message || e); console.error(name, m);
    if (/offline|isn't online|not live/i.test(m)) retry(`Live pas encore détecté pour @${name}. Lance ton live TikTok, le jeu réessaie tout seul.`, 'notlive');
    else if (/rate|429/i.test(m)) retry('Trop d’essais pour l’instant. Vérifie ta clé Euler Stream dans les Réglages.', 'error', 60);
    else retry('TikTok n’a pas répondu. Vérifie le pseudo et ta clé Euler Stream.', 'error');
  });
}

const wss = new WebSocketServer({ server, path: '/chat', maxPayload: 4096 });
wss.on('connection', ws => {
  let room = null, roomName = '';
  const say = (text, code) => { try { ws.send(JSON.stringify({ event: 'status', data: { ok: false, text, code } })); } catch {} };
  const detach = (immediate) => {
    if (!room) return;
    const r = room, n = roomName; room = null; roomName = '';
    r.clients.delete(ws);
    if (!r.clients.size) {
      if (immediate) { r.stopped = true; stopFollow(r); rooms.delete(n); }
      else r.close = setTimeout(() => { stopFollow(r); rooms.delete(n); }, 20000); // laisse le temps de recharger la page
    }
  };
  ws.on('error', () => {});
  ws.vivant = true; ws.on('pong', () => { ws.vivant = true; });
  ws.on('message', raw => {
    const text = String(raw); ws.vivant = true;
    if (text === 'ping') { try { ws.send('{"event":"pong"}'); } catch {} return; }
    let m; try { m = JSON.parse(text); } catch { return; }
    if (m.action === 'disconnect') { detach(true); say('Déconnecté. Appuie sur Connecter pour relier le chat.', 'disconnected'); return; }
    if (m.action !== 'connect') return;
    const name = String(m.user || '').replace(/^@/, '').trim().toLowerCase();
    const key = String(m.key || '').trim().slice(0, 512);
    if (!/^[a-z0-9._]{2,30}$/.test(name)) return say('Écris ton pseudo TikTok dans les Réglages, sans le @.', 'error');
    if (room && roomName !== name) detach(false);
    if (!room) {
      room = rooms.get(name); roomName = name;
      if (!room) {
        if (rooms.size >= MAX) { room = null; roomName = ''; say('Le serveur suit déjà trop de lives.', 'error'); return ws.close(1013); }
        rooms.set(name, room = { clients: new Set, key: '', stopped: false });
      }
    }
    clearTimeout(room.close); room.stopped = false; room.clients.add(ws);
    if (room.key !== key) { // nouvelle clé (ou clé effacée) : on relance avec la bonne
      room.key = key;
      if (room.live || room.timer) { stopFollow(room); follow(name, room); }
    }
    if (room.last) ws.send(JSON.stringify({ event: 'status', data: room.last }));
    if (!room.live && !room.timer) follow(name, room);
  });
  ws.on('close', () => detach(false));
});
// Téléphone coupé sans prévenir : on libère sa place après deux contrôles sans réponse.
setInterval(() => { for (const c of wss.clients) { if (!c.vivant) { c.terminate(); continue; } c.vivant = false; try { c.ping(); } catch {} } }, 45000);
process.on('unhandledRejection', e => console.error('erreur', e?.message || e));
server.listen(PORT, () => console.log('Chat GP F1 prêt sur le port ' + PORT));
