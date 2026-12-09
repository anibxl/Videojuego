# Hoop Bounce — Remplir la Play Console, écran par écran

> Guide à suivre dans l'ordre. Tous les fichiers sont dans le **kit d'import**
> (`HoopBounce-PlayConsole-kit.zip`, recréé par `node store/tools/make-console-kit.mjs`). Les textes à coller sont
> dans `textes/`. Compter environ 1 heure.
>
> ⛔ **Ne pas cliquer** sur « Envoyer pour examen », « Publier », « Déployer » ni « Lancer le déploiement en
> production » tant que tout n'est pas relu. Ce guide s'arrête juste avant.

## 0. Avant de commencer (2 décisions à prendre)

| À décider | Pourquoi | Conseil |
|---|---|---|
| **Adresse e-mail publique** du jeu | obligatoire, affichée sur la fiche | une adresse dédiée (ex. `hoopbounce.contact@…`), pas l'adresse personnelle |
| **Adresse (URL) de la politique de confidentialité** | obligatoire pour tout jeu | ✅ publiée sur la branche `gh-pages` du dépôt : **`https://anibxl.github.io/Videojuego/`** (à activer une fois : GitHub › Settings › Pages › Branch `gh-pages` / `(root)` › Save) ; contact : les issues du dépôt |

## 1. Créer l'application

**Toutes les applications › Créer une application**

