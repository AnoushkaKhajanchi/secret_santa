/* Le Petit Santa — guided, dialogue-first Secret Santa story. */
const DETAILS = window.PERSONALIZATION || {};
const state = { name: "", chapter: 1 };
const PIERRE = DETAILS.waiterName || "Pierre";
const CHEF = DETAILS.chefName || "Chef Pepin";
const overlay = document.getElementById("screen-shade");
const titleEl = document.getElementById("dialog-title");
const kickerEl = document.getElementById("dialog-kicker");
const bodyEl = document.getElementById("dialog-body");
const actionsEl = document.getElementById("dialog-actions");
const hintEl = document.getElementById("dialog-hint");
const progressEl = document.getElementById("dialog-progress");
const listenButton = document.getElementById("listen");
const billScreen = document.getElementById("bill-screen");
const speech = window.speechSynthesis;
const CHAPTERS = ["Reservation", "Welcome", "Set menu", "The meal", "The surprise", "The bill"];
const SHOTS = {
  wide: { x: 400, y: 225, zoom: 1 },
  door: { x: 400, y: 278, zoom: 1.38 },
  welcome: { x: 403, y: 281, zoom: 1.32 },
  table: { x: 431, y: 266, zoom: 1.66 },
  kitchen: { x: 557, y: 226, zoom: 1.6 },
  plate: { x: 403, y: 309, zoom: 2.25 },
  dessert: { x: 447, y: 274, zoom: 1.83 }
};
let supperScene;

function frenchVoices() {
  return (speech?.getVoices() || []).filter(voice => /^fr(?:[-_]|$)/i.test(voice.lang));
}

function refreshListenButton() {
  listenButton.hidden = !listenButton.dataset.line || !frenchVoices().length;
}

speech?.addEventListener("voiceschanged", refreshListenButton);
listenButton.addEventListener("click", () => {
  const voices = frenchVoices();
  if (!voices.length) return;
  const voice = voices[listenButton.dataset.role === "chef" && voices.length > 1 ? 1 : 0];
  const line = new SpeechSynthesisUtterance(listenButton.dataset.line);
  line.voice = voice;
  line.lang = voice.lang;
  line.rate = .93;
  line.pitch = listenButton.dataset.role === "chef" ? 1.13 : .96;
  speech.cancel();
  speech.speak(line);
});

