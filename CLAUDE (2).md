# SIFFLET — fichier de passation (CLAUDE.md)

État au 16 décembre 2026. À lire en entier avant toute modification. Les règles de design sont dans `DESIGN.md`.

## 1. Le projet

App mobile de scores en direct et d'actualités sportives, multisport, dans l'esprit de FotMob, theScore et The Athletic. L'utilisateur choisit ses sports, ses clubs et ses ligues.

- **Noms successifs :** Sport4, puis COURTSIDE, puis **SIFFLET** (nom définitif). « Bordo » a été essayé puis refusé. Gradin, Vigie, Dossard, Tribun, Pulso, Élan et Fervo sont écartés car déjà pris ou trop proches de noms existants.
- **Avant le lancement :** vérifier que la marque SIFFLET est libre (INPI, EUIPO). Seuls les stores d'apps ont été vérifiés.
- **Auteur :** Yancey, designer UX/produit et développeur front-end solo, en Guadeloupe (UTC−4). Il teste surtout sur iPhone (Safari iOS), aussi sur iPad.
- **Hébergement visé :** GitHub Pages, comme Carnet et Briefeed (fichier renommé `index.html`).

### Liens

- **Canevas Claude Design (maquettes validées) :** https://claude.ai/code/artifact/e8aa18c3-820c-406e-9bf4-507acfe88478
- **Feuille de calcul de la partie 1 (audit, stratégie, architecture) :** artifact `b55065f8-a864-41a6-9371-41585554fc3c`. Elle porte encore le nom COURTSIDE.
- **App :** `sifflet.html`, un seul fichier en vanilla JS (version 0.1).

## 2. Mode de travail (à respecter)

- Toujours répondre en français, en prose concise avec peu de mise en forme. Aucun emoji : icônes SVG uniquement.
- Si l'intention est ambiguë, poser une question avant de construire et signaler les ambiguïtés dès le départ.
- Ordre des étapes : proposer en prose, attendre la validation, faire un prototype autonome, et seulement ensuite intégrer dans le vrai fichier.
- Faire des patchs ciblés (`str_replace`) plutôt que des réécritures complètes.
- Ne jamais modifier la structure CSS/HTML existante ni substituer des valeurs sans permission explicite.
- Livrer en parties numérotées, validées une par une, et toujours fournir le fichier final.
- Avant chaque livraison : `node --check` sur le JS et vérification de l'équilibre des balises HTML.
- Une ligne sans contenu est masquée sans message. Un état vide n'apparaît que quand tout un écran est vide.
- Yancey tranche vite ; une fois qu'il a validé, exécuter sans redemander.

## 3. Feuille de route

| Partie | Contenu | Statut |
|---|---|---|
| 1 | Audit, moments d'usage, espaces, centre de match, feuille de route (feuille de calcul) | Validée |
| 2 | Design system v2, dérivé des principes Nike, version sombre | Validée |
| 3 | Écrans du canevas : Accueil, Actus, Match foot, Match basket, Découvrir, Mon espace | Validée |
| 4 | App en un seul fichier avec données réelles, version 0.1 | Livrée, à tester sur iPhone |
| 5 | QA et rapport final : ce qui est fait, ce qui est simulé, ce qui demande une API, recommandations | À faire |

## 4. Décisions et refus (ne pas revenir dessus sans qu'il le demande)

