// Experience automation (English edition).
// 1. A move or rating roll that totals in the "failure" range (6 or less) marks one experience box.
// 2. Moves whose text says to mark experience get a "Mark experience" button on their chat card,
//    shown only when the rolled result (or the unrolled move) carries that instruction.
// 3. When the last experience box is marked, the hunter levels up and the improvements window opens.
import { levelUp } from './motw-sheet-levelup.mjs';

const MOD = 'motw-for-pbta-en';
const SOCKET = `module.${MOD}`;
const { DialogV2 } = foundry.applications.api;
const XP_RE = /mark (?:an? |one )?experience/i;
const THEY_RE = /\b(?:they|them) mark (?:an? |one )?experience/i;
const SELF_RE = /\byou mark (?:an? |one )?experience/i;
const SKIP_MOVES = /^(?:leveling up|end of session)$/i; // end of session stays manual
const esc = (s) => foundry.utils.escapeHTML(String(s));
const plain = (h) => new DOMParser().parseFromString(String(h ?? ''), 'text/html').body.textContent.replace(/ /g, ' ');

const xpAttr = (actor) => Object.entries(actor?.system?.attributes ?? {}).find(([, d]) => d?.type === 'Xp');

/** Mark n experience boxes on a hunter, through the GM when the current user does not own it. */
export async function addXp(actor, n = 1) {
  const xp = xpAttr(actor);
  if (!xp || actor.type !== 'character') return false;
  if (!actor.isOwner) {
    if (!game.users.activeGM) { ui.notifications.warn('A GM must be connected to mark experience on this hunter.'); return false; }
    game.socket.emit(SOCKET, { type: 'addXp', uuid: actor.uuid, n });
    return true;
  }
  const [key, d] = xp;
  const max = Number(d.max ?? 5);
  const value = Math.min(max, Number(d.value ?? 0) + n);
  await actor.update({ [`system.attributes.${key}.value`]: value });
  return true;
}

/** Result key ("success", "partial", "failure"…) of a PbtA roll, as the system computes it. */
function resultOf(roll) {
  if (!roll || roll.options?.descriptionOnly) return null;
  const ranges = game.pbta?.sheetConfig?.rollResults ?? {};
  for (const [k, { start, end }] of Object.entries(ranges)) {
    if ((!start || roll.total >= start) && (!end || roll.total <= end)) return k;
  }
  return null;
}

const pbtaRoll = (msg) => {
  const R = CONFIG.Dice.RollPbtA;
  const r = msg.rolls?.[0];
  return R && r instanceof R ? r : null;
};

/* ---------- 1. failure → +1 experience ---------- */
function onCreateMessage(msg, options, userId) {
  if (userId !== game.user.id) return;
  const roll = pbtaRoll(msg);
  if (!roll || roll.options?.rollType === 'flat') return;
  if (resultOf(roll) !== 'failure') return;
  const actor = ChatMessage.getSpeakerActor(msg.speaker);
  if (actor?.type !== 'character' || !xpAttr(actor)) return;
  addXp(actor, 1).then((ok) => { if (ok) ui.notifications.info(`${actor.name} marks experience (roll of 6 or less).`); });
}

/* ---------- 3. full experience → level up ---------- */
function levelUpClient(actor, authorId) {
  // The hunter's player handles the window when connected; otherwise whoever made the change, otherwise a GM.
  const owners = game.users.filter((u) => u.active && !u.isGM && actor.testUserPermission(u, 'OWNER'));
  if (owners.length) return owners.find((u) => u.id === authorId) ?? owners[0];
  const author = game.users.get(authorId);
  return author?.active ? author : game.users.activeGM;
}

function onUpdateActor(actor, changes, options, userId) {
  const xp = xpAttr(actor);
  if (!xp || actor.type !== 'character') return;
  const [key, d] = xp;
  if (foundry.utils.getProperty(changes, `system.attributes.${key}.value`) === undefined
    && foundry.utils.getProperty(changes, `system.attributes.${key}`) === undefined) return;
  if (Number(d.value ?? 0) < Number(d.max ?? 5)) return;
  if (levelUpClient(actor, userId)?.id !== game.user.id) return;
  levelUp(actor);
}