function chapterLabel(chapter = state.chapter) {
  const safe = Math.max(1, Math.min(6, chapter));
  return `CHAPTER ${safe} · ${CHAPTERS[safe - 1].toUpperCase()}`;
}
function updateChapterCard(title, copy, icon = "✦") {
  document.getElementById("chapter-title").textContent = title;
  document.getElementById("chapter-copy").textContent = copy;
  document.getElementById("chapter-icon").textContent = icon;
}
function closeDialogue() {
  speech?.cancel();
  overlay.hidden = true;
  actionsEl.replaceChildren();
}
function formatText(value) {
  const filled = String(value).replace(/\{\{(favoriteFood|insideJoke)(\d+)\}\}/g, (_, kind, number) => {
    const list = kind === "favoriteFood" ? (DETAILS.favoriteFoods || []) : (DETAILS.insideJokes || []);
    const fallback = kind === "favoriteFood" ? "something cozy" : "a familiar family joke";
    return String(list[Number(number) - 1] || fallback);
  });
  return escapeHTML(filled);
}
function actionButton(label, action, kind = "primary", hotkey = null) {
  const el = document.createElement("button");
  el.className = `dialog-button ${kind === "choice" ? "choice-button" : kind === "secondary" ? "secondary" : ""}`;
  el.textContent = label;
  el.addEventListener("click", action);
  actionsEl.appendChild(el);
  if (hotkey) el.dataset.hotkey = String(hotkey);
  return el;
}
function showDialogue({
  chapter = state.chapter, speaker = "LE PETIT SANTA", title, html = "", actions = [],
  choices = false, shot, expression = "smile", gesture
}) {
  speech?.cancel();
  state.chapter = chapter;
  kickerEl.textContent = `${chapterLabel(chapter)} · ${speaker.toUpperCase()}`;
  const portrait = document.getElementById("speaker-portrait");
  const role = speaker === PIERRE ? "waiter" : speaker === CHEF ? "chef" : null;
  portrait.hidden = !role;
  if (role) {
    drawPortrait(portrait, role, undefined, expression);
    supperScene.react(role, expression, gesture);
  }
  if (shot) supperScene.frameShot(shot);
  progressEl.textContent = `${Math.min(chapter, 6)} / 6`;
  titleEl.textContent = title;
  bodyEl.innerHTML = html;
  bodyEl.scrollTop = 0;
  const quotedLines = bodyEl.textContent.match(/“[^”]+”/g) || [];
  listenButton.dataset.line = role ? quotedLines.map(line => line.slice(1, -1)).join(" ") : "";
  listenButton.dataset.role = role || "";
  refreshListenButton();
  actionsEl.replaceChildren();
  actions.forEach((entry, index) => actionButton(entry.label, entry.action, choices ? "choice" : (entry.secondary ? "secondary" : "primary"), choices ? index + 1 : null));
  hintEl.textContent = choices ? `KEYS 1–${actions.length}` : "";
  hintEl.hidden = !choices;
  overlay.hidden = false;
  if (choices) {
    const first = actionsEl.querySelector("button");
    first?.focus({ preventScroll: true });
  }
}
function startReservation() {
  const input = document.getElementById("recipient-name");
  state.name = input.value.trim() || "Guest";
  state.chapter = 1;
  document.getElementById("location-name").textContent = `${DETAILS.restaurantName || "LE PETIT SANTA"}`.toUpperCase();
  document.getElementById("chapter-kicker").textContent = "TONIGHT’S CHAPTER";
  updateChapterCard("Your reservation", "A snowy night at Le Petit Santa.", "❄");
  const arrivalButton = actionsEl.querySelector("button");
  if (arrivalButton) arrivalButton.disabled = true;
  closeDialogue();
  supperScene.beginArrival(state.name, () => welcomeScene());
}
function welcomeScene() {
  state.chapter = 2;
  updateChapterCard("Meet the waiter", `${PIERRE} has been expecting you.`, "♧");
  showDialogue({
    chapter: 2, speaker: PIERRE, shot: "welcome", title: `Your reservation is confirmed, ${state.name}.`,
    html: `<p>“Bonsoir, bienvenue! Welcome to <strong>${escapeHTML(DETAILS.restaurantName || "Le Petit Santa")}</strong>! Ah, we have saved you our best table. Shall we?”</p>`,
    choices: true,
    actions: [
      { label: "“I’ve heard this place is magical.”", action: () => waiterResponse("magical") },
      { label: "“I hope you saved me the coziest seat.”", action: () => waiterResponse("cozy") }
    ]
  });
}
function waiterResponse(style) {
  const name = PIERRE;
  const reply = style === "magical"
    ? "“Ah, la magie! We do our best, though the chef insists it is mostly butter.”"
    : "“Mais oui! The seat by the fire. The chair is warm to a very professional degree.”";
  showDialogue({
    chapter: 2, speaker: name, expression: "wry", gesture: "bow", title: "A theatrical little bow.",
    html: `<p>${reply}</p><p>“Par ici, this way. The chef has prepared a whole menu just for you.”</p>`,
    actions: [{ label: "LET’S GO", action: () => supperScene.escortToTable(menuScene) }]
  });
}
function menuScene() {
  state.chapter = 3;
  updateChapterCard("Tonight’s set menu", "A special dinner, already chosen for you.", "✧");
  const menu = DETAILS.menu || [];
  const items = menu.slice(0, 3).map((course, i) => `<p class="menu-line"><span class="menu-number">0${i + 1}</span><span><strong>${formatText(course.name)}</strong><br><small>${formatText(course.description)}</small></span></p>`).join("");
  showDialogue({
    chapter: 3, speaker: PIERRE, shot: "table", title: "No decisions required tonight.",
    html: `<p>“Voilà, your set menu for the evening. Sit back and make yourself comfortable.”</p><div class="menu-card">${items}</div><p>“The chef has also prepared a few little surprises between courses.”</p>`,
    choices: true,
    actions: [
      { label: "“I trust the chef completely.”", action: () => menuResponse("trust") },
      { label: "“A surprise menu? I’m intrigued.”", action: () => menuResponse("intrigued") }
    ]
  });
}
function conversation(chapter, lines, done, finalLabel) {
  function showTurn(index) {
    const { speaker, title, line, shot, expression, gesture } = lines[index];
    const last = index === lines.length - 1;
    showDialogue({
      chapter, speaker, title, shot, expression, gesture, html: `<p>“${escapeHTML(line)}”</p>`,
      actions: [{ label: last ? finalLabel : "CONTINUE", action: last ? done : () => showTurn(index + 1) }]
    });
  }
  showTurn(0);
}

