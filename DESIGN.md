# FANSIGHT — Design system v2 (DESIGN.md)

Ce design system reprend les principes de Nike en version sombre : la photo porte l'écran, le blanc porte l'information, et une surface grise sert de scène. Il n'y a ni ombre ni décor, à une exception près : le Liquid Glass des surfaces fixes (voir plus bas). Toute la couleur vient des photos ; le rouge et le citron sont des signaux, jamais un décor.

**Exceptions :** la couleur des clubs et des ligues est permise à deux endroits seulement : en fond des tuiles (rail de l'accueil, grille Équipes) et dans l'en-tête des pages club et ligue (champs `col` et `pc` du catalogue). Partout ailleurs, la règle reste la même.

## Couleurs

| Rôle | Valeur | Usage |
|---|---|---|
| Fond | `#090a0c` | Fond de l'app, partout (splash en `#000`). C'est aussi la couleur de thème (balise `theme-color` et manifeste) |
| Surface | `#1b1c1e` | Champs, boutons secondaires, encarts, emplacements d'image |
| Surface haute | `#2a2b2e` | Sigles d'équipe, interrupteurs éteints, barres vides |
| Filet | `rgba(255,255,255,.14)` | Séparateurs de lignes, contours |
| Filet doux | `rgba(255,255,255,.07)` | Ligne sous les barres collantes |
| Blanc | `#ffffff` | Titres, scores, bouton principal |
| Pierre | `#b8b9bc` | Texte secondaire |
| Gris | `#8e8e92` | Métadonnées, légendes, équipe perdante |
| Direct | `#ff5a52` | Le direct, et rien d'autre |
| Citron | `#d9ff63` | Rare : jour d'aujourd'hui, onglet actif (soulignement), icône de navigation active, trait du splash, barre de progression des premiers pas, badge « PROCHAINE » du calendrier de ligue |
| Carton | `#f2c94c` | Carton jaune |

Le vert `#8fd694` sert uniquement au point « source à jour » dans Mon espace.

## Typographie

- **Anton** : affiches et scores uniquement. Titre d'affiche 72 px (interligne 0,9, en capitales), score du centre de match 84 à 88 px, titres de vue 30 à 34 px en capitales, numéros de liste 18 à 24 px.
- **Inter** : toute l'interface.

  | Rôle | Taille et graisse |
  |---|---|
  | Titre de section | 24 px, 600, interligne 1,2, approche −0,02em |
  | Titre de ligne | 16 px, 600 |
  | Score de ligne | 19 à 20 px, 700, chiffres tabulaires |
  | Texte | 15 à 16 px, 400, interligne 1,45 à 1,5 |
  | Légende | 13 à 14 px, 500 |
  | Petite légende | 12 px (jamais moins de 11 px) |
  | Surtitre | 12 px, 600, en capitales, espacement 0,08em, gris |

- **Newsreader** : titres d'articles et corps du lecteur (titre 32 px en 600, corps 20 px avec un interligne de 1,6). Jamais Anton pour un titre d'article.

## Noms

Un nom de club ou de ligue n'est jamais coupé par « … », ni au milieu d'un mot (pas de `overflow-wrap: break-word` sur les noms de clubs). S'il est trop long pour sa place, il passe à la ligne, avec un interligne de 1,25 à 1,3. Dans le rail, le nom est centré sous la tuile, sur 72 px de large, et peut tenir sur deux lignes.

## Formes et espacement

- **Rayons :**
  - 0 pour les affiches, les sections et les lignes ;
  - 14 px pour les photos des actus en grand et le héros de Découvrir, 10 px pour les vignettes des actus en ligne (depuis le 19 décembre 2026 ; avant, 0) ;
  - 18 px pour les sigles carrés et les grands logos (64 px) ;
  - 24 px pour les champs, encarts et feuilles ;
  - 28 px pour la capsule de la barre du bas ;
  - 30 px pour toutes les pilules (boutons et filtres) ;
  - rond pour les boutons icône et les points.
- **Profondeur :** aucune ombre portée. La profondeur vient du filet de 1 px et des photos. Seule la capsule de verre de la barre du bas et la barre « Nouvelle version » ont une ombre douce, comme dans Carnet.
- **Grille de 8 px :** 2, 4, 8, 12, 18, 24, 30, et 48 entre sections. Marges latérales de 20 px. Largeur de l'app plafonnée à 520 px.

## Composants

- **Boutons :**
  - Une seule pilule blanche par écran (hauteur 48 px, padding 0 28 px, 16 px en 600, texte `#111`).
  - Pilule secondaire en Surface. Petit bouton de 36 px.
  - Bouton icône rond de 44 px, en Surface ; inversé en blanc quand il est actif.
- **Filtres (chips) :** hauteur 40 px, contour en filet. Le filtre actif est inversé, blanc avec texte noir.
- **Pilules d'état :** 24 px de haut, contour en filet, texte Pierre (Démo, Suivi, FR ou EN). Le direct s'écrit en rouge avec un point.
- **Rail des suivis (Accueil) :** des tuiles carrées de 48 px (rayon 14), dans des colonnes de 64 px espacées de 10 px, sur la couleur du club ou de la ligue. Le logo occupe 70 % de la tuile et le nom est en 12 px dessous.
  - Couleur : la couleur principale ESPN du club, ou sa couleur secondaire quand le logo disparaît sur son propre fond (Liverpool, Chelsea, Chiefs, Spurs, Yankees, Dodgers, Maple Leafs). Sur une tuile claire, le sigle de repli passe en `#111`.
  - Direct : anneau rouge extérieur de 2 px, séparé de la tuile par 2 px de fond, et badge « DIRECT » en dessous.
  - Sans spoiler : pastille blanche de 20 px avec un œil barré, en bas à droite.
  - Touché : le rail filtre la page et un trait blanc s'affiche sous le nom.
  - « Suivre » : tuile vide avec un contour en filet et un +.
  - Ordre libre : clubs et ligues sont mélangés dans l'ordre choisi par l'utilisateur.
  - Mode rangement : un appui long sur une tuile fait légèrement osciller les tuiles (±2°, coupé si l'utilisateur a réduit les animations). La tuile prise grossit un peu (×1,1) et suit le doigt, et les autres s'écartent. « Suivre » devient une tuile blanche avec une coche, « Terminé », et une ligne d'aide en 12 px gris apparaît sous le rail.
- **Pilules de suivis (Actus, Découvrir) :** une rangée qui défile, avec une pilule « Tout » (icône grille), un séparateur de 1 × 24 px, puis une pilule par suivi. Chaque pilule fait 40 px de haut et a un rayon de 30 ; elle contient un logo rond de 24 px et le nom en 14 px 600, sur Surface. La pilule active est inversée en blanc. Aucune couleur de club dans les pilules.
- **Barre des jours :** collante, 7 jours. Le jour actif est en blanc avec son libellé en citron et un trait citron de 2 px. Un point signale un jour avec un match suivi.
- **Ligne de match :** grille `1fr | 88px | 16px`.
  - Métadonnées (direct ou compétition), puis deux lignes d'équipe (logo de 30 px, nom, score), puis une ligne « enjeu » en 13 px Pierre (buteurs, meilleurs marqueurs, bilans).
  - Colonne de statut séparée par un filet : heure, minute en rouge, « Fin » ou « Final ».
  - L'équipe perdante passe en gris.
  - En basket, l'équipe à l'extérieur est en premier.
- **Ligne compacte (Tous les matchs, depuis le 17 décembre 2026) :** grille `1fr | auto | 1fr`, chaque côté au moins aussi large que son mot le plus long (`minmax(min-content, 1fr)`). Premier club aligné à droite contre son logo, centre, second club. Au centre : l'heure avant le match (15 px, semi-gras, gris clair), sinon le score (19 px) avec le statut dessous en 12 px (rouge pendant le direct, gris après). Sous 360 px de large : noms en 14 px, logos de 18 px, espacements de 6 px.
- **Barre « Nouvelle version disponible » :** fond Surface (`#1b1c1e`) avec un filet de 1 px, rayon de 18 px, au plus 480 px de large. Icône de synchronisation de 18 px, texte en 14 px semi-gras, puis « Plus tard » (bouton petit, contour) et « Mettre à jour » (bouton petit, blanc), qui passent sous le texte quand la place manque. Elle est posée à 92 px du bas, au-dessus de la navigation, et à 16 px du bas dans le centre de match, les pages club et ligue et le lecteur. Elle entre comme le toast, en glissant de 20 px avec un fondu.
- **Meilleurs joueurs (centre de match) :** libellé gris en 14 px dans une colonne de 72 px (il passe à la ligne entre deux mots), logo, nom du joueur, valeur à droite. Une valeur longue (NFL) passe sous le nom, en 12 px gris.
- **Accordéon des compétitions :** une seule ouverte à la fois. Chaque compétition affiche son logo, son nom et son nombre de matchs, en précisant combien sont en direct.
- **Mode sans spoiler :** le score est remplacé par « Score masqué » et une pilule « Révéler ». La ligne de métadonnées affiche « SANS SPOILER » avec un œil barré.
- **Onglets texte (Actus) :** 17 px en 600, gris ; actif en blanc avec un soulignement citron de 2 px. Un point blanc signale les non-lues.
- **Actu en grand :** photo en 16:9 (rayon 14), puis métadonnées (point non lu, type en capitales avec icône, heure), titre 21 px, source. C'est la première carte de chaque section (le plus récent), dans Actus comme dans Découvrir.
- **Actu en ligne :** comme la vue Liste de Carnet. Titre 16 px (en 600 si non lue, 500 en Pierre si lue), avec en option un logo de 30 px et une vignette carrée de 120 px (rayon 10) à droite (104 px dans Carnet). Sous 360 px de large, une carte avec logo et vignette masque le logo. La colonne « Dernières actus » de l'accueil sur grand écran garde des vignettes de 84 px.
- **Titres d'actus :** trois lignes au plus partout (grande carte et ligne), puis « … », avec des retours à la ligne équilibrés (`text-wrap: pretty`). Cette règle ne vaut que pour les titres d'articles : un nom de club ou de ligue n'est jamais coupé.
- **Types d'actu :** Blessure (croix), Résultat (barres), Composition (cercle quadrillé), Transfert (flèches), Officiel (coche). Icônes de 12 px.
- **Affiche (À la une) :** 440 px de haut, photo avec un dégradé vers le noir à 90 %. Surtitre, titre Anton de 72 px (« EN DIRECT. », « JOUR DE MATCH. », « GAME NIGHT. »), une ligne de contexte et la pilule blanche.
- **Héros Découvrir :** 520 px de haut, 20 px de marge de chaque côté, rayon 14, titre Anton de 44 px. « Couvert par N médias » quand l'histoire est reprise par plusieurs sources.
- **Interrupteur :** 48 × 28 px. Éteint : fond Surface haute, bouton gris. Allumé : fond blanc, bouton `#111`.
- **Navigation :** 4 entrées (Accueil, Actus, Découvrir, Mon espace) avec des icônes au trait de 1,8. Active : texte blanc et icône citron, sur une lentille de verre (blanc à 12 %) qui glisse d'un onglet à l'autre avec un léger rebond. La barre est une capsule de verre flottante : rayon 28, à 12 px des bords, 440 px de large au plus. Sur grand écran, capsule verticale de 72 px à gauche, à la hauteur de ses quatre entrées.
- **Liquid Glass (depuis le 19 décembre 2026, repris de Carnet) :** voile sombre, flou (14 à 24 px) avec saturation, reflet en dégradé sur le pourtour et ombres internes. Voile : fond à 60 % pour la capsule, à 72 % pour les en-têtes, Surface à 78 % pour les feuilles et la barre « Nouvelle version ». Surfaces : en-têtes fixes, barre du bas, barre « Nouvelle version », feuilles, barre et boutons ronds du lecteur, boutons ronds des pages club et ligue. Jamais sur les cartes d'articles ni sur les lignes. Pas de halo coloré. Sur iPhone et iPad, flou et reflets seulement (Safari n'accepte pas la réfraction des bords). Avec « Réduire la transparence », les voiles redeviennent pleins.
- **Premiers pas :**
  - Intro : mosaïque de logos de 64 px (rayon 18) dans un encart Surface (rayon 24), titre Anton de 38 px centré, pilule blanche « Commencer » et lien gris « Plus tard ».
  - En-tête des étapes : bouton retour rond, barre de progression en deux segments de 44 × 3 px (citron quand l'étape est atteinte, Surface haute sinon), « Passer » à droite. Titre Anton de 34 px en capitales.
  - Ligne de sélection : logo carré de 52 px (rayon 18), surtitre de 11 px en capitales (ville, ou ligue en football), nom en 17 px 600, bouton rond de 44 px. Le + sur Surface devient une coche sur fond blanc.
  - Bac des choix : logos de 48 px (rayon 16) avec une pastille blanche numérotée de 20 px, puis la pilule « Continuer ». Sans choix, la pilule passe en Surface et dit « Choisis au moins un suivi ».
  - Rangement : mêmes lignes que Mon espace, avec un bouton œil barré pour le mode sans spoiler (inversé en blanc quand il est actif).
- **Liste « Mes favoris » (Mon espace, premiers pas) :** une ligne par favori : logo de 30 px, nom en 16 px 600 avec « Club · ligue » ou « Ligue · sport » en dessous, flèches haut et bas, puis une poignée à trois traits (32 × 44 px) tout à droite. La ligne prise passe sur fond Surface et suit le doigt.
- **Page club ou ligue :**
  - En-tête sur la couleur du club (sa couleur principale) ou de la ligue, avec un texte noir ou blanc selon la clarté du fond. Il contient un bouton retour rond, l'œil sans spoiler et la pilule « Suivi » (blanche, ou noire sur un fond clair ; « Suivre » sur fond translucide si le club n'est pas suivi). Viennent ensuite la tuile du logo (64 px, rayon 18, sur sa couleur de rail), le nom en Anton 34 px, la ligue soulignée (lien vers sa page) et jusqu'à trois chiffres en Anton 24 px.
  - Sous l'en-tête, les onglets texte habituels, collants sous la barre d'état. Tout le contenu est sur le fond noir.
  - Forme : 5 pastilles de 36 px (rayon 10). Victoire en blanc avec la lettre noire, nul en Surface haute, défaite en simple contour. Ni vert ni rouge.
  - Classement : grille `28px | 1fr | 36px | 44px | 40px`, logo de 22 px. Le club de la page et les clubs suivis sont sur fond Surface, et la dernière colonne est en gras.
  - Calendrier : grille `64px | 1fr | auto` (date, affiche, score ou heure). Une défaite est en gris, le direct en rouge.
  - Effectif : numéro en Anton 18 px gris, nom en 15 px 600, âge en légende.
  - Aperçu du club : chiffres de la saison sur une grille de 3 colonnes (valeur en Anton 24 px, libellé en 12 px gris, filets entre les rangées). Historique et fiche en lignes `84px | 1fr | auto` (saison ou intitulé en gris, valeur en 600).
  - Calendrier de ligue : en-tête de journée collant sous les onglets, titre en 17 px 600, dates en 12 px gris, badge citron « PROCHAINE » (22 px de haut) sur la journée qui arrive. Sous-titres de jour en surtitre, puis les lignes de match complètes (buteurs, meilleurs marqueurs, bilans). Pendant un chargement, un petit indicateur rotatif s'affiche en haut ou en bas.
- **En-têtes fixes :** plaque de Liquid Glass (fond `#090a0c` à 72 %, flou de 20 px), le contenu passe dessous, flouté. Avant le 19 décembre 2026 : fond plein, sans transparence ni flou. Un filet doux apparaît dessous au défilement. En mode compact : barre de titre de 52 px, titre de vue en Anton 22 px, boutons icône de 36 px, tuiles du rail de 36 px (rayon 11) sans nom, barre des jours de 48 px. Les transitions durent 0,22 s.
- **Barre de page (club, ligue) :** 56 px plus la zone de la barre d'état, sur la couleur de l'en-tête. Le nom en Anton 20 px apparaît en fondu au défilement.
- **Journées d'une ligue :** chaque journée est un bloc Surface (rayon 24, marges internes de 16 px, 14 px entre deux blocs). L'en-tête du bloc reste collé sous les onglets. La prochaine journée a un contour blanc de 1 px à 45 % et le badge citron « PROCHAINE ».
- **Grand écran (768 px et plus) :** navigation verticale de 96 px à gauche, avec un filet à droite, et des entrées de 76 px de haut. L'Accueil est sur deux colonnes (`1fr | 340px`), la colonne d'actus étant séparée par un filet doux et collée sous l'en-tête. Les autres vues font 760 px de large.
- **Onglet Équipes d'une ligue :** une ligne par club (logo carré de 48 px sur la couleur du club, nom en 16 px 600, « Dans tes favoris » en légende), puis un bouton rond de 44 px : + sur Surface, ou coche sur fond blanc pour un club suivi. Toucher le logo ou le nom ouvre la page du club.
- **Écran vide :** seulement quand tout l'écran est vide. Un titre de 20 px, une phrase grise et une pilule blanche. Une ligne sans contenu est masquée sans message.

## Logos

- **Tailles :** 30 px dans les lignes, 48 px (tuile) dans le rail, 64 px (rayon 18) dans le centre de match. 22 px dans les lignes compactes.
- **Règles :** le logo vient du fournisseur de données (ESPN) et n'est jamais redessiné. Il est affiché en contain à environ 78 %, sur un rond Surface haute. Repli sur le sigle (3 ou 4 lettres, 700). Un logo n'est jamais seul : il est toujours accompagné du nom.

## Icônes

Uniquement en SVG au trait (épaisseur 1,8, extrémités arrondies). Aucun emoji.

## Splash

- **Décor :** fond noir.
- **Monogramme :** un F en Anton 96 px, blanc, qui monte en fondu (0,55 s, départ à 50 ms). Il remplace le sifflet dessiné au trait de l'ancienne identité SIFFLET.
- **Mot FANSIGHT :** en Anton 54 px (espacement 0,06em), les huit lettres montent l'une après l'autre (décalage de 60 ms, de 0,30 s à 0,72 s).
- **Trait citron :** 72 × 3 px, il s'allonge à 1 s.
- **Signature :** « Scores · Actus · Direct » en capitales grises.
- **Sortie :** fondu avec un léger zoom.
- **Timing :** 1,7 s au minimum. Un toucher le passe. Version courte si l'utilisateur a réduit les animations.

## Icône d'app

- **Dessin :** le F en Anton, blanc, centré sur fond noir `#000`, avec un trait citron dessous. C'est l'option B, validée le 17 décembre 2026.
- **Proportions, pour une icône de côté T :** F haut de 0,56 T, remonté de 0,03 T ; trait citron de 0,18 T de large et de 0,028 T d'épaisseur (2 px au minimum), à 0,07 T sous le F.
- **Formats :** à la racine du dépôt : 180 px pour Apple (`apple-touch-icon.png`, iOS arrondit lui-même les coins), 192 et 512 px pour le manifeste, plus deux versions « maskable » (192 et 512 px) où tout est réduit à 80 % pour tenir dans le cercle de sécurité d'Android. Elles sont dessinées avec la vraie police Anton, sans transparence.
