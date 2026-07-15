import type { Question } from '../types'

const easyLogicContent = [
  {
    id: 'f-lo-01', category: 'logique',
    prompt: 'Paul est plus âgé que Léa, et Léa est plus âgée que Hugo. Qui est le plus jeune ?',
    choices: ['Paul', 'Léa', 'Hugo', 'Impossible à savoir'], correctIndex: 2,
    explanation: 'L’ordre des âges est Paul, puis Léa, puis Hugo : Hugo est donc le plus jeune.',
  },
  {
    id: 'f-lo-02', category: 'logique',
    prompt: 'Tous les carrés sont des rectangles. Aucun cercle n’est un rectangle. Que peut-on en déduire ?',
    choices: ['Aucun carré n’est un cercle', 'Tous les cercles sont des carrés', 'Certains carrés sont des cercles', 'Tous les rectangles sont des carrés'], correctIndex: 0,
    explanation: 'Un carré est un rectangle ; puisqu’aucun cercle n’est un rectangle, un carré ne peut pas être un cercle.',
  },
  {
    id: 'f-lo-03', category: 'logique',
    prompt: 'Quel mot est l’intrus ?',
    choices: ['Marteau', 'Tournevis', 'Scie', 'Chaise'], correctIndex: 3,
    explanation: 'Le marteau, le tournevis et la scie sont des outils ; la chaise est un meuble.',
  },
  {
    id: 'f-lo-04', category: 'logique',
    prompt: 'Dans un code, chaque lettre est remplacée par la suivante dans l’alphabet : CHAT devient DIBU. Comment écrit-on LION ?',
    choices: ['MJPO', 'KHNM', 'MIPO', 'LJPO'], correctIndex: 0,
    explanation: 'L devient M, I devient J, O devient P et N devient O : LION devient MJPO.',
  },
  {
    id: 'f-lo-05', category: 'logique',
    prompt: 'Marie est la mère de Paul. Paul est le frère de Léa. Qui est Marie pour Léa ?',
    choices: ['Sa sœur', 'Sa tante', 'Sa mère', 'Sa grand-mère'], correctIndex: 2,
    explanation: 'Paul et Léa sont frère et sœur : la mère de Paul est donc aussi la mère de Léa.',
  },
  {
    id: 'f-lo-06', category: 'logique',
    prompt: 'S’il pleut, la cour est mouillée. La cour n’est pas mouillée. Quelle conclusion est logique ?',
    choices: ['Il a plu', 'Il ne pleut pas', 'Il va neiger', 'La cour est couverte'], correctIndex: 1,
    explanation: 'Si la pluie rend nécessairement la cour mouillée, une cour sèche permet de conclure qu’il ne pleut pas.',
  },
  {
    id: 'f-lo-07', category: 'logique',
    prompt: 'Un sac contient des billes rouges et bleues. Combien faut-il en prendre au minimum, sans regarder, pour être certain d’en avoir deux de la même couleur ?',
    choices: ['2', '3', '4', '5'], correctIndex: 1,
    explanation: 'Les deux premières peuvent être de couleurs différentes ; la troisième partage forcément la couleur de l’une d’elles.',
  },
  {
    id: 'f-lo-08', category: 'logique',
    prompt: 'Hier était lundi. Quel jour sera après-demain ?',
    choices: ['Mardi', 'Mercredi', 'Jeudi', 'Vendredi'], correctIndex: 2,
    explanation: 'Si hier était lundi, aujourd’hui est mardi et après-demain sera jeudi.',
  },
  {
    id: 'f-lo-09', category: 'logique',
    prompt: 'Alice est à gauche de Bruno. Chloé est à droite de Bruno. Qui se trouve au milieu ?',
    choices: ['Alice', 'Bruno', 'Chloé', 'Impossible à savoir'], correctIndex: 1,
    explanation: 'L’ordre de gauche à droite est Alice, Bruno, Chloé : Bruno est au milieu.',
  },
  {
    id: 'f-lo-10', category: 'logique',
    prompt: 'Trois boules semblent identiques, mais l’une est plus lourde. On pèse les deux premières et la balance reste à l’équilibre. Quelle boule est la plus lourde ?',
    choices: ['La première', 'La deuxième', 'La troisième', 'Impossible à savoir'], correctIndex: 2,
    explanation: 'Les deux boules pesées ont la même masse : la boule différente et plus lourde est donc la troisième.',
  },
] satisfies readonly Omit<Question, 'difficulty'>[]

