<div align="center">

# 🌙 Monster of the Week for Foundry VTT v14
### *A sheet, playbooks, and a cabin full of monsters.*

![Foundry v14](https://img.shields.io/badge/Foundry%20VTT-v14-informational?style=flat-square)
![PbtA 1.2.0+](https://img.shields.io/badge/PbtA-1.2.0%2B-8a2be2?style=flat-square)
[![Latest version](https://img.shields.io/github/v/release/Hancholito/FVTT-motw-for-pbta?style=flat-square&label=version)](../../releases/latest)
![Free](https://img.shields.io/badge/price-free-brightgreen?style=flat-square)
![FR / EN](https://img.shields.io/badge/languages-FR%20%7C%20EN-orange?style=flat-square)

*Unofficial, free module, published with Michael Sands' permission.*

🇫🇷 **[Version française → README.md](README.md)**

</div>

---

## The pitch

Monsters don't take holidays, and neither do Foundry updates.
This module picks up the work of [Rangertheman](https://github.com/Rangertheman/motw-for-pbta) (no longer maintained) and gets it back on its feet for **Foundry VTT v14** and the **Powered by the Apocalypse 1.2.0+** system: a redesigned sheet, a character creation assistant, automated level-up, an equipment compendium, icons everywhere, and a proper **French edition**.

You play the hunters, the Keeper runs the monsters. We'll deal with the paperwork.

## Quick install

1. In Foundry: **Add-on Modules → Install Module**.
2. Paste the manifest of the edition you want, then confirm:

   | Edition | Manifest |
   |---|---|
   | 🇬🇧 English (`motw-for-pbta-en`) | `https://github.com/Hancholito/FVTT-motw-for-pbta/releases/latest/download/module-en.json` |
   | 🇫🇷 French (`motw-for-pbta`) | `https://github.com/Hancholito/FVTT-motw-for-pbta/releases/latest/download/module-fr.json` |

3. Create or open a **Powered by the Apocalypse** world (Asacolips' [pbta](https://gitlab.com/asacolips-projects/foundry-mods/pbta) system, version 1.2.0 or later) and enable the module.

⚠️ Enable only **one** of the two editions in a given world, and never alongside the original module: they configure the same sheets.

*Manual install: unzip the archive from the latest [release](../../releases) into `Data/modules/`.*

## What you get

### 🧙 A character creation assistant
Pick a playbook: the moves window opens, then the sheet carries on by itself.
1. **Playbook and moves.**
2. **Description tab**: look and ratings line.
3. **Equipment tab**: a window offers the playbook's gear, and only that. Fixed items are added automatically; choices ("pick two weapons from…") are locked to the exact number.

A "Character creation" banner stays at the top of the sheet until you're done: closing a window loses nothing, you resume where you left off. The GM can end the creation early, or reopen the gear window from the Equipment tab.

### 🖱️ A Description tab that works for you
- **Look**: the playbook's choices are buttons, carried over to the sheet without overwriting your notes.
- **Ratings**: one click on a line applies all five values at once, then the line locks (the GM keeps the key).
- **History**: each link has its own field to note the name of the character involved.

### ⬆️ Automated level-up
The arrow next to the level lights up when all five experience boxes are marked. It opens the playbook's improvements, which you select with a click and which apply themselves:
- **+1 to a rating** (with its maximum), **another move** from your playbook or **from another playbook**, **Luck** point recovered;
- advanced improvements unlock after five improvements;
- improvements that involve a choice open their own window: **haven** (the Expert's options, no duplicates), **basic moves marked as advanced**, **ally / team / Guide…** (name and details), **retirement**, **second hunter**, **change of type**.

Only the GM can edit the level by hand.

### 🎭 A more readable sheet
Ratings in a column under the portrait, gauges (Harm, Unstable, Luck, Experience) grouped together, and move descriptions in a tooltip on hover.

### 🗡️ An Equipment compendium
Over 250 items (weapons, armour, transport, gear, base attacks, options) with their tags (0-harm, blunt, iron, stealthy, loud…). The playbooks' gear lists link straight to them.

### 🧛 All the playbooks
- The **18 playbooks** from the core book, *Tome of Mysteries* and the *Hardcover Edition*.
- **9 extra playbooks**: The Creature, The Tough, The Exile, The Nosy Kid, The Luchador, The Mad Scientist, The Summoned, The Big Game Hunter, The Unleashed Scientist (labelled "[Extra]" in English).
- Basic moves, Luck moves, more flexible investigations and alternative weird basic moves.

### 🎨 Over 330 icons
Moves, items, improvement tags, playbooks: each has its own pictogram, colour-coded by category.

### 📖 Playing a Hunter *(French edition)*
Key points of the chapter on playing a hunter, translated and split into journal entries you can consult in play.

## Two editions, one repository

| | French edition (`fr/`) | English edition (`en/`) |
|---|---|---|
| Texts | Full French translation of the compendiums | Original texts |
| Extra playbooks | 9, from the French PDF | 9, **unofficial translation** from the French |
| Plus | *Playing a Hunter* | |
| Changelog | [`fr/CHANGELOG.md`](fr/CHANGELOG.md) | [`en/CHANGELOG.md`](en/CHANGELOG.md) |

Both editions share the same version numbers and features.

## Known limitations

- The 9 extra playbooks of the English edition are my own translation, not official text: names and wording may differ from any official version.
- Tags still use an item type that PbtA considers deprecated; its warning banner is simply hidden.
- Playbook improvements tied to a single move (an extra harm box, picking a Rote…) are noted with their details, but their effect is left to be handled by hand.

An idea, a bug, a badly behaved monster? Open an [issue](../../issues).

---

## Credits and licences

- **Monster of the Week** is a creation of Michael Sands, © Generic Games / Evil Hat Productions. This module is made with his permission, as long as it stays free. It is not an official product.
- Original module: [motw-for-pbta](https://github.com/Rangertheman/motw-for-pbta) by Krister Persson (Rangertheman), MIT licence.
- PbtA system for Foundry: Asacolips.
- Additional playbooks: *Tome of Mysteries* (The Gumshoe: Mark Tygart, The Hex: Bruno Dias, The Pararomantic: Michał Werder, The Searcher: Michael Sands), *Hardcover Edition* (The Snoop, The Spooktacular: Michael Sands).
- Extra playbooks: The Creature, The Luchador, The Mad Scientist and The Big Game Hunter by Reid San Filippo; The Summoned by Steve Hickey; The Tough, The Exile, The Nosy Kid and The Unleashed Scientist (authors not credited in the source PDF).
- Icons: [game-icons.net](https://game-icons.net) (CC BY 3.0, some CC0), recoloured. Authors are listed in `icons/CREDITS.json`.
- Used under Generic Games' [Third Party License](https://genericgames.co.nz/third_party_policy/).

<div align="center">

*Happy hunting. And keep a Luck box in reserve.*

</div>
