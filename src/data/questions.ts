import type { Question } from '../types'
import { easyQuestions } from './questions-easy'
import { logicQuestions } from './questions-logic'
import { mediumQuestions } from './questions-medium'

const difficultQuestionContent = [
  // Culture générale
  {
    id: 'cg-01', category: 'culture-generale',
    prompt: 'En quelle année la Magna Carta a-t-elle été scellée en Angleterre ?',
    choices: ['1066', '1215', '1314', '1492'], correctIndex: 1,
    explanation: 'La Magna Carta fut scellée par le roi Jean sans Terre à Runnymede en 1215.',
  },
  {
    id: 'cg-02', category: 'culture-generale',
    prompt: 'Quel peintre espagnol a réalisé « Les Ménines » ?',
    choices: ['Francisco de Goya', 'Le Greco', 'Diego Vélasquez', 'Bartolomé Murillo'], correctIndex: 2,
    explanation: 'Diego Vélasquez a peint « Les Ménines » en 1656 pour la cour de Philippe IV.',
  },
  {
    id: 'cg-03', category: 'culture-generale',
    prompt: 'Quelle est la capitale du Bhoutan ?',
    choices: ['Thimphou', 'Katmandou', 'Dacca', 'Lhassa'], correctIndex: 0,
    explanation: 'Thimphou est la capitale politique et administrative du Bhoutan.',
  },
  {
    id: 'cg-04', category: 'culture-generale',
    prompt: 'À quel philosophe doit-on l’ouvrage « Critique de la raison pure » ?',
    choices: ['Georg Hegel', 'Emmanuel Kant', 'Arthur Schopenhauer', 'Baruch Spinoza'], correctIndex: 1,
    explanation: 'Emmanuel Kant publie la première édition de la « Critique de la raison pure » en 1781.',
  },
  {
    id: 'cg-05', category: 'culture-generale',
    prompt: 'Quels traités mettent fin à la guerre de Trente Ans en 1648 ?',
    choices: ['Les traités d’Utrecht', 'Les traités de Tilsit', 'Les traités de Westphalie', 'Les traités de Versailles'], correctIndex: 2,
    explanation: 'Les traités de Westphalie, signés en 1648, mettent fin à la guerre de Trente Ans.',
  },
  {
    id: 'cg-06', category: 'culture-generale',
    prompt: 'Quel écrivain est l’auteur du roman « Le Maître et Marguerite » ?',
    choices: ['Mikhaïl Boulgakov', 'Boris Pasternak', 'Alexandre Soljenitsyne', 'Ivan Tourgueniev'], correctIndex: 0,
    explanation: '« Le Maître et Marguerite » est le grand roman fantastique de Mikhaïl Boulgakov.',
  },
  {
    id: 'cg-07', category: 'culture-generale',
    prompt: 'Les accords de Bretton Woods de 1944 sont à l’origine de quelles institutions ?',
    choices: ['L’ONU et l’UNESCO', 'Le FMI et la Banque mondiale', 'L’OTAN et le Conseil de l’Europe', 'La CEE et la BCE'], correctIndex: 1,
    explanation: 'Bretton Woods établit le cadre menant à la création du FMI et de la Banque mondiale.',
  },
  {
    id: 'cg-08', category: 'culture-generale',
    prompt: 'Dans quelle ville se trouve le siège principal de l’UNESCO ?',
    choices: ['Genève', 'Bruxelles', 'New York', 'Paris'], correctIndex: 3,
    explanation: 'Le siège de l’UNESCO se situe place de Fontenoy, à Paris.',
  },
  {
    id: 'cg-09', category: 'culture-generale',
    prompt: 'Quel détroit sépare l’Asie de l’Amérique du Nord ?',
    choices: ['Le détroit de Béring', 'Le détroit de Malacca', 'Le Bosphore', 'Le détroit d’Ormuz'], correctIndex: 0,
    explanation: 'Le détroit de Béring sépare la Sibérie orientale de l’Alaska.',
  },
  {
    id: 'cg-10', category: 'culture-generale',
    prompt: 'Quel compositeur a écrit le cycle d’opéras « L’Anneau du Nibelung » ?',
    choices: ['Gustav Mahler', 'Richard Strauss', 'Richard Wagner', 'Johannes Brahms'], correctIndex: 2,
    explanation: 'Richard Wagner a composé cette tétralogie, souvent appelée « le Ring ».',
  },

  // Français
  {
    id: 'fr-01', category: 'francais',
    prompt: 'Quelle phrase emploie correctement le mode verbal ?',
    choices: ['Bien qu’il est tard, restons.', 'Bien qu’il soit tard, restons.', 'Bien qu’il sera tard, restons.', 'Bien qu’il serait tard, restons.'], correctIndex: 1,
    explanation: 'La locution concessive « bien que » se construit avec le subjonctif : « soit ».',
  },
  {
    id: 'fr-02', category: 'francais',
    prompt: 'Quel mot désigne une hypothèse fondée sur des indices incomplets ?',
    choices: ['Conjoncture', 'Conjecture', 'Conjectrice', 'Conjonction'], correctIndex: 1,
    explanation: 'Une conjecture est une supposition ; la conjoncture désigne un ensemble de circonstances.',
  },
  {
    id: 'fr-03', category: 'francais',
    prompt: 'Dans « cette obscure clarté qui tombe des étoiles », quelle figure de style domine ?',
    choices: ['Une anaphore', 'Une litote', 'Un oxymore', 'Une métonymie'], correctIndex: 2,
    explanation: '« Obscure clarté » rapproche deux termes contradictoires : c’est un oxymore.',
  },
  {
    id: 'fr-04', category: 'francais',
    prompt: 'Quelle formulation est grammaticalement correcte ?',
    choices: ['Il faut pallier à ce problème.', 'Il faut pallier ce problème.', 'Il faut pallier de ce problème.', 'Il faut se pallier à ce problème.'], correctIndex: 1,
    explanation: 'Le verbe « pallier » est transitif direct : on pallie un problème, sans préposition.',
  },
  {
    id: 'fr-05', category: 'francais',
    prompt: 'Quel temps verbal est utilisé dans « Elle avait déjà quitté les lieux » ?',
    choices: ['Le passé antérieur', 'Le passé composé', 'L’imparfait', 'Le plus-que-parfait'], correctIndex: 3,
    explanation: '« Avait quitté » associe l’imparfait de l’auxiliaire au participe passé : plus-que-parfait.',
  },
  {
    id: 'fr-06', category: 'francais',
    prompt: 'Quelle phrase respecte l’accord attendu ?',
    choices: ['Quelque difficiles que soient ces exercices, persévérons.', 'Quelques difficiles que soient ces exercices, persévérons.', 'Quelque difficiles que soit ces exercices, persévérons.', 'Quels que difficiles soient ces exercices, persévérons.'], correctIndex: 0,
    explanation: 'Devant un adjectif, « quelque » signifie « si » et reste invariable ; le verbe s’accorde avec « exercices ».',
  },
  {
    id: 'fr-07', category: 'francais',
    prompt: 'Après la locution « après que », quel mode recommande la norme grammaticale ?',
    choices: ['L’indicatif', 'Le subjonctif', 'L’impératif', 'Le conditionnel uniquement'], correctIndex: 0,
    explanation: '« Après que » introduit un fait présenté comme accompli et se construit avec l’indicatif.',
  },
  {
    id: 'fr-08', category: 'francais',
    prompt: 'Quelle phrase accorde correctement le verbe avec « la plupart » ?',
    choices: ['La plupart est arrivée.', 'La plupart sont arrivés.', 'La plupart a arrivé.', 'La plupart fut arrivé.'], correctIndex: 1,
    explanation: 'Employé seul pour désigner plusieurs personnes, « la plupart » commande généralement le pluriel.',
  },
  {
    id: 'fr-09', category: 'francais',
    prompt: 'Quelle figure associe dans une même construction deux compléments de sens différents, comme « prendre la porte et son courage » ?',
    choices: ['Le chiasme', 'Le zeugma', 'L’euphémisme', 'La prosopopée'], correctIndex: 1,
    explanation: 'Le zeugma rattache à un même mot des éléments qui entretiennent avec lui des rapports sémantiques différents.',
  },
  {
    id: 'fr-10', category: 'francais',
    prompt: 'Dans quelle phrase le participe passé est-il correctement accordé ?',
    choices: ['Les lettres qu’elles se sont écrites.', 'Les lettres qu’elles se sont écrit.', 'Les lettres qu’elles se sont écrits.', 'Les lettres qu’elles se sont écrite.'], correctIndex: 0,
    explanation: '« Se » est complément indirect, mais « que », mis pour « les lettres », est le complément direct placé avant : « écrites » s’accorde.',
  },

  // Mathématiques
  {
    id: 'ma-01', category: 'mathematiques',
    prompt: 'Un prix augmente de 20 %, puis diminue de 20 %. Quelle est son évolution globale ?',
    choices: ['−4 %', '0 %', '+4 %', '−8 %'], correctIndex: 0,
    explanation: 'Pour un prix initial de 100, la hausse donne 120, puis la baisse donne 96 : le bilan est donc une diminution de 4 %.',
  },
  {
    id: 'ma-02', category: 'mathematiques',
    prompt: 'Quel est le reste de 7¹⁰⁰ dans la division par 5 ?',
    choices: ['0', '1', '2', '4'], correctIndex: 1,
    explanation: '7 ≡ 2 mod 5 et 2⁴ ≡ 1 mod 5 ; comme 100 est multiple de 4, le reste vaut 1.',
  },
  {
    id: 'ma-03', category: 'mathematiques',
    prompt: 'Deux dés équilibrés sont lancés. Quelle est la probabilité que leur somme vaille 9 ?',
    choices: ['1/6', '1/9', '1/12', '5/36'], correctIndex: 1,
    explanation: 'Quatre couples sur 36 donnent 9 : (3,6), (4,5), (5,4), (6,3), soit 1/9.',
  },
  {
    id: 'ma-04', category: 'mathematiques',
    prompt: 'Un rectangle a un périmètre de 34 cm. Sa longueur dépasse sa largeur de 3 cm. Quelle est son aire ?',
    choices: ['60 cm²', '70 cm²', '77 cm²', '84 cm²'], correctIndex: 1,
    explanation: 'La longueur et la largeur totalisent 17 cm. Elles mesurent donc 10 cm et 7 cm, d’où une aire de 10 × 7 = 70 cm².',
  },
  {
    id: 'ma-05', category: 'mathematiques',
    prompt: 'Un triangle rectangle a des côtés perpendiculaires de 9 cm et 12 cm. Combien mesure son hypoténuse ?',
    choices: ['13 cm', '15 cm', '18 cm', '21 cm'], correctIndex: 1,
    explanation: 'D’après le théorème de Pythagore, l’hypoténuse vaut √(9² + 12²) = √225 = 15 cm.',
  },
  {
    id: 'ma-06', category: 'mathematiques',
    prompt: 'Quelle est la limite de la suite uₙ = (3n² − 1) / (n² + 2) ?',
    choices: ['0', '1', '2', '3'], correctIndex: 3,
    explanation: 'Les termes dominants sont 3n² et n² ; le rapport de leurs coefficients vaut 3.',
  },
  {
    id: 'ma-07', category: 'mathematiques',
    prompt: 'Quelle solution réelle vérifie log₂(x − 1) = 3 ?',
    choices: ['7', '8', '9', '10'], correctIndex: 2,
    explanation: 'x − 1 = 2³ = 8, donc x = 9.',
  },
  {
    id: 'ma-08', category: 'mathematiques',
    prompt: 'Combien de diagonales possède un dodécagone convexe ?',
    choices: ['48', '54', '60', '66'], correctIndex: 1,
    explanation: 'Un polygone à n sommets a n(n − 3)/2 diagonales : 12 × 9 / 2 = 54.',
  },
  {
    id: 'ma-09', category: 'mathematiques',
    prompt: 'Combien de codes de trois chiffres distincts peut-on former avec 1, 2, 3 et 4, sans répétition ?',
    choices: ['12', '18', '24', '64'], correctIndex: 2,
    explanation: 'Il y a 4 choix pour le premier chiffre, 3 pour le deuxième et 2 pour le troisième : 4 × 3 × 2 = 24 codes.',
  },
  {
    id: 'ma-10', category: 'mathematiques',
    prompt: 'Un réservoir est rempli aux 3/5. Après avoir ajouté 24 L, il est rempli aux 4/5. Quelle est sa capacité ?',
    choices: ['96 L', '120 L', '144 L', '160 L'], correctIndex: 1,
    explanation: 'Les 24 L ajoutés représentent 1/5 de la capacité du réservoir. Sa capacité vaut donc 24 × 5 = 120 L.',
  },

  // Physique
  {
    id: 'ph-01', category: 'physique',
    prompt: 'Quelle est l’unité SI de la capacité électrique ?',
    choices: ['Le henry', 'Le farad', 'Le tesla', 'Le weber'], correctIndex: 1,
    explanation: 'La capacité électrique s’exprime en farads, symbole F.',
  },
  {
    id: 'ph-02', category: 'physique',
    prompt: 'Un cycliste roule à 18 km/h pendant 40 secondes. Quelle distance parcourt-il ?',
    choices: ['72 m', '200 m', '400 m', '720 m'], correctIndex: 1,
    explanation: '18 km/h correspondent à 5 m/s. En 40 secondes, le cycliste parcourt donc 5 × 40 = 200 m.',
  },
  {
    id: 'ph-03', category: 'physique',
    prompt: 'Un appareil électrique de 2 000 W fonctionne pendant 3 minutes. Quelle énergie consomme-t-il ?',
    choices: ['6 kJ', '60 kJ', '360 kJ', '6 000 kJ'], correctIndex: 2,
    explanation: 'Trois minutes valent 180 secondes. L’énergie consommée est E = P × t = 2 000 × 180 = 360 000 J, soit 360 kJ.',
  },
  {
    id: 'ph-04', category: 'physique',
    prompt: 'On bouche une seringue contenant de l’air, puis on pousse le piston. Si la température varie peu, que devient la pression de l’air ?',
    choices: ['Elle diminue', 'Elle augmente', 'Elle reste constante', 'Elle devient nulle'], correctIndex: 1,
    explanation: 'En poussant le piston, on réduit le volume occupé par l’air enfermé. À température presque constante, sa pression augmente.',
  },
  {
    id: 'ph-05', category: 'physique',
    prompt: 'Deux résistances de 6 Ω et 3 Ω sont montées en parallèle. Quelle est leur résistance équivalente ?',
    choices: ['1 Ω', '2 Ω', '3 Ω', '9 Ω'], correctIndex: 1,
    explanation: '1/R = 1/6 + 1/3 = 1/2, donc R = 2 Ω.',
  },
  {
    id: 'ph-06', category: 'physique',
    prompt: 'On entend le tonnerre 9 secondes après avoir vu l’éclair. À 340 m/s, à quelle distance approximative se trouve l’orage ?',
    choices: ['340 m', '1,5 km', '3,1 km', '9 km'], correctIndex: 2,
    explanation: 'Le son parcourt 340 × 9 = 3 060 m, soit environ 3,1 km. Le temps de trajet de la lumière est négligeable ici.',
  },
  {
    id: 'ph-07', category: 'physique',
    prompt: 'Quel travail faut-il fournir pour soulever verticalement 200 kg sur 5 m, avec g ≈ 10 N/kg ?',
    choices: ['1 000 J', '2 000 J', '10 000 J', '100 000 J'], correctIndex: 2,
    explanation: 'Le travail contre le poids vaut W = m × g × h = 200 × 10 × 5 = 10 000 J.',
  },
  {
    id: 'ph-08', category: 'physique',
    prompt: 'Quelle fraction d’un échantillon radioactif subsiste après trois demi-vies ?',
    choices: ['1/3', '1/6', '1/8', '1/9'], correctIndex: 2,
    explanation: 'La quantité est divisée par deux à chaque demi-vie : (1/2)³ = 1/8.',
  },
  {
    id: 'ph-09', category: 'physique',
    prompt: 'Pourquoi un astronaute en orbite paraît-il en apesanteur alors que la gravité terrestre agit encore ?',
    choices: ['La gravité disparaît', 'Il est en chute libre permanente', 'L’air le soutient', 'La Lune annule exactement la gravité'], correctIndex: 1,
    explanation: 'L’astronaute et son vaisseau sont tous deux en chute libre permanente autour de la Terre, ce qui produit cette impression d’apesanteur.',
  },
  {
    id: 'ph-10', category: 'physique',
    prompt: 'Une balle est lancée verticalement vers le haut. En négligeant l’air, comment évolue son accélération pendant la montée ?',
    choices: ['Elle reste dirigée vers le bas', 'Elle est dirigée vers le haut', 'Elle devient nulle', 'Elle change de sens à mi-hauteur'], correctIndex: 0,
    explanation: 'Près de la surface terrestre, l’accélération due à la gravité reste approximativement constante et dirigée vers le bas pendant toute la montée.',
  },

  // Suites logiques
  {
    id: 'sl-01', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 2, 6, 12, 20, 30, … ?',
    choices: ['36', '40', '42', '44'], correctIndex: 2,
    explanation: 'Les termes suivent n(n + 1) : 1×2, 2×3, …, donc 6×7 = 42.',
  },
  {
    id: 'sl-02', category: 'suites-logiques',
    prompt: 'Quelle lettre complète la suite : A, C, F, J, O, … ?',
    choices: ['T', 'U', 'V', 'W'], correctIndex: 1,
    explanation: 'On avance de 2, puis 3, 4, 5 et enfin 6 lettres : O + 6 = U.',
  },
  {
    id: 'sl-03', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 3, 4, 7, 11, 18, 29, … ?',
    choices: ['40', '43', '47', '49'], correctIndex: 2,
    explanation: 'Chaque terme est la somme des deux précédents : 18 + 29 = 47.',
  },
  {
    id: 'sl-04', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 81, 27, 9, 3, … ?',
    choices: ['0', '1', '1,5', '2'], correctIndex: 1,
    explanation: 'Chaque terme est le précédent divisé par 3 : 3 / 3 = 1.',
  },
  {
    id: 'sl-05', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 2, 3, 5, 9, 17, … ?',
    choices: ['25', '31', '33', '34'], correctIndex: 2,
    explanation: 'Chaque terme est le précédent multiplié par 2, puis diminué de 1 : 17×2−1 = 33.',
  },
  {
    id: 'sl-06', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 1, 4, 10, 22, 46, … ?',
    choices: ['90', '92', '94', '96'], correctIndex: 2,
    explanation: 'Chaque terme est le précédent multiplié par 2, puis augmenté de 2 : 46×2+2 = 94.',
  },
  {
    id: 'sl-07', category: 'suites-logiques',
    prompt: 'Quelle lettre complète la suite : B, E, J, Q, … ?',
    choices: ['X', 'Y', 'Z', 'A'], correctIndex: 2,
    explanation: 'Les positions 2, 5, 10, 17 progressent de +3, +5, +7 puis +9 : 26 correspond à Z.',
  },
  {
    id: 'sl-08', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 5, 10, 8, 16, 14, 28, … ?',
    choices: ['24', '26', '30', '56'], correctIndex: 1,
    explanation: 'Les opérations alternent ×2 et −2 : après 28 vient 28 − 2 = 26.',
  },
  {
    id: 'sl-09', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 2, 12, 36, 80, 150, … ?',
    choices: ['210', '216', '252', '294'], correctIndex: 2,
    explanation: 'Le terme de rang n vaut n²(n + 1) ; pour n = 6 : 36 × 7 = 252.',
  },
  {
    id: 'sl-10', category: 'suites-logiques',
    prompt: 'Quel nombre complète la suite : 1, 2, 6, 24, 120, … ?',
    choices: ['240', '360', '600', '720'], correctIndex: 3,
    explanation: 'Il s’agit des factorielles : 1!, 2!, 3!, 4!, 5! ; le terme suivant est 6! = 720.',
  },
] satisfies readonly Omit<Question, 'difficulty'>[]

export const difficultQuestions: readonly Question[] = difficultQuestionContent.map((question) => ({
  ...question,
  difficulty: 'difficile',
}))

export const questionBank: readonly Question[] = [
  ...easyQuestions,
  ...mediumQuestions,
  ...difficultQuestions,
  ...logicQuestions,
]