const mediumLogicContent = [
  {
    id: 'm-lo-01', category: 'logique',
    prompt: 'Tous les poètes sont rêveurs. Certains professeurs sont poètes. Quelle conclusion est certaine ?',
    choices: ['Tous les professeurs sont rêveurs', 'Certains professeurs sont rêveurs', 'Aucun rêveur n’est professeur', 'Tous les rêveurs sont poètes'], correctIndex: 1,
    explanation: 'Les professeurs qui sont poètes appartiennent nécessairement aussi à l’ensemble des rêveurs.',
  },
  {
    id: 'm-lo-02', category: 'logique',
    prompt: 'Ali dit : « Béa ment. » Béa dit : « Nous mentons tous les deux. » Une seule personne dit vrai. Qui dit vrai ?',
    choices: ['Ali', 'Béa', 'Les deux', 'Aucune des deux'], correctIndex: 0,
    explanation: 'Si Ali dit vrai, Béa ment, et sa phrase affirmant qu’ils mentent tous les deux est bien fausse. L’autre hypothèse est contradictoire.',
  },
  {
    id: 'm-lo-03', category: 'logique',
    prompt: 'Quatre cartes montrent A, D, 4 et 7. Pour vérifier la règle « si une carte porte une voyelle, alors son autre face porte un nombre pair », quelles cartes faut-il retourner ?',
    choices: ['A et 4', 'A et 7', 'D et 4', 'D et 7'], correctIndex: 1,
    explanation: 'Il faut contrôler la voyelle A et vérifier que le nombre impair 7 ne cache pas une voyelle. Retourner 4 n’est pas nécessaire.',
  },
  {
    id: 'm-lo-04', category: 'logique',
    prompt: 'La valeur d’un mot est la somme des rangs de ses lettres dans l’alphabet. Si A = 1 et Z = 26, quelle est la valeur de LOUP ?',
    choices: ['54', '60', '64', '68'], correctIndex: 2,
    explanation: 'L = 12, O = 15, U = 21 et P = 16 ; leur somme vaut 64.',
  },
  {
    id: 'm-lo-05', category: 'logique',
    prompt: 'Dans un groupe de 30 personnes, 18 boivent du thé et 16 du café. Chacun boit au moins l’un des deux. Combien boivent les deux ?',
    choices: ['2', '4', '8', '14'], correctIndex: 1,
    explanation: 'En additionnant les groupes, on compte deux fois les personnes qui boivent les deux : 18 + 16 − 30 = 4.',
  },
  {
    id: 'm-lo-06', category: 'logique',
    prompt: 'Léa arrive avant Nina. Nina arrive avant Omar. Paul arrive après Omar. Quel est l’ordre d’arrivée ?',
    choices: ['Léa, Nina, Omar, Paul', 'Nina, Léa, Paul, Omar', 'Léa, Omar, Nina, Paul', 'Paul, Omar, Nina, Léa'], correctIndex: 0,
    explanation: 'Les trois contraintes forment directement l’ordre Léa, Nina, Omar, puis Paul.',
  },
  {
    id: 'm-lo-07', category: 'logique',
    prompt: 'Trois boîtes sont étiquetées « Pommes », « Poires » et « Mélange », mais toutes les étiquettes sont fausses. Quel prélèvement suffit pour tout réétiqueter ?',
    choices: ['Un fruit dans la boîte « Mélange »', 'Un fruit dans la boîte « Pommes »', 'Un fruit dans chaque boîte', 'Deux fruits dans la boîte « Poires »'], correctIndex: 0,
    explanation: 'La boîte « Mélange » ne peut pas être mélangée. Un fruit révèle son contenu unique, puis les deux autres boîtes se déduisent par élimination.',
  },
  {
    id: 'm-lo-08', category: 'logique',
    prompt: 'Alice et Benoît sont frère et sœur. Charles est le père d’Alice. Diane est la mère de Charles. Qui est Diane pour Benoît ?',
    choices: ['Sa tante', 'Sa mère', 'Sa grand-mère', 'Sa sœur'], correctIndex: 2,
    explanation: 'Charles est aussi le père de Benoît ; la mère de Charles est donc la grand-mère de Benoît.',
  },
  {
    id: 'm-lo-09', category: 'logique',
    prompt: 'Seules les personnes munies d’un badge peuvent entrer dans la salle. Karim est entré. Que sait-on avec certitude ?',
    choices: ['Karim travaille dans la salle', 'Karim possède un badge', 'Tous les détenteurs d’un badge sont entrés', 'Karim est arrivé le premier'], correctIndex: 1,
    explanation: 'Entrer implique de posséder un badge. En revanche, posséder un badge ne prouve ni l’entrée de tous, ni une fonction particulière.',
  },
  {
    id: 'm-lo-10', category: 'logique',
    prompt: 'On peint toutes les faces d’un grand cube, puis on le découpe en 27 petits cubes identiques. Combien de petits cubes ont exactement deux faces peintes ?',
    choices: ['6', '8', '12', '18'], correctIndex: 2,
    explanation: 'Le cube est découpé en 3 × 3 × 3. Le cube central de chacune des 12 arêtes a exactement deux faces peintes.',
  },
] satisfies readonly Omit<Question, 'difficulty'>[]

