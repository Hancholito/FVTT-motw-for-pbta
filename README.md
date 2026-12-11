<div align="center">

# 🌙 Monster of the Week pour Foundry VTT v14
### *Une fiche, des livrets, une cabane pleine de monstres.*

![Foundry v14](https://img.shields.io/badge/Foundry%20VTT-v14-informational?style=flat-square)
![PbtA 1.2.0+](https://img.shields.io/badge/PbtA-1.2.0%2B-8a2be2?style=flat-square)
[![Dernière version](https://img.shields.io/github/v/release/Hancholito/FVTT-motw-for-pbta?style=flat-square&label=version)](../../releases/latest)
![Gratuit](https://img.shields.io/badge/prix-gratuit-brightgreen?style=flat-square)
![FR / EN](https://img.shields.io/badge/langues-FR%20%7C%20EN-orange?style=flat-square)

*Module non officiel, gratuit et publié avec l'autorisation de Michael Sands.*

🇬🇧 **[English version → README.en.md](README.en.md)**
🇫🇷 **J’ÉTUDIE LA POSSIBILITÉ DE REMPLACER CE MODULE PAR UN SIMPLE PACK DE TRADUCTION FR POUR BABELE.**

</div>

---

## Le pitch

Les monstres ne prennent pas de vacances, les mises à jour de Foundry non plus.
Ce module reprend le travail de [Rangertheman](https://github.com/Rangertheman/motw-for-pbta) (qui n'est plus maintenu) et le remet d'aplomb pour **Foundry VTT v14** et le système **Powered by the Apocalypse 1.2.0+** : une fiche repensée, un assistant de création de personnage, une montée de niveau automatisée, un compendium d'équipement, des icônes partout, et une vraie **édition française**.

Vous incarnez les chasseurs, le Gardien tient les monstres. Nous, on s'occupe de la paperasse.

## Installation express

1. Dans Foundry : **Modules complémentaires → Installer un module**.
2. Collez le manifeste de l'édition voulue, puis validez :

   | Édition | Manifeste |
   |---|---|
   | 🇫🇷 Française (`motw-for-pbta`) | `https://github.com/Hancholito/FVTT-motw-for-pbta/releases/latest/download/module-fr.json` |
   | 🇬🇧 Anglaise (`motw-for-pbta-en`) | `https://github.com/Hancholito/FVTT-motw-for-pbta/releases/latest/download/module-en.json` |

3. Créez ou ouvrez un monde **Powered by the Apocalypse** (système [pbta](https://gitlab.com/asacolips-projects/foundry-mods/pbta), version 1.2.0 ou plus) et activez le module.

⚠️ N'activez qu'**une seule** des deux éditions dans un même monde, et jamais avec le module d'origine : elles configurent les mêmes fiches.

*Installation manuelle : décompressez l'archive de la dernière [release](../../releases) dans `Data/modules/`.*

## Ce que vous y trouvez

### 🧙 Un assistant de création de personnage
Choisissez un livret : la fenêtre des manœuvres s'ouvre, puis la fiche enchaîne toute seule.
1. **Livret et manœuvres.**
2. **Onglet Description** : apparence et ligne de caractéristiques.
3. **Onglet Équipement** : une fenêtre propose le matériel du livret, et de lui seul. Les objets fournis sont ajoutés d'office, les choix (« deux armes parmi… ») sont bloqués au nombre exact.

Un bandeau « Création du personnage » reste en haut de la fiche tant que ce n'est pas fini : fermer une fenêtre ne perd rien, on reprend où on s'était arrêté. Le MJ peut terminer la création sans tout faire, ou rouvrir la fenêtre de matériel depuis l'onglet Équipement.

### 🖱️ Un onglet Description qui travaille pour vous
- **Apparence** : les choix du livret sont des boutons, reportés dans la fiche sans écraser vos notes.
- **Caractéristiques** : un clic sur une ligne applique les cinq valeurs d'un coup, puis la ligne se verrouille (le MJ garde la clé).
- **Histoire** : chaque lien a sa zone pour y noter le nom du personnage concerné.

### ⬆️ Une montée de niveau automatisée
La flèche à côté du niveau s'allume quand les cinq cases d'expérience sont cochées. Elle ouvre les améliorations du livret, se sélectionnent d'un clic, et s'appliquent seules :
- **+1 à une caractéristique** (avec son maximum), **autre manœuvre** du livret ou **d'un autre livret**, **point de Chance** récupéré ;
- les améliorations avancées se débloquent après cinq améliorations ;
- les améliorations à choix ouvrent leur propre fenêtre : **refuge** (options de l'Expert, sans doublon), **manœuvres de base avancées**, **allié / équipe / Guide…** (nom et précisions), **retraite**, **second chasseur**, **changement de type**.

Seul le MJ peut toucher au niveau à la main.

### 🎭 Une fiche plus lisible
Caractéristiques en colonne sous le portrait, jauges (Dégâts, Instable, Chance, Expérience) regroupées, et description des manœuvres en infobulle au survol.

### 🗡️ Un compendium Équipement
Plus de 250 objets (armes, armures, transports, matériel, attaques de base, options) avec leurs étiquettes (0-dégât, contondant, fer, discret, bruyant…). Les listes d'équipement des livrets y renvoient directement.

### 🧛 Tous les livrets
- Les **18 livrets** du manuel, du *Tome of Mysteries* et de l'*Hardcover Edition*.
- **9 livrets supplémentaires** : La Créature, Le Dur à Cuire, L'Exilé, Le Gamin Fouinard, Le Luchador, Le Savant Fou, L'Invoqué, Le Chasseur de Gros Gibier, Le Scientifique Déchaîné.
- Les manœuvres de base, de Chance, les enquêtes plus flexibles et les manœuvres étranges alternatives.

### 🎨 Plus de 330 icônes
Manœuvres, objets, étiquettes d'amélioration, livrets : chacun a son pictogramme, avec un code couleur par catégorie.

### 📖 Jouer un chasseur *(édition française)*
Les points clés du livret du chasseur, traduit et découpé en entrées de journal consultables en jeu.

## Deux éditions, un seul dépôt

| | Édition française (`fr/`) | English edition (`en/`) |
|---|---|---|
| Textes | Traduction française complète des compendiums | Textes d'origine |
| Livrets supplémentaires | 9, d'après le PDF français | 9, **traduction non officielle** depuis le français |
| Plus | *Jouer un chasseur* | |
| Journal des modifications | [`fr/CHANGELOG.md`](fr/CHANGELOG.md) | [`en/CHANGELOG.md`](en/CHANGELOG.md) |

Les deux éditions partagent les mêmes numéros de version et les mêmes fonctions.

## Limites connues

- Les 9 livrets supplémentaires de l'édition anglaise sont ma traduction, pas un texte officiel : noms et formulations peuvent différer d'une éventuelle version officielle.
- Les étiquettes utilisent encore un type d'objet que PbtA juge déprécié ; son bandeau d'avertissement est simplement masqué.
- Les améliorations de livret propres à une seule manœuvre (case de blessure en plus, choix d'un Rituel…) sont notées avec leur précision, mais leur effet reste à gérer à la main.

Une idée, un bug, un monstre mal élevé ? Ouvrez une [issue](../../issues).

---

## Crédits et licences

- **Monster of the Week** est une création de Michael Sands, © Generic Games / Evil Hat Productions. Module réalisé avec son autorisation, tant qu'il reste gratuit. Ce n'est pas un produit officiel.
- Module d'origine : [motw-for-pbta](https://github.com/Rangertheman/motw-for-pbta) de Krister Persson (Rangertheman), licence MIT.
- Système PbtA pour Foundry : Asacolips.
- Livrets additionnels : *Tome of Mysteries* (Le Privé : Mark Tygart, L'Envoûteur : Bruno Dias, Le Pararomantique : Michał Werder, Le Chercheur : Michael Sands), *Hardcover Edition* (Le Fouineur, Le Spectaculaire : Michael Sands).
- Livrets supplémentaires : La Créature, Le Luchador, Le Savant Fou et Le Chasseur de Gros Gibier de Reid San Filippo ; L'Invoqué de Steve Hickey ; Le Dur à Cuire, L'Exilé, Le Gamin Fouinard et Le Scientifique Déchaîné (auteurs non crédités dans le PDF source).
- Icônes : [game-icons.net](https://game-icons.net) (CC BY 3.0, certaines CC0), recolorées. Détail des auteurs dans `icons/CREDITS.json`.
- Utilisé selon la [Third Party License](https://genericgames.co.nz/third_party_policy/) de Generic Games.

<div align="center">

*Bonne chasse. Et gardez une case de Chance de côté.*

</div>
