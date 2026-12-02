// words.js — the antonym pairs data. Every pair is a common, unambiguous opposite.
// target: the word shown. answer: the opposite the player must spell.
// hint: a one-line clue about what the ANSWER means (never gives the answer away).
export const PAIRS = [
  { target: 'HOT', answer: 'COLD', hint: 'not warm — freezing' },
  { target: 'FAST', answer: 'SLOW', hint: 'not quick — takes forever' },
  { target: 'RICH', answer: 'POOR', hint: 'not wealthy — has very little' },
  { target: 'BRAVE', answer: 'AFRAID', hint: 'not fearless — scared' },
  { target: 'BEGIN', answer: 'END', hint: 'not the start — the finish' },
  { target: 'HAPPY', answer: 'SAD', hint: 'not joyful — down in the dumps' },
  { target: 'BIG', answer: 'SMALL', hint: 'not large — tiny' },
  { target: 'TALL', answer: 'SHORT', hint: 'not high up — low down' },
  { target: 'LIGHT', answer: 'DARK', hint: 'not bright — pitch black' },
  { target: 'HEAVY', answer: 'LIGHT', hint: 'not weighty — easy to lift' },
  { target: 'STRONG', answer: 'WEAK', hint: 'not powerful — feeble' },
  { target: 'EARLY', answer: 'LATE', hint: 'not on time — behind schedule' },
  { target: 'FULL', answer: 'EMPTY', hint: 'not packed — nothing inside' },
  { target: 'OPEN', answer: 'SHUT', hint: 'not ajar — closed tight' },
  { target: 'LOUD', answer: 'QUIET', hint: 'not noisy — silent' },
  { target: 'HARD', answer: 'SOFT', hint: 'not tough — squishy' },
  { target: 'WET', answer: 'DRY', hint: 'not soaked — bone dry' },
  { target: 'NEW', answer: 'OLD', hint: 'not fresh — ancient' },
  { target: 'YOUNG', answer: 'AGED', hint: 'not youthful — elderly' },
  { target: 'TRUE', answer: 'FALSE', hint: 'not correct — a lie' },
  { target: 'RIGHT', answer: 'WRONG', hint: 'not correct — mistaken' },
  { target: 'GOOD', answer: 'BAD', hint: 'not nice — awful' },
  { target: 'KIND', answer: 'CRUEL', hint: 'not gentle — mean' },
  { target: 'LOVE', answer: 'HATE', hint: 'not adore — despise' },
  { target: 'WIN', answer: 'LOSE', hint: 'not victory — defeat' },
  { target: 'UP', answer: 'DOWN', hint: 'not above — below' },
  { target: 'IN', answer: 'OUT', hint: 'not inside — outside' },
  { target: 'NEAR', answer: 'FAR', hint: 'not close — miles away' },
  { target: 'HIGH', answer: 'LOW', hint: 'not up high — down low' },
  { target: 'DEEP', answer: 'SHALLOW', hint: 'not bottomless — knee-deep' },
  { target: 'WIDE', answer: 'NARROW', hint: 'not broad — tight squeeze' },
  { target: 'THICK', answer: 'THIN', hint: 'not chunky — wafer-thin' },
  { target: 'LONG', answer: 'SHORT', hint: 'not lengthy — brief' },
  { target: 'CHEAP', answer: 'DEAR', hint: 'not a bargain — pricey' },
  { target: 'SAFE', answer: 'RISKY', hint: 'not secure — dangerous' },
  { target: 'CLEAN', answer: 'DIRTY', hint: 'not spotless — filthy' },
  { target: 'SWEET', answer: 'SOUR', hint: 'not sugary — tart' },
  { target: 'SHARP', answer: 'BLUNT', hint: 'not keen — dull-edged' },
  { target: 'BRIGHT', answer: 'DIM', hint: 'not shining — faint' },
  { target: 'CALM', answer: 'WILD', hint: 'not peaceful — out of control' },
  { target: 'BUSY', answer: 'IDLE', hint: 'not working — doing nothing' },
  { target: 'EASY', answer: 'TOUGH', hint: 'not simple — really hard' },
  { target: 'SMART', answer: 'DUMB', hint: 'not clever — not bright' },
  { target: 'POLITE', answer: 'RUDE', hint: 'not courteous — impolite' },
  { target: 'HONEST', answer: 'LIAR', hint: 'not truthful — tells fibs' },
  { target: 'FRIEND', answer: 'FOE', hint: 'not an ally — an enemy' },
  { target: 'PEACE', answer: 'WAR', hint: 'not harmony — conflict' },
  { target: 'DAY', answer: 'NIGHT', hint: 'not daytime — after dark' },
  { target: 'SUN', answer: 'MOON', hint: 'not the daytime star — the night one' },
  { target: 'SUMMER', answer: 'WINTER', hint: 'not the hot season — the cold one' },
  { target: 'FRONT', answer: 'BACK', hint: 'not the leading side — the rear' },
  { target: 'TOP', answer: 'BOTTOM', hint: 'not the highest point — the lowest' },
  { target: 'FIRST', answer: 'LAST', hint: 'not the opening one — the final one' },
  { target: 'MORE', answer: 'LESS', hint: 'not a bigger amount — a smaller one' },
  { target: 'ALWAYS', answer: 'NEVER', hint: 'not every time — not once' },
  { target: 'EVERYONE', answer: 'NOBODY', hint: 'not all people — not one person' },
  { target: 'ARRIVE', answer: 'LEAVE', hint: 'not to show up — to go away' },
  { target: 'ENTER', answer: 'EXIT', hint: 'not to go in — to go out' },
  { target: 'PUSH', answer: 'PULL', hint: 'not to shove away — to drag toward you' },
  { target: 'GIVE', answer: 'TAKE', hint: 'not to hand over — to grab' },
  { target: 'BUY', answer: 'SELL', hint: 'not to purchase — to offload' },
  { target: 'WAKE', answer: 'SLEEP', hint: 'not to get up — to doze off' },
  { target: 'LAUGH', answer: 'CRY', hint: 'not to giggle — to weep' },
  { target: 'BUILD', answer: 'BREAK', hint: 'not to construct — to smash' },
  { target: 'TEACH', answer: 'LEARN', hint: 'not to instruct — to study' },
  { target: 'ASK', answer: 'TELL', hint: 'not to question — to inform' },
  { target: 'ACCEPT', answer: 'REFUSE', hint: 'not to say yes — to say no' },
  { target: 'REMEMBER', answer: 'FORGET', hint: 'not to recall — to lose from memory' },
  { target: 'ALIVE', answer: 'DEAD', hint: 'not living — no longer alive' },
  { target: 'AWAKE', answer: 'ASLEEP', hint: 'not up — fast asleep' },
  { target: 'MARRIED', answer: 'SINGLE', hint: 'not wed — on your own' },
  { target: 'HUNGRY', answer: 'STUFFED', hint: 'not starving — completely full' },
  { target: 'THIRSTY', answer: 'QUENCHED', hint: 'not parched — your thirst is gone' },
  { target: 'ANGRY', answer: 'PLEASED', hint: 'not furious — delighted' },
  { target: 'BORED', answer: 'THRILLED', hint: 'not yawning — on the edge of your seat' },
  { target: 'PROUD', answer: 'ASHAMED', hint: 'not chuffed — embarrassed' },
  { target: 'GENEROUS', answer: 'STINGY', hint: 'not giving — tight-fisted' },
  { target: 'PATIENT', answer: 'HASTY', hint: 'not willing to wait — in a rush' },
  { target: 'SILENT', answer: 'NOISY', hint: 'not hushed — rowdy' },
  { target: 'FAMOUS', answer: 'UNKNOWN', hint: 'not a household name — nobody knows them' },
  { target: 'LUCKY', answer: 'UNLUCKY', hint: 'not blessed — jinxed' },
  { target: 'POSSIBLE', answer: 'IMPOSSIBLE', hint: 'not doable — out of the question' },
];

// Seeded random: same seed, same shuffle — screenshots and replays stay stable.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher-Yates shuffle driven by the seeded random.
export function shuffled(letters, rand) {
  const arr = letters.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pick 10 distinct pairs for one game, in seeded order.
export function pickRounds(rand, count = 10) {
  const pool = PAIRS.slice();
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(rand() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

// Decoy letters: common letters that are NOT in the answer, seeded.
export function decoyLetters(answer, count, rand) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const inAnswer = new Set(answer.split(''));
  const pool = alphabet.split('').filter((c) => !inAnswer.has(c));
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(rand() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

// Difficulty tier for a round number (1-based): time limit and decoy count.
export function tierForRound(n) {
  if (n <= 3) return { seconds: 30, decoys: 2, label: 'EASY' };
  if (n <= 7) return { seconds: 25, decoys: 4, label: 'MEDIUM' };
  return { seconds: 20, decoys: 6, label: 'HARD' };
}