const difficultLogicContent = [
  {
    id: 'lo-01', category: 'logique',
    prompt: 'Ariane dit : « Boris ment. » Boris dit : « Chloé ment. » Chloé dit : « Ariane et Boris sont du même type. » Chacun dit toujours vrai ou toujours faux. Qui dit vrai ?',
    choices: ['Ariane seule', 'Boris seul', 'Chloé seule', 'Ariane et Chloé'], correctIndex: 1,
    explanation: 'Ariane et Boris doivent être de types opposés. Ils ne sont donc pas du même type : Chloé ment. Boris dit alors vrai, et Ariane ment.',
  },
  {
    id: 'lo-02', category: 'logique',
    prompt: 'Tous les A sont B. Certains B sont C. Aucun C n’est D. Quelle conclusion est nécessaire ?',
    choices: ['Certains A sont C', 'Certains B ne sont pas D', 'Aucun B n’est D', 'Tous les C sont A'], correctIndex: 1,
    explanation: 'Les B qui sont aussi C ne peuvent pas être D, puisque aucun C n’est D. Il existe donc des B qui ne sont pas D.',
  },
  {
    id: 'lo-03', category: 'logique',
    prompt: 'Trois coffres portent ces inscriptions : Or : « Le trésor est ici. » Argent : « Le trésor n’est pas ici. » Bronze : « Le trésor est dans le coffre d’or. » Une seule inscription est vraie. Où est le trésor ?',
    choices: ['Dans le coffre d’or', 'Dans le coffre d’argent', 'Dans le coffre de bronze', 'Impossible à déterminer'], correctIndex: 2,
    explanation: 'Dans le coffre d’or, les trois phrases seraient vraies ; dans celui d’argent, aucune. Dans celui de bronze, seule l’inscription du coffre d’argent est vraie.',
  },
  {
    id: 'lo-04', category: 'logique',
    prompt: 'Si A est sélectionné, alors B l’est. Si B est sélectionné, alors C ne l’est pas. Or C est sélectionné. Que peut-on conclure ?',
    choices: ['A est sélectionné', 'B et C sont sélectionnés', 'A n’est pas sélectionné', 'B est nécessairement sélectionné'], correctIndex: 2,
    explanation: 'Puisque C est sélectionné, B ne peut pas l’être. Comme A imposerait B, A ne peut pas être sélectionné non plus.',
  },
  {
    id: 'lo-05', category: 'logique',
    prompt: 'Parmi 9 pièces identiques en apparence, une seule est plus lourde. Quel est le nombre minimal de pesées avec une balance à plateaux pour la trouver à coup sûr ?',
    choices: ['1', '2', '3', '4'], correctIndex: 1,
    explanation: 'On partage les pièces en trois groupes de trois. Une première pesée localise le bon groupe, puis une seconde identifie la pièce lourde.',
  },
  {
    id: 'lo-06', category: 'logique',
    prompt: 'Cinq interventions A, B, C, D et E doivent être ordonnées. A précède C ; D suit immédiatement B ; E précède B. Quel ordre respecte toutes les contraintes ?',
    choices: ['A, C, E, B, D', 'E, D, B, A, C', 'B, D, E, A, C', 'E, B, A, D, C'], correctIndex: 0,
    explanation: 'Dans A, C, E, B, D, A précède C, E précède B et D vient immédiatement après B. Chaque autre ordre viole au moins une contrainte.',
  },
  {
    id: 'lo-07', category: 'logique',
    prompt: 'On peint toutes les faces d’un cube, puis on le découpe en 64 petits cubes identiques. Combien ont exactement deux faces peintes ?',
    choices: ['8', '16', '24', '32'], correctIndex: 2,
    explanation: 'Le cube est découpé en 4 × 4 × 4. Sur chacune des 12 arêtes, 2 cubes hors des coins ont exactement deux faces peintes : 12 × 2 = 24.',
  },
  {
    id: 'lo-08', category: 'logique',
    prompt: 'Dans une langue codée, « ka mi tor » signifie « grand cercle rouge », « su mi len » signifie « petit carré rouge » et « ka vo len » signifie « grand carré bleu ». Quel mot signifie « rouge » ?',
    choices: ['ka', 'mi', 'tor', 'len'], correctIndex: 1,
    explanation: 'Le seul élément commun aux deux expressions contenant « rouge » est « mi » ; il code donc cette couleur.',
  },
  {
    id: 'lo-09', category: 'logique',
    prompt: 'Alice, Benoît et Chloé sont suspects. Un seul est coupable ; le coupable ment et les innocents disent vrai. Alice dit : « Benoît est coupable. » Benoît dit : « Chloé est coupable. » Chloé dit : « Benoît ment. » Qui est coupable ?',
    choices: ['Alice', 'Benoît', 'Chloé', 'Impossible à déterminer'], correctIndex: 1,
    explanation: 'Si Benoît est coupable, sa phrase est fausse, tandis qu’Alice dit vrai et Chloé constate justement qu’il ment. Les autres hypothèses créent une contradiction.',
  },
  {
    id: 'lo-10', category: 'logique',
    prompt: 'Quatre dossiers W, X, Y et Z sont classés. W est avant X. Y n’est ni premier ni dernier. Z est après X. Quelle position Y occupe-t-il nécessairement ?',
    choices: ['La première', 'La deuxième', 'La troisième', 'Aucune position précise'], correctIndex: 3,
    explanation: 'W, X et Z doivent apparaître dans cet ordre, mais Y peut être inséré en deuxième ou en troisième position. Sa place exacte n’est donc pas imposée.',
  },
] satisfies readonly Omit<Question, 'difficulty'>[]

export const logicQuestions: readonly Question[] = [
  ...easyLogicContent.map((question) => ({ ...question, difficulty: 'facile' as const })),
  ...mediumLogicContent.map((question) => ({ ...question, difficulty: 'moyen' as const })),
  ...difficultLogicContent.map((question) => ({ ...question, difficulty: 'difficile' as const })),
]