function menuResponse(style) {
  const trustsChef = style === "trust";
  supperScene.showChefInKitchen();
  conversation(3, [
    { speaker: CHEF, shot: "kitchen", expression: trustsChef ? "grin" : "wry", gesture: "perk",
      title: "A voice from the kitchen", line: trustsChef
      ? `Merci! ${PIERRE}, did you hear? Complete trust. I have it in writing! Well, in my head.`
      : `Ah, le suspense! ${PIERRE}, tell them nothing. Especially about the butter.` },
    { speaker: PIERRE, shot: "table", expression: "wry", title: `${PIERRE} lowers his voice`, line: trustsChef
      ? "Oui, Chef, I heard. Shall I bring the first course before you ask our guest to sign something?"
      : "Bien sûr, Chef. I will protect the butter with my life." }
  ], () => serveGiftCourse(0), "I’M READY FOR DINNER");
}
function serveGiftCourse(index) {
  const menu = DETAILS.menu || [];
  const prompts = DETAILS.giftPrompts || [];
  const waiter = PIERRE;
  const item = menu[index] || { name: `Course ${index + 1}`, description: "A little something chosen just for you." };
  state.chapter = 4;
  updateChapterCard(`Course ${index + 1} of 3`, `Enjoy ${item.name}, then open small gift ${index + 1}.`, "✧");
  supperScene.serveCourse(index, () => {
    const prompt = prompts[index] || `Open small gift ${index + 1} beside you.`;
    showDialogue({
      chapter: 4, speaker: waiter, title: item.name,
      html: `<p>“Bon appétit!” ${formatText(item.description)}</p><div class="gift-cue"><span class="gift-number">GIFT ${index + 1}</span><strong>${formatText(prompt)}</strong><small>The story will wait while you open it.</small></div>`,
      actions: [{ label: `I OPENED GIFT ${index + 1} · CONTINUE`, action: () => {
        if (index < 2) serveGiftCourse(index + 1);
        else dessertScene();
      } }]
    });
  });
}
function dessertScene() {
  state.chapter = 5;
  updateChapterCard("A mysterious guest", "A complimentary dessert has arrived.", "❄");
  supperScene.serveDessert(() => {
    conversation(5, [
      { speaker: PIERRE, shot: "dessert", title: DETAILS.dessertName || "A complimentary dessert", line: "Et voilà, dessert! A mysterious guest sent it to your table, along with a rather handsome parcel." },
      { speaker: CHEF, expression: "grin", gesture: "perk", title: "The chef inspects the parcel", line: "Attention! The cake is edible. The parcel, I cannot recommend. I tried a corner." },
      { speaker: PIERRE, expression: "surprised", gesture: "perk", title: "A gift from your mysterious guest", line: "Mon Dieu, Chef. Our guest was meant to open it! Please, take your time." }
    ], () => showDialogue({
      chapter: 5, speaker: PIERRE, shot: "plate", title: "Your main gift is ready",
      html: `<div class="gift-cue main-gift"><span class="gift-number">MAIN GIFT</span><strong>${escapeHTML(DETAILS.dessertGiftPrompt || "Open your main gift.")}</strong><small>Take your time. We’ll be right here.</small></div>`,
      actions: [{ label: "I’VE OPENED MY MAIN GIFT", action: farewellScene }]
    }), "OPEN THE MAIN GIFT");
  });
}
function farewellScene() {
  updateChapterCard("A Christmas farewell", "A final word from the chef and waiter.", "✦");
  conversation(5, [
    {
      speaker: CHEF, shot: "dessert", expression: "grin", gesture: "perk",
      title: "A word from the chef",
      line: `Merci, ${state.name}, for sharing Christmas dinner with us. The kitchen is always a little happier when there’s someone to cook for.`
    },
    {
      speaker: PIERRE, expression: "smile", gesture: "bow",
      title: "Pierre takes a final bow",
      line: `It was a pleasure to have you at our table, ${state.name}. Joyeux Noël! I’ll leave the bill here. There’s a little note for you at the bottom.`
    }
  ], receiptScene, "READ THE BILL");
}
function receiptScene() {
  state.chapter = 6;
  updateChapterCard("The bill", "One last note from a mysterious guest.", "✦");
  closeDialogue();
  supperScene.showReceipt();
  const rows = [
    ["Guest", state.name],
    ["Three little courses", "On the house"],
    ["One very special dessert", "On the house"],
    ["A night to remember", "Priceless"]
  ];
  const billRows = document.getElementById("bill-rows");
  billRows.replaceChildren();
  for (const [label, value] of rows) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = value;
    row.append(term, detail);
    billRows.append(row);
  }
  const title = document.getElementById("bill-title");
  title.textContent = DETAILS.restaurantName || "Le Petit Santa";
  document.getElementById("bill-note").textContent =
    DETAILS.receiptMessage || "Merry Christmas. You are loved more than words can say.";
  document.getElementById("bill-sender").textContent =
    `From ${DETAILS.senderLine || "a mysterious guest"}`;
  billScreen.hidden = false;
  title.focus();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function endScene() {
  supperScene.endEvening();
  updateChapterCard("A perfect evening", "Thank you for celebrating at Le Petit Santa.", "✦");
  showDialogue({ chapter: 6, speaker: "LE PETIT SANTA", title: "The evening is yours to keep.", html: "<p>The snow is still falling outside, and the restaurant is glowing warmly behind you. Merry Christmas.</p>", actions: [{ label: "PLAY AGAIN", action: () => window.location.reload() }] });
}

document.getElementById("bill-continue").addEventListener("click", () => {
  billScreen.hidden = true;
  endScene();
  actionsEl.querySelector("button")?.focus();
});