/* ---------- 2. "Mark experience" button on move cards ---------- */
function moveXpText(msg) {
  const roll = pbtaRoll(msg);
  const card = msg.content ?? '';
  if (roll) {
    // Rolled move: only the text of the result actually obtained counts.
    const band = resultOf(roll);
    if (!band || roll.options?.rollType === 'flat') return null;
    const name = roll.options?.title || fromUuidSync(msg.flags?.pbta?.itemUuid ?? '')?.name || 'Move';
    if (SKIP_MOVES.test(name)) return null;
    let txt = plain(roll.options?.moveResults?.[band]?.value);
    if (band !== 'failure') txt += ' ' + plain(roll.options?.choices);
    return XP_RE.test(txt) ? { txt, name } : null;
  }
  // Unrolled move posted to chat: the move's own text.
  const m = /data-actor-id="([^"]*)"[^>]*data-item-id="([^"]*)"/.exec(card);
  if (!m) return null;
  const actor = game.actors.get(m[1]) ?? ChatMessage.getSpeakerActor(msg.speaker);
  const item = actor?.items.get(m[2]);
  if (!item || item.type !== 'move' || SKIP_MOVES.test(item.name)) return null;
  const txt = plain(item.system?.description) + ' ' + plain(item.system?.choices);
  return XP_RE.test(txt) ? { txt, name: item.name } : null;
}

function hunters() {
  return game.actors.filter((a) => a.type === 'character' && xpAttr(a) && a.hasPlayerOwner)
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

async function pickHunter(speaker, info) {
  const other = THEY_RE.test(info.txt), self = SELF_RE.test(info.txt) || !other;
  let list = hunters();
  if (!self) list = list.filter((a) => a.id !== speaker?.id);
  if (other && !list.length) { ui.notifications.warn('No other hunter to give experience to.'); return null; }
  if (!other && speaker) return speaker;
  if (speaker && self) list = [speaker, ...list.filter((a) => a.id !== speaker.id)];
  return DialogV2.wait({
    window: { title: `${info.name}: mark experience` },
    content: `<p>Which hunter marks experience?</p><p class="hint"><em>${esc(info.txt.trim()).slice(0, 400)}</em></p>`,
    buttons: [...list.map((a) => ({ action: a.id, label: a.id === speaker?.id ? `${a.name} (you)` : a.name, callback: () => a })),
      { action: 'x', label: 'Cancel', callback: () => null }],
    rejectClose: false
  });
}

function onRenderMessage(msg, html) {
  const root = html instanceof HTMLElement ? html : html?.[0];
  if (!root || root.querySelector('.motw-xp-row')) return;
  const info = moveXpText(msg);
  if (!info) return;
  const given = msg.getFlag(MOD, 'xpGiven') ?? [];
  const canClick = msg.isAuthor || game.user.isGM;
  const row = document.createElement('div');
  row.className = 'motw-xp-row';
  row.innerHTML = given.length
    ? `<span class="motw-xp-done"><i class="fas fa-star"></i> Experience marked: ${esc(given.join(', '))}</span>`
    : '';
  if (canClick) row.insertAdjacentHTML('beforeend', `<button type="button" class="motw-xp-btn"><i class="fas fa-star"></i> Mark experience</button>`);
  if (!row.innerHTML) return;
  (root.querySelector('.pbta-chat-card .cell--chat') ?? root.querySelector('.message-content') ?? root).append(row);
  row.querySelector('.motw-xp-btn')?.addEventListener('click', async (ev) => {
    ev.preventDefault();
    const btn = ev.currentTarget; btn.disabled = true;
    const speaker = ChatMessage.getSpeakerActor(msg.speaker);
    const target = await pickHunter(speaker?.type === 'character' ? speaker : null, info);
    if (!target) { btn.disabled = false; return; }
    if (!(await addXp(target, 1))) { btn.disabled = false; return; }
    const names = [...(msg.getFlag(MOD, 'xpGiven') ?? []), target.name];
    if (msg.isOwner) await msg.setFlag(MOD, 'xpGiven', names);
    ui.notifications.info(`${target.name} marks experience.`);
    btn.disabled = false;
  });
}

/* ---------- socket: the GM applies experience for players ---------- */
async function onSocket(data) {
  if (data?.type !== 'addXp' || game.user !== game.users.activeGM) return;
  const actor = await fromUuid(data.uuid);
  if (actor) await addXp(actor, data.n ?? 1);
}

export function registerXp() {
  Hooks.on('createChatMessage', onCreateMessage);
  Hooks.on('updateActor', onUpdateActor);
  Hooks.on('renderChatMessageHTML', onRenderMessage);
  Hooks.once('ready', () => game.socket.on(SOCKET, onSocket));
}