| Champ | Valeur |
|---|---|
| Nom de l'application | `Hoop Bounce` |
| Nom du package (si demandé) | `com.echospeed.hoopbounce` › « Vérifier la disponibilité » |
| Langue par défaut | Français (France) – fr-FR |
| Application ou jeu | **Jeu** |
| Sans frais ou payante | **Sans frais** (définitif) |
| Déclarations | cocher les 2 cases (règles du programme, lois d'export des États-Unis) |

## 2. Tableau de bord › « Configurer votre application »

Chaque tâche s'ouvre depuis le tableau de bord. Réponses (justifications dans `store/CHECKLIST.md` § 4 à 6) :

| Tâche | Réponse |
|---|---|
| **Règles de confidentialité** | l'URL de la politique hébergée (§ 0) |
| **Accès à l'application** | « Toutes les fonctionnalités sont disponibles sans restrictions d'accès » |
| **Annonces** | « Non, mon application ne contient pas d'annonces » |
| **Classification du contenu** | catégorie **Jeu** ; e-mail du § 0 ; **Non** à toutes les questions (violence, peur, sexualité, langage, drogues, jeux d'argent simulés, achats aléatoires, interactions entre utilisateurs, partage de position, achats numériques, contenu non filtré) → attendu : PEGI 3, ESRB Everyone, IARC 3+ |
| **Public cible et contenu** | tranches **13-15, 16-17, 18 et plus** ; « Attire involontairement les enfants ? » **Non** |
| **Applications d'actualités** | Non |
| **Applications liées à la COVID-19** | Non (si la question apparaît) |
| **Sécurité des données** | « Collecte ou partage des types de données requis ? » **Non** → « Aucune donnée collectée », « Aucune donnée partagée » |
| **Applications gouvernementales** | Non |
| **Fonctionnalités financières** | « Mon application ne propose aucune fonctionnalité financière » |
| **Santé** | « Mon application ne propose aucune fonctionnalité de santé » |
| **Identifiant publicitaire** (si demandé) | **Non** : l'application ne l'utilise pas (pas de SDK publicitaire, pas de permission `AD_ID`) |

## 3. Paramètres du Store (« Catégorie de l'application et coordonnées »)

| Champ | Valeur |
|---|---|
| Application ou jeu | Jeu |
| Catégorie | **Arcade** |
| Tags (5 au plus) | Arcade · Plates-formes · Basket-ball · Adresse (ou Physique) · Hors ligne (sinon : Un joueur) |
| Adresse e-mail | l'adresse du § 0 |
| Site Web | facultatif : la page de la politique peut servir de site |
| Téléphone | vide (sauf statut de « professionnel » dans l'UE) |
| Annonces externes | ne pas cocher |

## 4. Fiche principale du Store

**Développer › Fiche principale du Store.** Textes : `textes/fr/` (puis traductions EN et ES : bouton « Gérer
les traductions » › « Ajouter vos propres traductions » › anglais (États-Unis) en-US, espagnol (Espagne) es-ES ;
textes dans `textes/en/` et `textes/es/`).

| Champ | Fichier du kit |
|---|---|
| Nom de l'application (30) | `textes/<langue>/1-nom.txt` |
| Description courte (80) | `textes/<langue>/2-description-courte.txt` |
| Description complète (4 000) | `textes/<langue>/3-description-complete.txt` |
| Icône de l'application (512 × 512, PNG 32 bits) | `graphismes/icone-512-noel.png` (après Noël : `icone-512.png`) |
| Image de présentation (1024 × 500) | `graphismes/banniere-noel-<langue>.png` (après Noël : `banniere-<langue>.png`) |
| Vidéo | vide (facultatif ; storyboard : `store/VIDEO.md`) |
| Captures d'écran du téléphone | `captures/<langue>/1-telephone/` : les 8 fichiers, dans l'ordre 1 → 8 |
| Captures tablette 7 pouces | `captures/<langue>/2-tablette-7/` : les 8 fichiers |
| Captures tablette 10 pouces | `captures/<langue>/3-tablette-10/` : les 8 fichiers |
| Chromebook, Android TV, Wear OS… | rien (non concernés) |

Pour chaque traduction, refaire la bannière et les captures avec les fichiers de la langue (la Console garde sinon
les images françaises).

## 5. Version (piste)

⚠️ **Compte personnel créé après le 13 novembre 2023** : la production n'est accessible qu'après un **test fermé**
(au moins 12 testeurs inscrits pendant 14 jours d'affilée). Dans ce cas, faire d'abord le § 5 sur la piste
**Tests › Test fermé**, puis demander l'accès à la production depuis le tableau de bord. Compte d'organisation ou
compte plus ancien : piste **Production** directement.

1. **Production › Créer une version** (ou Test fermé › Créer une version).
2. **Signature d'application par Google Play** : accepter (« Choisir une clé de signature » › clé générée par
   Google). Notre clé reste la **clé d'import** (empreinte SHA-256 `FF:D8:A3:32:…:7C:55`).
3. **App bundles › Importer** : `aab/HoopBounce-1.0.0-16-release.aab` → la Console doit afficher
   **1.0.0 (16)**, `com.echospeed.hoopbounce`, API 24 à 36.
4. **Nom de la version** : `1.0.0 (16)` (proposé automatiquement).
5. **Notes de version** : coller `textes/notes-de-version.txt` (balises `<fr-FR>`, `<en-US>`, `<es-ES>`).
6. **Pays et régions** (production) : tous.
7. **Suivant** › écran « Vérifier et lancer » : lire les messages.
   - **Erreurs** (rouges) : bloquantes, voir le tableau ci-dessous.
   - **Avertissements** attendus et **non bloquants** : « aucun fichier de désobscurcissement » (pas de code
     Java/Kotlin à désobscurcir : jeu en HTML) et « aucun symbole de débogage natif » (pas de code natif).

⛔ **S'arrêter ici.** Le dernier bouton (« Enregistrer et publier » / « Lancer le déploiement en production » /
« Envoyer pour examen ») est à cliquer par le porteur du projet, après relecture.

## Si la Console affiche une erreur

| Message | Cause | Solution |
|---|---|---|
| « Le code de version 16 a déjà été utilisé » | un AAB 16 a déjà été importé | augmenter `VERSION_CODE` dans `tools/build-release.mjs`, `node tools/build-release.mjs`, réimporter |
| « L'APK ou le bundle est signé avec une clé incorrecte » | autre clé d'import enregistrée | utiliser `native/release/keys/` (empreinte ci-dessus) ; sinon, réinitialiser la clé d'import (support Google) |
| « Le nom de package existe déjà » | identifiant pris par une autre application | changer `com.echospeed.hoopbounce` dans `tools/build-release.mjs` et reconstruire (avant la 1re publication seulement) |
| « Vous devez renseigner… » / tâches incomplètes | une tâche du § 2 ou une langue de la fiche n'est pas terminée | ouvrir la tâche indiquée, la compléter |
| « Votre application cible un niveau d'API trop bas » | — | ne doit pas arriver : API 36 ciblée |
