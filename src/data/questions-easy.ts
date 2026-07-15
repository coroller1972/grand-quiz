import type { Question } from '../types'

const content = [
  // Culture générale — niveau collège
  { id: 'f-cg-01', category: 'culture-generale', prompt: 'Quelle est la capitale de l’Italie ?', choices: ['Madrid', 'Rome', 'Athènes', 'Lisbonne'], correctIndex: 1, explanation: 'Rome est la capitale de l’Italie.' },
  { id: 'f-cg-02', category: 'culture-generale', prompt: 'Qui a écrit « Le Petit Prince » ?', choices: ['Victor Hugo', 'Jules Verne', 'Antoine de Saint-Exupéry', 'Molière'], correctIndex: 2, explanation: 'Antoine de Saint-Exupéry publie « Le Petit Prince » en 1943.' },
  { id: 'f-cg-03', category: 'culture-generale', prompt: 'Quel est le plus grand océan du monde ?', choices: ['L’océan Atlantique', 'L’océan Indien', 'L’océan Arctique', 'L’océan Pacifique'], correctIndex: 3, explanation: 'L’océan Pacifique est le plus vaste océan terrestre.' },
  { id: 'f-cg-04', category: 'culture-generale', prompt: 'Sur quel continent se trouve l’Égypte ?', choices: ['L’Afrique', 'L’Asie', 'L’Europe', 'L’Amérique du Sud'], correctIndex: 0, explanation: 'La majeure partie de l’Égypte se trouve en Afrique du Nord.' },
  { id: 'f-cg-05', category: 'culture-generale', prompt: 'Qui a peint « La Joconde » ?', choices: ['Claude Monet', 'Léonard de Vinci', 'Pablo Picasso', 'Vincent van Gogh'], correctIndex: 1, explanation: '« La Joconde » est une œuvre de Léonard de Vinci.' },
  { id: 'f-cg-06', category: 'culture-generale', prompt: 'Quel événement français célèbre-t-on le 14 juillet ?', choices: ['La bataille de Marignan', 'Le sacre de Napoléon', 'La prise de la Bastille', 'L’appel du 18 Juin'], correctIndex: 2, explanation: 'Le 14 juillet évoque notamment la prise de la Bastille en 1789.' },
  { id: 'f-cg-07', category: 'culture-generale', prompt: 'Quelle planète surnomme-t-on « la planète rouge » ?', choices: ['Vénus', 'Mars', 'Jupiter', 'Mercure'], correctIndex: 1, explanation: 'Mars paraît rouge en raison des oxydes de fer présents à sa surface.' },
  { id: 'f-cg-08', category: 'culture-generale', prompt: 'Quelle monnaie utilise le Japon ?', choices: ['Le yuan', 'Le won', 'Le yen', 'La roupie'], correctIndex: 2, explanation: 'La monnaie officielle du Japon est le yen.' },
  { id: 'f-cg-09', category: 'culture-generale', prompt: 'Dans quelle ville se trouve la tour Eiffel ?', choices: ['Lyon', 'Paris', 'Bordeaux', 'Marseille'], correctIndex: 1, explanation: 'La tour Eiffel se trouve à Paris, sur le Champ-de-Mars.' },
  { id: 'f-cg-10', category: 'culture-generale', prompt: 'Comment s’appelle l’hymne national français ?', choices: ['La Marseillaise', 'Le Chant du départ', 'La Parisienne', 'Le Temps des cerises'], correctIndex: 0, explanation: 'L’hymne national de la France est « La Marseillaise ».' },

  // Français — niveau collège
  { id: 'f-fr-01', category: 'francais', prompt: 'Quel est le pluriel du mot « cheval » ?', choices: ['Chevals', 'Chevaux', 'Chevaus', 'Chevales'], correctIndex: 1, explanation: 'Le pluriel irrégulier de « cheval » est « chevaux ».' },
  { id: 'f-fr-02', category: 'francais', prompt: 'Dans « Le chat dort », quel est le sujet du verbe ?', choices: ['Le chat', 'dort', 'chat dort', 'Le'], correctIndex: 0, explanation: 'C’est « le chat » qui accomplit l’action de dormir : il est sujet.' },
  { id: 'f-fr-03', category: 'francais', prompt: 'Quel mot est un adjectif qualificatif ?', choices: ['Rapidement', 'Courir', 'Lumineux', 'Demain'], correctIndex: 2, explanation: '« Lumineux » qualifie un nom : c’est un adjectif.' },
  { id: 'f-fr-04', category: 'francais', prompt: 'Quel est l’antonyme de « généreux » ?', choices: ['Aimable', 'Avare', 'Joyeux', 'Patient'], correctIndex: 1, explanation: 'Une personne avare est le contraire d’une personne généreuse.' },
  { id: 'f-fr-05', category: 'francais', prompt: 'Quelle phrase est correctement écrite ?', choices: ['Il va a Paris.', 'Il va à Paris.', 'Il vas à Paris.', 'Il vat à Paris.'], correctIndex: 1, explanation: 'La préposition indiquant le lieu s’écrit « à » avec un accent grave.' },
  { id: 'f-fr-06', category: 'francais', prompt: 'Quel est l’infinitif du verbe dans « nous finissons » ?', choices: ['Finir', 'Finissant', 'Fini', 'Finissons'], correctIndex: 0, explanation: '« Nous finissons » est une forme conjuguée du verbe « finir ».' },
  { id: 'f-fr-07', category: 'francais', prompt: 'Quelle phrase est au futur simple ?', choices: ['Je chantais.', 'J’ai chanté.', 'Je chanterai.', 'Je chante.'], correctIndex: 2, explanation: '« Je chanterai » est la forme du futur simple.' },
  { id: 'f-fr-08', category: 'francais', prompt: 'Quel est le féminin de « heureux » ?', choices: ['Heureuse', 'Heureuxe', 'Heureusse', 'Heureuxse'], correctIndex: 0, explanation: 'Au féminin, « heureux » devient « heureuse ».' },
  { id: 'f-fr-09', category: 'francais', prompt: 'Dans « Léa lit un roman », quel est le complément d’objet direct ?', choices: ['Léa', 'lit', 'un roman', 'Léa lit'], correctIndex: 2, explanation: 'Léa lit quoi ? « un roman » : c’est le complément d’objet direct.' },
  { id: 'f-fr-10', category: 'francais', prompt: 'Quelle conjugaison est correcte ?', choices: ['Vous faisez', 'Vous faites', 'Vous faîtes', 'Vous faisiez maintenant'], correctIndex: 1, explanation: 'Au présent de l’indicatif, on écrit « vous faites » sans accent.' },

  // Mathématiques — niveau collège
  { id: 'f-ma-01', category: 'mathematiques', prompt: 'Quel est le résultat de 12 × 8 ?', choices: ['84', '96', '108', '112'], correctIndex: 1, explanation: '12 multiplié par 8 vaut 96.' },
  { id: 'f-ma-02', category: 'mathematiques', prompt: 'Combien valent les trois quarts de 20 ?', choices: ['5', '10', '15', '18'], correctIndex: 2, explanation: '20 ÷ 4 = 5, puis 5 × 3 = 15.' },
  { id: 'f-ma-03', category: 'mathematiques', prompt: 'Quelle est l’aire d’un rectangle de 6 cm sur 4 cm ?', choices: ['10 cm²', '20 cm²', '24 cm²', '28 cm²'], correctIndex: 2, explanation: 'L’aire d’un rectangle vaut longueur × largeur : 6 × 4 = 24 cm².' },
  { id: 'f-ma-04', category: 'mathematiques', prompt: 'Quelle valeur de x vérifie x + 7 = 12 ?', choices: ['3', '5', '7', '19'], correctIndex: 1, explanation: 'On soustrait 7 aux deux membres : x = 12 − 7 = 5.' },
  { id: 'f-ma-05', category: 'mathematiques', prompt: 'Combien vaut 15 % de 200 ?', choices: ['15', '20', '30', '45'], correctIndex: 2, explanation: '15 % de 200 vaut 0,15 × 200 = 30.' },
  { id: 'f-ma-06', category: 'mathematiques', prompt: 'La somme des angles d’un triangle vaut…', choices: ['90°', '180°', '270°', '360°'], correctIndex: 1, explanation: 'Dans la géométrie plane, les trois angles d’un triangle totalisent 180°.' },
  { id: 'f-ma-07', category: 'mathematiques', prompt: 'Quelle est la racine carrée de 81 ?', choices: ['7', '8', '9', '10'], correctIndex: 2, explanation: '9 × 9 = 81, donc √81 = 9.' },
  { id: 'f-ma-08', category: 'mathematiques', prompt: 'Quelle fraction est égale à 1/2 ?', choices: ['2/3', '3/5', '4/8', '5/8'], correctIndex: 2, explanation: '4/8 se simplifie par 4 et donne 1/2.' },
  { id: 'f-ma-09', category: 'mathematiques', prompt: 'Quel est le périmètre d’un carré de côté 5 cm ?', choices: ['10 cm', '15 cm', '20 cm', '25 cm'], correctIndex: 2, explanation: 'Le périmètre vaut quatre fois le côté : 4 × 5 = 20 cm.' },
  { id: 'f-ma-10', category: 'mathematiques', prompt: 'Quelle est la moyenne de 8, 10 et 12 ?', choices: ['9', '10', '11', '12'], correctIndex: 1, explanation: '(8 + 10 + 12) ÷ 3 = 30 ÷ 3 = 10.' },

  // Physique — niveau collège
  { id: 'f-ph-01', category: 'physique', prompt: 'Quelle est l’unité SI de la vitesse ?', choices: ['Le mètre', 'Le mètre par seconde', 'Le kilogramme', 'La seconde carrée'], correctIndex: 1, explanation: 'Dans le système SI, la vitesse s’exprime en mètres par seconde (m/s).' },
  { id: 'f-ph-02', category: 'physique', prompt: 'À pression normale, à quelle température l’eau bout-elle ?', choices: ['0 °C', '50 °C', '100 °C', '212 °C'], correctIndex: 2, explanation: 'À la pression atmosphérique normale, l’eau bout à 100 °C.' },
  { id: 'f-ph-03', category: 'physique', prompt: 'Comment appelle-t-on le passage de l’état solide à l’état liquide ?', choices: ['La fusion', 'La condensation', 'La solidification', 'La vaporisation'], correctIndex: 0, explanation: 'Le passage du solide au liquide se nomme la fusion.' },
  { id: 'f-ph-04', category: 'physique', prompt: 'Quelle est l’unité de mesure d’une force ?', choices: ['Le watt', 'Le joule', 'Le newton', 'Le volt'], correctIndex: 2, explanation: 'Une force se mesure en newtons, symbole N.' },
  { id: 'f-ph-05', category: 'physique', prompt: 'Dans un circuit en série, que se passe-t-il si une lampe est retirée ?', choices: ['Les autres brillent davantage', 'Toutes s’éteignent', 'Rien ne change', 'La pile se recharge'], correctIndex: 1, explanation: 'Retirer une lampe ouvre le circuit en série : le courant ne circule plus.' },
  { id: 'f-ph-06', category: 'physique', prompt: 'Qu’est-ce qui se déplace le plus vite dans le vide ?', choices: ['Le son', 'La lumière', 'Un avion', 'Le vent'], correctIndex: 1, explanation: 'La lumière se propage dans le vide à environ 300 000 km/s.' },
  { id: 'f-ph-07', category: 'physique', prompt: 'Quelle force nous maintient au sol ?', choices: ['Le magnétisme', 'La poussée', 'La gravitation', 'Le frottement de l’air'], correctIndex: 2, explanation: 'L’attraction gravitationnelle de la Terre nous maintient au sol.' },
  { id: 'f-ph-08', category: 'physique', prompt: 'Le son peut-il se propager dans le vide ?', choices: ['Oui, toujours', 'Oui, mais lentement', 'Non', 'Seulement la nuit'], correctIndex: 2, explanation: 'Le son est une vibration mécanique et a besoin d’un milieu matériel.' },
  { id: 'f-ph-09', category: 'physique', prompt: 'Une ampoule transforme principalement l’énergie électrique en…', choices: ['Énergie lumineuse et thermique', 'Énergie nucléaire', 'Énergie chimique', 'Énergie gravitationnelle'], correctIndex: 0, explanation: 'Une ampoule produit de la lumière et aussi de la chaleur.' },
  { id: 'f-ph-10', category: 'physique', prompt: 'Quelle est l’unité SI de la masse ?', choices: ['Le gramme', 'Le kilogramme', 'La tonne', 'Le litre'], correctIndex: 1, explanation: 'L’unité de base SI de la masse est le kilogramme.' },

  // Suites logiques — niveau collège
  { id: 'f-sl-01', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 2, 4, 6, 8, … ?', choices: ['9', '10', '11', '12'], correctIndex: 1, explanation: 'On ajoute 2 à chaque terme : le suivant est 10.' },
  { id: 'f-sl-02', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 5, 10, 15, 20, … ?', choices: ['21', '24', '25', '30'], correctIndex: 2, explanation: 'On ajoute 5 à chaque terme : le suivant est 25.' },
  { id: 'f-sl-03', category: 'suites-logiques', prompt: 'Quelle lettre vient ensuite : A, B, C, D, … ?', choices: ['E', 'F', 'G', 'H'], correctIndex: 0, explanation: 'La suite suit l’ordre alphabétique : après D vient E.' },
  { id: 'f-sl-04', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 1, 2, 4, 8, … ?', choices: ['10', '12', '16', '18'], correctIndex: 2, explanation: 'Chaque terme est le double du précédent : 8 × 2 = 16.' },
  { id: 'f-sl-05', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 20, 18, 16, 14, … ?', choices: ['10', '11', '12', '13'], correctIndex: 2, explanation: 'On retire 2 à chaque terme : 14 − 2 = 12.' },
  { id: 'f-sl-06', category: 'suites-logiques', prompt: 'Quel nombre manque : 3, 6, …, 12, 15 ?', choices: ['7', '8', '9', '10'], correctIndex: 2, explanation: 'La suite augmente de 3 : 3, 6, 9, 12, 15.' },
  { id: 'f-sl-07', category: 'suites-logiques', prompt: 'Quelle lettre vient ensuite : Z, Y, X, W, … ?', choices: ['T', 'U', 'V', 'A'], correctIndex: 2, explanation: 'On remonte l’alphabet : après W vient V.' },
  { id: 'f-sl-08', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 1, 4, 7, 10, … ?', choices: ['11', '12', '13', '14'], correctIndex: 2, explanation: 'On ajoute 3 à chaque terme : 10 + 3 = 13.' },
  { id: 'f-sl-09', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 100, 90, 80, 70, … ?', choices: ['50', '55', '60', '65'], correctIndex: 2, explanation: 'On retire 10 à chaque terme : 70 − 10 = 60.' },
  { id: 'f-sl-10', category: 'suites-logiques', prompt: 'Quel nombre vient ensuite : 1, 3, 5, 7, … ?', choices: ['8', '9', '10', '11'], correctIndex: 1, explanation: 'Il s’agit des nombres impairs successifs : après 7 vient 9.' },
] satisfies readonly Omit<Question, 'difficulty'>[]

export const easyQuestions: readonly Question[] = content.map((question) => ({ ...question, difficulty: 'facile' }))