class SupperScene extends Phaser.Scene {
  constructor() {
    super("SupperScene");
    this.backgrounds = {};
  }
  create() {
    supperScene = this;
    this.makeBackgrounds();
    this.cameraFrame = { ...SHOTS.wide };
    this.activeShot = "wide";
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.door = { openness: 0 };
    this.doorLight = this.add.graphics().setDepth(5);
    this.player = this.makePerson(112, 352, "guest");
    makeDogTextures(this);
    const dogShadow = this.add.ellipse(0, -2, 32, 7, 0x231e25, .38);
    this.dogSprite = this.add.image(0, 0, "dog-idle").setOrigin(.5, 1).setScale(1 / CAST_RESOLUTION);
    this.dog = this.add.container(0, 0, [dogShadow, this.dogSprite]);
    this.dog.setPosition(this.player.x - 46, this.player.y + 10).setDepth(this.player.y + 10);
    this.guestLabel = this.add.text(0, 0, "", {
      fontFamily: "DM Sans, sans-serif", fontSize: "14px", fontStyle: "bold",
      color: "#fff3dc", backgroundColor: "#272027",
      padding: { x: 7, y: 3 }
    }).setOrigin(.5, 1).setDepth(1000).setVisible(false);
    this.waiter = this.makePerson(545, 344, "waiter").setVisible(false);
    this.chef = this.makePerson(690, 284, "chef").setVisible(false);
    this.weather = this.add.graphics().setDepth(600);
    this.ambience = this.add.graphics().setDepth(2);
    this.dinerTextures = DINERS.map((diner, index) => {
      const texture = this.textures.createCanvas(`diner-${index}`, 24 * CAST_RESOLUTION, 24 * CAST_RESOLUTION);
      texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
      const image = this.add.image(diner.x, diner.y, texture.key).setOrigin(.5, 1)
        .setScale(2 / CAST_RESOLUTION).setDepth(3).setVisible(false);
      return { diner, texture, image };
    });
    this.makeLightPools();
    this.dish = this.add.graphics().setDepth(410);
    this.makeDessertLighting();
    this.plate = null;
    this.input.keyboard.on("keydown-ENTER", () => {
      if (!overlay.hidden && document.activeElement?.id === "recipient-name") startReservation();
    });
    this.input.keyboard.on("keydown", event => {
      const n = Number(event.key);
      if (n >= 1 && n <= 9) actionsEl.querySelector(`[data-hotkey="${n}"]`)?.click();
    });
    this.time.delayedCall(450, () => {
      const loading = document.getElementById("loading-screen");
      if (loading) { loading.style.opacity = "0"; setTimeout(() => loading.remove(), 500); }
      this.opening();
    });
  }
  frameShot(name, duration = 560) {
    if (this.activeShot === name && duration !== 0) return;
    this.activeShot = name;
    const frame = this.cameraFrame;
    const target = SHOTS[name];
    const camera = this.cameras.main;
    const applyFrame = () => {
      const halfWidth = camera.width / (2 * frame.zoom);
      const halfHeight = camera.height / (2 * frame.zoom);
      camera.setZoom(frame.zoom);
      camera.centerOn(
        Phaser.Math.Clamp(frame.x, halfWidth, camera.width - halfWidth),
        Phaser.Math.Clamp(frame.y, halfHeight, camera.height - halfHeight)
      );
    };
    this.tweens.killTweensOf(frame);
    if (this.reducedMotion || duration === 0) {
      Object.assign(frame, target);
      applyFrame();
      return;
    }
    this.tweens.add({ targets: frame, ...target, duration, ease: "Sine.inOut", onUpdate: applyFrame, onComplete: applyFrame });
  }
  react(role, expression, gesture) {
    const person = role === "chef" ? this.chef : this.waiter;
    person.cast.expression = expression;
    if (!gesture || !person.visible || this.reducedMotion) return;
    const sprite = person.cast.sprite;
    this.tweens.killTweensOf(sprite);
    sprite.setAngle(0);
    const angle = gesture === "bow" ? -16 : 7;
    this.tweens.add({ targets: sprite, angle, duration: 195, ease: "Sine.inOut", yoyo: true });
  }
  opening() {
    state.chapter = 1;
    updateChapterCard("Your reservation", "A snowy night at Le Petit Santa.", "❄");
    showDialogue({
      chapter: 1, speaker: "RESERVATIONS", title: "A table has been set aside for you.",
      html: `<p>Snow drifts through the lamplight outside <strong>${escapeHTML(DETAILS.restaurantName || "Le Petit Santa")}</strong>. The maître d’ has your reservation ready.</p><label class="name-field" for="recipient-name">NAME ON THE RESERVATION</label><input id="recipient-name" class="name-input" maxlength="20" placeholder="Type your name" autocomplete="off" />`,
      actions: [{ label: "CHECK IN · ENTER THE RESTAURANT", action: () => startReservation() }]
    });
    document.getElementById("recipient-name")?.focus();
  }
  beginArrival(name, done) {
    this.guestLabel.setText(name).setVisible(true);
    this.tweens.add({
      targets: this.player, x: 354, duration: 1450, ease: "Sine.inOut",
      onComplete: () => {
        this.frameShot("door");
        this.tweens.add({
          targets: this.door, openness: 1, duration: 650, ease: "Sine.inOut",
          onComplete: () => this.tweens.add({
            targets: this.player, x: 402, y: 346, duration: 550, ease: "Sine.inOut",
            onComplete: () => this.enterDiningRoom(done)
          })
        });
      }
    });
  }
  enterDiningRoom(done) {
    const camera = this.cameras.main;
    camera.fadeOut(440, 26, 19, 23);
    this.time.delayedCall(460, () => {
      this.backgrounds.exterior.setVisible(false);
      this.backgrounds.dining.setVisible(true);
      this.player.setPosition(278, 373);
      this.dog.setPosition(this.player.x - 46, this.player.y + 10).setDepth(this.player.y + 10);
      this.waiter.setPosition(516, 356).setVisible(true);
      this.frameShot("wide", 0);
      camera.fadeIn(540, 26, 19, 23);
      this.time.delayedCall(560, done);
    });
  }
  escortToTable(done) {
    closeDialogue();
    this.frameShot("wide");
    const { x, y } = GUEST_TABLE.chair;
    this.tweens.add({ targets: this.waiter, x: 487, y: 296, duration: 850, ease: "Sine.inOut" });
    this.tweens.add({
      targets: this.player, x, y: y - 12, duration: 950, ease: "Sine.inOut",
      onComplete: () => {
        this.guestSeated = true;
        this.player.cast.shadow.setVisible(false);
        this.tweens.add({ targets: this.player, y, duration: 220, ease: "Sine.out", onComplete: done });
      }
    });
  }
  showChefInKitchen() {
    this.chef.setPosition(676, 228).setVisible(true);
  }
  serveCourse(index, done) {
    closeDialogue();
    this.frameShot("wide");
    this.chef.setVisible(false);
    this.waiter.setVisible(true);
    this.plate = null;
    this.tweens.add({ targets: this.waiter, x: 670, y: 230, duration: 520, ease: "Sine.inOut", onComplete: () => {
      this.waiter.setVisible(false);
      this.time.delayedCall(350, () => {
        this.waiter.setPosition(670, 230).setDepth(318).setVisible(true);
        this.carryToTable(index, done);
      });
    } });
  }
  carryToTable(course, done) {
    const placeSetting = GUEST_TABLE.plate;
    const plate = { course, phase: "carried", x: 0, y: 0, lid: 0 };
    this.plate = plate;
    this.tweens.add({
      targets: this.waiter, x: placeSetting.x + 44, y: placeSetting.y - 9,
      duration: 850, ease: "Sine.inOut",
      onComplete: () => {
        plate.phase = "placing";
        plate.x = this.waiter.x - 24;
        plate.y = this.waiter.y - 21;
        this.tweens.add({
          targets: plate, x: placeSetting.x, y: placeSetting.y, duration: 320, ease: "Sine.inOut",
          onComplete: () => {
            plate.phase = "served";
            this.revealCourse(plate, done);
          }
        });
      }
    });
  }
  revealCourse(plate, done) {
    this.frameShot("plate");
    if (plate.course === 2) {
      this.time.delayedCall(300, () => this.tweens.add({
        targets: plate, lid: 1, duration: 620, ease: "Sine.inOut",
        onComplete: () => this.time.delayedCall(180, done)
      }));
    } else if (plate.course === 3) {
      this.tweens.add({
        targets: this.dessertLighting, mix: 1, duration: 740, ease: "Sine.inOut",
        onComplete: () => this.time.delayedCall(330, done)
      });
    } else {
      this.time.delayedCall(700, done);
    }
  }
  serveDessert(done) {
    closeDialogue();
    this.frameShot("wide");
    this.plate = null;
    this.waiter.setPosition(650, 230).setVisible(true);
    this.chef.setPosition(688, 230).setVisible(true);
    this.tweens.add({ targets: this.chef, x: 520, y: 291, duration: 1000, ease: "Sine.inOut" });
    this.carryToTable(3, done);
  }
  showReceipt() {
    this.frameShot("wide", 0);
    this.backgrounds.receipt.setVisible(true);
    this.backgrounds.dining.setVisible(false);
    this.player.setVisible(false);
    this.dog.setVisible(false);
    this.guestLabel.setVisible(false);
    this.waiter.setVisible(false);
    this.chef.setVisible(false);
  }
  endEvening() {
    this.door.openness = 0;
    this.backgrounds.receipt.setVisible(false);
    this.backgrounds.exterior.setVisible(true);
  }
  makePerson(x, y, role) {
    castTextures(this, role, DETAILS.avatar);
    const sprite = this.add.image(0, 0, `${role}-0`).setOrigin(.5, 1).setScale(2.3 / CAST_RESOLUTION);
    const shadow = this.add.ellipse(0, -1, 35, 8, 0x231e25, .42);
    const person = this.add.container(x, y, [shadow, sprite]).setDepth(y);
    person.cast = { role, sprite, shadow, x, y };
    return person;
  }
  makeLightPools() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    const context = canvas.getContext("2d");
    const glow = context.createRadialGradient(48, 48, 0, 48, 48, 48);
    glow.addColorStop(0, "rgba(255, 181, 89, .82)");
    glow.addColorStop(.35, "rgba(246, 150, 75, .33)");
    glow.addColorStop(1, "rgba(235, 114, 54, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, 96, 96);
    this.textures.addCanvas("candle-glow", canvas);
    const pool = (x, y, width, height, alpha) => ({
      image: this.add.image(x, y, "candle-glow")
        .setDisplaySize(width, height).setDepth(4).setAlpha(alpha),
      alpha
    });
    this.interiorLights = [
      pool(118, 202, 245, 190, .55),
      pool(22, 120, 124, 160, .28),
      pool(779, 120, 124, 160, .28),
      pool(400, 59, 340, 215, .35),
      pool(255, 236, 154, 130, .52),
      pool(571, 237, 154, 130, .47),
      pool(418, 315, 240, 150, .47),
      pool(740, 158, 100, 105, .4)
    ];
    this.outdoorLights = [
      pool(244, 201, 168, 190, .46),
      pool(561, 201, 168, 190, .46),
      pool(346, 190, 135, 130, .32),
      pool(455, 190, 135, 130, .32)
    ];
    const edgeCanvas = document.createElement("canvas");
    edgeCanvas.width = 800;
    edgeCanvas.height = 450;
    const edgeContext = edgeCanvas.getContext("2d");
    edgeContext.scale(1, .68);
    const edges = edgeContext.createRadialGradient(400, 330, 190, 400, 330, 515);
    edges.addColorStop(0, "rgba(27, 19, 34, 0)");
    edges.addColorStop(.67, "rgba(27, 19, 34, .11)");
    edges.addColorStop(1, "rgba(27, 19, 34, .38)");
    edgeContext.fillStyle = edges;
    edgeContext.fillRect(0, 0, 800, 450 / .68);
    this.textures.addCanvas("room-edges", edgeCanvas);
    this.roomEdges = this.add.image(0, 0, "room-edges").setOrigin(0).setDepth(455);
  }
  makeDessertLighting() {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 450;
    const context = canvas.getContext("2d");
    const gradient = context.createRadialGradient(420, 315, 64, 420, 315, 360);
    gradient.addColorStop(0, "rgba(23, 16, 28, 0)");
    gradient.addColorStop(.4, "rgba(23, 16, 28, .29)");
    gradient.addColorStop(1, "rgba(23, 16, 28, .72)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 800, 450);
    this.textures.addCanvas("dessert-shade", canvas);
    this.dessertLighting = {
      mix: 0,
      shade: this.add.image(0, 0, "dessert-shade").setOrigin(0).setDepth(450).setVisible(false),
      glow: this.add.image(415, 314, "candle-glow").setDisplaySize(186, 114)
        .setDepth(405).setVisible(false)
    };
  }
  updateDog(time, delta) {
    if (!this.dog.visible) return;
    const x = this.player.x - (this.guestSeated ? 59 : 46);
    const y = this.player.y + (this.guestSeated ? 25 : 10);
    const dx = x - this.dog.x;
    const dy = y - this.dog.y;
    const moving = Math.hypot(dx, dy) > 2;
    if (moving) {
      const follow = 1 - Math.exp(-delta / 115);
      this.dog.setPosition(this.dog.x + dx * follow, this.dog.y + dy * follow);
      if (Math.abs(dx) > 3) this.dogSprite.setFlipX(dx < 0);
    }
    this.dog.setDepth(this.dog.y);
    let pose = "idle";
    if (moving) pose = Math.floor(time / 110) % 2 ? "step-a" : "step-b";
    else if (this.guestSeated) {
      this.dogSprite.setFlipX(false);
      pose = time % 2100 < 490 && Math.floor(time / 135) % 2 ? "sit-wag" : "sit";
    }
    this.dogSprite.setTexture(`dog-${pose}`);
  }
  update(time, delta) {
    for (const person of [this.player, this.waiter, this.chef]) {
      const cast = person.cast;
      const dx = person.x - cast.x;
      const moving = Math.abs(dx) + Math.abs(person.y - cast.y) > .18;
      if (Math.abs(dx) > .1) cast.sprite.setFlipX(dx < 0);
      const seated = person === this.player && this.guestSeated;
      const step = seated ? "seated" : moving ? [0, 1, 0, 2][Math.floor(time / 105) % 4] : cast.expression || 0;
      cast.sprite.setTexture(`${cast.role}-${step}`);
      cast.sprite.y = step === 1 || step === 2 ? -2 : 0;
      cast.x = person.x;
      cast.y = person.y;
      person.setDepth(person.y);
    }
    const guestSprite = this.player.cast.sprite;
    this.guestLabel.setPosition(this.player.x, this.player.y - guestSprite.displayHeight + guestSprite.y - 4);
    this.updateDog(time, delta);

    const outside = this.backgrounds.exterior.visible;
    this.doorLight.clear();
    const snow = this.weather.clear();
    if (outside) {
      if (this.door.openness > 0) drawOpeningDoor(this.doorLight, this.door.openness);
      for (let i = 0; i < 64; i++) {
        const x = (i * 157 + time * (.018 + i % 4 * .006)) % 800;
        const y = (i * 61 + time * (.028 + i % 5 * .007)) % 450;
        snow.fillStyle(0xfff3e1, .24 + i % 5 * .13);
        snow.fillRect(Math.floor(x), Math.floor(y), i % 4 === 0 ? 3 : 2, 2);
      }
    }
    const light = this.ambience.clear();
    const dish = this.dish.clear();
    const indoors = this.backgrounds.dining.visible;
    const { mix, shade, glow } = this.dessertLighting;
    const dessertLit = indoors && mix > 0;
    this.roomEdges.setAlpha(indoors ? 1 - .7 * mix : .78);
    shade.setVisible(dessertLit).setAlpha(mix);
    glow.setVisible(dessertLit).setAlpha(mix * (.44 + .04 * Math.sin(time / 160)));
    for (const { image } of this.dinerTextures) image.setVisible(indoors);
    this.tableForeground.setVisible(indoors);
    for (const [index, pool] of this.interiorLights.entries()) {
      pool.image.setVisible(indoors);
      pool.image.setAlpha((pool.alpha + .06 * Math.sin(time / 510 + index * 1.7)) * (1 - .46 * mix));
    }
    for (const pool of this.outdoorLights) pool.image.setVisible(outside);
    if (!indoors) return;

    const crowdFrame = Math.floor(time / 83);
    if (crowdFrame !== this.crowdFrame) {
      this.crowdFrame = crowdFrame;
      for (const { diner, texture } of this.dinerTextures) drawDiner(texture, diner, time);
    }

    const art = pixelPainter(light);
    // Snow stays behind the window frames.
    for (const left of [221, 511]) {
      for (let i = 0; i < 15; i++) {
        const x = 2 + (i * 13 + Math.floor(time / (140 + i * 7))) % 78;
        const y = 77 + (i * 17 + Math.floor(time / (75 + i * 3))) % 73;
        if ((x < 35 || x > 41) && (y < 107 || y > 112)) {
          art.rect(0xeaded5, left + x, y, i % 4 === 0 ? 2 : 1, 2, .52);
        }
      }
    }

    // Fire, rising sparks, candles and garland lights each move at their own pace.
    const flicker = Math.round(Math.sin(time / 112) * 3 + Math.sin(time / 58) * 2);
    art.oval(0xa6553e, 119, 216, 49, 12);
    art.tri(0xec7540, 94, 216, 110, 187 + flicker, 133, 216);
    art.tri(0xf7a84e, 108, 216, 127, 180 - flicker, 145, 216);
    art.tri(0xffd67e, 109, 215, 122, 197 + flicker, 136, 215);
    for (let i = 0; i < 6; i++) {
      const rise = (time / (31 + i * 3) + i * 9) % 46;
      const x = 103 + i * 6 + Math.round(3 * Math.sin(rise / 6 + i));
      art.rect(0xffc173, x, 211 - rise, 2, 2, (1 - rise / 46) * .7);
    }
    for (const [i, [x, y]] of [[255, 230], [571, 231], [364, 45], [400, 45], [436, 45]].entries()) {
      const flame = Math.round(2 * Math.sin(time / 120 + i));
      art.rect(0xe0a25a, x - 2, y - 4 - flame, 4, 6 + flame, .78);
      art.rect(0xffe7b0, x - 1, y - 2, 2, 4);
    }
    for (let i = 0; i < 30; i++) {
      const x = 12 + i * 27;
      const y = 42 + Math.round(Math.sin((x % 160) / 160 * Math.PI) * 15);
      const intensity = .6 + .33 * Math.sin(time / 480 + i * 1.4);
      const color = [0xf7cb7c, 0xe48a75, 0xffe3a3][i % 3];
      art.rect(color, x - 1, y, 3, 3, intensity);
    }
    for (const [i, [x, y]] of [[731, 197], [747, 226], [724, 247], [759, 270], [716, 287], [746, 297]].entries()) {
      art.rect(0xffd28a, x, y, 3, 3, .52 + .37 * Math.sin(time / 510 + i * 1.9));
    }

    const foodArt = pixelPainter(dish);
    const { x: candleX, y: tabletopY } = GUEST_TABLE;
    foodArt.rect(0xe0a25a, candleX - 2, tabletopY - 20 - flicker, 4, 7 + flicker, .78);
    foodArt.rect(0xffe7b0, candleX - 1, tabletopY - 17, 2, 4);

    if (!this.plate) return;
    const { course, phase, lid } = this.plate;
    const x = phase === "carried" ? this.waiter.x - 24 : this.plate.x;
    const y = phase === "carried" ? this.waiter.y - 21 : this.plate.y;
    drawCourse(foodArt, course, x, y, time, phase === "served" && (course !== 2 || lid > .45));
    if (course === 2 && lid < 1) {
      const lidX = x + 38 * lid;
      const lidY = y - 39 * lid;
      const opacity = Math.min(1, (1 - lid) * 3);
      if (phase === "served" && lid > 0) {
        dish.lineStyle(5, 0x304b45, opacity);
        dish.lineBetween(this.waiter.x - 7, this.waiter.y - 23, lidX, lidY - 16);
      }
      drawCloche(foodArt, lidX, lidY, opacity);
      if (phase === "served" && lid > 0) {
        foodArt.rect(0xe7b48b, lidX - 2, lidY - 19, 5, 4, opacity);
      }
    }
    if (course === 3 && dessertLit) {
      drawDessertParcel(foodArt, GUEST_TABLE.x + 46, tabletopY + 1 - 10 * (1 - mix), mix);
    }
  }
  makeBackgrounds() {
    this.backgrounds.exterior = this.add.container(0, 0); this.drawExterior(this.backgrounds.exterior);
    this.backgrounds.dining = this.add.container(0, 0); this.drawDining(this.backgrounds.dining); this.backgrounds.dining.setVisible(false);
    this.backgrounds.receipt = this.add.container(0, 0); this.drawDining(this.backgrounds.receipt, true); this.backgrounds.receipt.setVisible(false);
    this.tableForeground = this.add.graphics().setDepth(335).setVisible(false);
    drawTableSetting(pixelPainter(this.tableForeground), GUEST_TABLE.x, GUEST_TABLE.y, true);
  }
  drawExterior(layer) {
    const g = this.add.graphics(); layer.add(g);
    g.fillGradientStyle(0x111c36, 0x111c36, 0x4e596a, 0x4e596a);
    g.fillRect(0, 0, 800, 450);
    for (const [x, y, width] of [[35, 138, 95], [140, 205, 80], [601, 210, 70], [729, 148, 92]]) {
      g.fillStyle(0x253446, 1);
      g.fillRect(x - width / 2, y, width, 340 - y);
      g.fillTriangle(x - width / 2 - 8, y, x, y - 54, x + width / 2 + 8, y);
      g.fillStyle(0xd0d0cc, .38);
      g.fillTriangle(x - width / 2 - 8, y, x, y - 54, x + width / 2 + 8, y);
      g.fillStyle(0x253446, 1);
      g.fillTriangle(x - width / 2 + 3, y, x, y - 42, x + width / 2 - 3, y);
      g.fillStyle(0xe9ae68, .48);
      g.fillRect(x - 22, y + 34, 12, 20);
      g.fillRect(x + 13, y + 34, 12, 20);
    }
    g.fillStyle(0x1b2925,1);g.fillRect(0,337,800,113);g.fillStyle(0xdce4dd,.22);g.fillRect(0,333,800,4);
    // snowbanks and glowing windows
    g.fillStyle(0xdde4d8,.9);g.fillEllipse(112,392,320,58);g.fillEllipse(691,394,300,54);
    g.fillStyle(0xe7bd70,.17);g.fillCircle(414,226,207);
    g.fillStyle(0x3a493a,1);g.fillRect(278,95,252,274);g.fillStyle(0x2d4036,1);g.fillTriangle(260,104,404,23,548,104);
    g.fillStyle(0xd7dfd9, 1);
    g.fillTriangle(255, 98, 404, 17, 553, 98);
    g.fillStyle(0x304348, 1);
    g.fillTriangle(275, 98, 404, 27, 533, 98);
    g.fillStyle(0x9b754e,1);g.fillRect(302,151,84,72);g.fillRect(414,151,84,72);g.fillStyle(0xf0c476,.85);g.fillRect(307,156,74,62);g.fillRect(419,156,74,62);
    g.fillStyle(0x684a32,1);g.fillRect(372,234,66,135);g.fillStyle(0x3c3329,1);g.fillRect(378,240,54,129);g.fillStyle(0xc99d5d,1);g.fillCircle(423,305,3);
    g.fillStyle(0xc69b5e,1);g.fillRoundedRect(330,110,148,30,3);g.fillStyle(0x1e2c24,1);g.fillRoundedRect(334,113,140,24,2);
    const sign=this.add.text(404,125,"LE PETIT SANTA",{fontFamily:"Playfair Display, Georgia, serif",fontSize:"13px",color:"#e8d0a0",letterSpacing:1.5}).setOrigin(.5);layer.add(sign);
    drawStorefrontDetails(g);
    g.fillStyle(0xd9a55e,.8);g.fillCircle(115,140,6);g.fillStyle(0xd9a55e,.12);g.fillCircle(115,140,29);
  }
  drawDining(layer, receipt = false) {
    const graphics = this.add.graphics();
    layer.add(graphics);
    drawDiningRoom(graphics);
    if (receipt) {
      drawTableSetting(pixelPainter(graphics), GUEST_TABLE.x, GUEST_TABLE.y, true);
      graphics.fillStyle(0x211f28, .34).fillRect(0, 0, 800, 450);
    }
  }

}

function initialize() {
  const config={type:Phaser.AUTO,parent:"game-stage",width:800,height:450,backgroundColor:"#314236",pixelArt:true,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},render:{antialias:false,roundPixels:true},scene:[SupperScene]};
  new Phaser.Game(config);
}
initialize();