- **Refusés :** le verre dépoli, les halos colorés et les couleurs vives. Il veut du sobre : fond noir, blanc et gris, avec le rouge réservé au direct et le citron rare.
- **Référence de mise en page :** le squelette « Courtside » fait avec ChatGPT. Mise en page plate, en lignes façon theScore, avec un rail de suivis ronds en haut.
- **Typographie :** Anton (inspirée de l'affiche GAMEDAY) pour les titres d'affiche et les scores. Jamais pour les titres d'articles, qui sont en Newsreader.
- **Accueil :** une seule page qui réunit l'ancien Accueil et les anciens Résultats. L'onglet Résultats est remplacé par Actus.
- **Actus :** trois onglets.
  - **Pour toi :** un bloc par club, dans l'ordre choisi par l'utilisateur.
  - **Récents :** tout, par ordre chronologique.
  - **Ligues :** une section par ligue suivie.
  - L'idée vient de FotMob, mais pas son squelette.
- **Découvrir :** l'éditorial, à distinguer d'Actus qui donne les faits bruts récents.
- **Logos :** sur le canevas, ce sont des emplacements d'image, jamais redessinés. Dans l'app, ils viennent des logos ESPN, avec le sigle en repli.
- **Données fictives :** jamais de vrais noms de joueurs dans les données fictives du canevas (noms inventés). Aucune photo de vrai joueur insérée.
- **Règle de la mission :** ne jamais présenter des données fictives comme du direct. Sans API, la démo est clairement étiquetée (badge « Démo »).
- **Démarrage :** splash à l'ouverture, façon The Athletic mais avec notre propre identité (le sifflet se dessine, puis le mot SIFFLET).

## 5. Écrans du canevas (fichiers du projet Claude Design)

| Fichier | Titre | Contenu |
|---|---|---|
| `DesignSystem.dc.html` | 00 Design system | 11 sections, dont la section 11 sur les logos |
| `Main.dc.html` | 01 Accueil | Fusion Accueil et Résultats. Rail filtrant, barre des jours collante, briefing, À la une, Tes matchs, Tous les matchs en accordéon (une compétition ouverte à la fois) |
| `Match.dc.html` | 02 Match en direct | Football. Onglets Résumé (élan du match, temps forts), Stats, Compos (terrain), Classement |
| `MatchNBA.dc.html` | 02b Centre de match basket | Tableau par quart-temps. Onglets Résumé, Équipes, Joueurs, Classement |
| `Actus.dc.html` | 03 Actus | Onglets Pour toi, Récents, Ligues, avec un réglage « Onglet affiché » |
| `Discover.dc.html` | 04 Découvrir | Éditorial |
| `MonEspace.dc.html` | 05 Mon espace | Clubs et ligues réordonnables, alertes, sans spoiler, préférences, encart démo |

Les maquettes sont générées par des scripts Python (`gen/*.py`, avec les utilitaires partagés dans `gen/common.py`).

## 6. Architecture de `sifflet.html` (version 0.1)

Le fichier unique est assemblé à partir de quatre blocs JS, dans cet ordre.

### `a_core` : utilitaires, catalogue, stockage, réseau

- **Utilitaires :** `$`, `$$`, `esc()` (échappement obligatoire de tout texte externe) et `svg(name)` (icônes dans l'objet `I`).
- **`LEAGUES`** : `pl`, `ll`, `l1`, `ucl`, `sa`, `bl`, `nba`. Chaque ligue a `sport`, `lg` (slug ESPN), `kw` (mots-clés pour les actus) et `logo`.
- **`TEAMS`** : 17 clubs. Chaque club a `l` (sa ligue), `espn` (id d'équipe ESPN, de mémoire, à vérifier), `m` (morceaux de nom pour reconnaître les matchs), `kw` (mots-clés pour les actus), `logo` (CDN ESPN) et `bbc` (slug du flux BBC par club, s'il existe).
- **`BASE_SOURCES`** : les flux RSS.
  - L'Équipe Football et Basket (`dwh.lequipe.fr`).
  - RMC Sport Football.
  - Basket USA (adresse vérifiée).
  - BBC Sport Football.
  - The Guardian Football.
  - ESPN NBA et ESPN Football en RSS (adresse NBA vérifiée).
- **Sources ajoutées automatiquement par `allSources()`** :
  - ESPN News, en JSON, pour chaque ligue suivie.
  - Le flux BBC du club, pour chaque club suivi qui en a un.
- **Stockage :** `localStorage['sifflet.v1']`, qui contient l'objet `S` :
  - `clubs[]` et `leagues[]` (dans l'ordre choisi) ;
  - `alerts{}` et `spoiler{clé:bool}` ;
  - `read{idActu:ts}` ;
  - `off{idSource:bool}` (sources désactivées) ;
  - `lastVisit` et `briefRead`.
- **Autres clés `localStorage` :** `sifflet.news` (cache des actus et de l'état des sources) et `sifflet.proxy` (indice du dernier proxy qui a fonctionné).
- **Réseau :** `getText(url)` essaie d'abord en direct, puis la cascade `PROXIES` (corsproxy.io, allorigins, codetabs, cors.eu.org), avec un délai maximal par tentative. `getJSON` repose dessus.

### `b_data` : données (objet `D`)

- **`loadDay(ymd)`** : appelle `https://site.api.espn.com/apis/site/v2/sports/{sport}/{lg}/scoreboard?dates=AAAAMMJJ` pour les 7 ligues et normalise chaque match avec `normGame()`.
  - Le cache dure 30 s pour le jour même et 10 min pour les autres jours.
  - Si toutes les requêtes du jour échouent, l'app passe sur `demoGames()` avec le drapeau `demo`.
- **Forme d'un match :**
  `{id, lk, sport, date, state:'pre'|'in'|'post', stName, short, clock, period, home, away, venue, details[], tv}`
  - `home` et `away` : `{id, name, short, abbr, logo, score, winner, rec, lines[], lead{points,rebounds,assists}}`.
  - `details` (football) : buts et cartons, chacun avec la minute, l'équipe et le joueur.
- **`loadSummary(g)`** : appelle `/summary?event=ID` pour le centre de match. On y lit :
  - `keyEvents` (événements clés) ;
  - `boxscore.teams[].statistics` (statistiques d'équipe) ;
  - `boxscore.players` (joueurs NBA) ;
  - `rosters` (compositions football) ;
  - `standings.groups` (classement).
  - Le décodage reste défensif ; une section sans données est masquée.
- **Suivis :** `clubOf()`, `gameClubs()` et `isMine()` reconnaissent les clubs suivis (par l'id ESPN ou par le nom). `masked(g)` applique le mode sans spoiler par club ou par ligue ; les scores révélés sont gardés dans `UI.revealed`.
- **`syncNews()`** : quatre requêtes en parallèle sur les sources actives.
  - Lecture avec `parseFeed()` (RSS ou Atom, image tirée de media:content, d'une pièce jointe ou de la première image du contenu) ou `parseEspnNews()`.
  - Dédoublonnage par lien puis par titre normalisé ; on garde 4 jours, 400 actus au plus.
  - Repli `demoNews()` si rien ne répond et que le cache est vide.
- **Rapprochements :** `newsFor(kind,k)` et `clubOfNews()` relient une actu à un club ou à une ligue par mots-clés.
- **`typeOf()`** : classe les actus par expressions régulières en Blessure, Transfert, Composition, Officiel ou Résultat.
- **`stories()`** : regroupe les titres qui se ressemblent (indice de Jaccard, seuil 0,28) pour alimenter Découvrir. Le score d'une histoire compte le nombre de médias distincts.

### `c_ui` : rendu (objet `UI`)

- **État de l'interface :** `view`, `day` (décalage en jours), `filter{kind,k}`, `query`, `sport`, `open` (accordéon), `newsTab` (`pt`, `rc` ou `lg`), `expand`, `match`, `mtab`, `revealed`, `item`.
- **Fonctions de rendu :** `renderHome`, `renderNews`, `renderDisc`, `renderMe`, `openSheet` (ajout d'un suivi).
- **Briefing :** `briefLines()` produit au plus 4 lignes, construites à partir des vrais matchs (direct, terminé depuis la dernière visite, à venir) et du nombre d'actus récentes.
- **À la une :** `affiche()` choisit le match suivi en direct, sinon le prochain, sinon le dernier terminé. Le fond est la photo d'une actu du club, ou les deux logos en repli.

### `d_app` : centre de match, lecteur, événements, démarrage

- **Centre de match :** rafraîchi toutes les 30 s pendant un match en direct.
  - Football : Résumé, Stats, Compos, Classement.
  - NBA : Résumé (meilleurs joueurs), Équipes, Joueurs, Classement.
- **Lecteur :** Readability 0.5.0 et DOMPurify 3.1.6, chargés à la demande depuis jsdelivr. Si l'extraction échoue, il affiche le résumé de l'actu et un bouton vers l'article d'origine.
- **Événements :** une seule écoute des clics sur le document, avec l'attribut `data-act`.
- **Retour arrière :** `history.pushState` pour le match et le lecteur, ce qui fait marcher le geste retour d'iOS. `UI.skipPop` évite la course entre deux retours.
- **Démarrage :** le splash dure au moins 1,7 s et au plus 3,2 s ; un toucher le passe.
  - Les matchs de la veille et du lendemain sont préchargés.
  - Actus synchronisées toutes les 10 min, scores en direct toutes les 30 s.
  - Resynchronisation quand l'app revient au premier plan.

### Sources de l'assemblage

Les fichiers sources sont `src/shell.html`, `src/style.css`, `src/a_core.js`, `src/b_data.js`, `src/c_ui.js` et `src/d_app.js`. `build.py` les concatène, lance `node --check` et vérifie les balises.

## 7. À vérifier et à faire

- **Tester sur iPhone :** vérifier qu'ESPN répond en direct (CORS) et quels flux passent. L'état de chaque source est visible dans Mon espace.
- **Adresses à vérifier :** L'Équipe, RMC Sport, BBC Sport et The Guardian n'ont pas pu être ouverts pendant la construction.
- **Ids ESPN des équipes :** écrits de mémoire. La reconnaissance se rabat sur le nom, mais il faut contrôler.
- **Hébergement :** l'app ne fonctionne pas dans un artifact Claude, car la politique de sécurité y bloque les appels réseau et les images externes. Passer par GitHub Pages ou ouvrir le fichier dans Safari.
- **Pas encore faits :**
  - Les vraies notifications : les alertes sont seulement enregistrées.
  - Un manifeste PWA, une icône d'écran d'accueil et le fonctionnement hors ligne au-delà du cache.
  - Le calendrier du mois, la recherche dans Actus, les pages équipe et joueur.
- **Fragile :** le décodage du classement ESPN, dont le format varie selon la ligue.
- **Partie 5 :** la QA et le rapport final.
