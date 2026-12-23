/* Draw the cast at three times the scene's original sprite resolution. */
const CAST_RESOLUTION = 3;

function drawPortrait(canvas, role, avatar = {}, expression = "neutral") {
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.save();
  context.scale(canvas.width / 24, canvas.width / 24);
  drawCharacter(context, role, avatar, expression, null);
  context.restore();
}

function drawCharacter(context, role, avatar, expression, pose) {
  const chef = role === "chef";
  const guest = role === "guest";
  const outline = "#302831";
  const coat = guest ? avatar.coatColor || "#d8a56d" : chef ? "#e7d6ba" : "#395b4c";
  const skin = guest ? avatar.skinColor || "#e4b58f" : chef ? "#e9a880" : "#f0bd95";
  const hair = guest ? avatar.hairColor || "#493b35" : chef ? "#744735" : "#53322f";

  function oval(color, x, y, width, height) {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x, y, width / 2, height / 2, 0, 0, Math.PI * 2);
    context.fill();
  }
  function stroke(color, width, path) {
    context.strokeStyle = color;
    context.lineWidth = width;
    context.lineCap = context.lineJoin = "round";
    context.beginPath();
    path(context);
    context.stroke();
  }
  function fill(color, path) {
    context.fillStyle = color;
    context.beginPath();
    path(context);
    context.fill();
  }

  const leftStep = pose === 1 ? -1.3 : 0;
  const rightStep = pose === 2 ? -1.3 : 0;
  if (pose === "seated") {
    stroke(outline, 3.2, p => { p.moveTo(8, 22); p.lineTo(15.5, 25); p.lineTo(17, 28); });
    oval("#9a6657", 18, 28.2, 4.5, 2.5);
  } else if (pose !== null) {
    oval(outline, 8.7, 24.8 + leftStep, 4.4, 7);
    oval(outline, 15.1, 24.8 + rightStep, 4.4, 7);
    oval("#80594d", 8.5, 28 + leftStep, 5.2, 2.7);
    oval("#80594d", 15.3, 28 + rightStep, 5.2, 2.7);
  }
  oval(outline, 12, 21.5, chef ? 20 : 17, 11);
  oval(coat, 12, 20.7, chef ? 17.5 : 15, 10);
  if (pose !== null) {
    oval(coat, 5, 20.8 - rightStep, 4.2, 6);
    oval(coat, 19, 20.8 - leftStep, 4.2, 6);
    oval(skin, 4.7, 23.3 - rightStep, 2.7, 2.8);
    oval(skin, 19.3, 23.3 - leftStep, 2.7, 2.8);
  }
  if (chef) {
    oval("#fff0d5", 12, 21.2, 11.2, 8.7);
    oval("#b98954", 11.1, 22.7, 1.2, 1.2);
    oval("#b98954", 14.1, 22.7, 1.2, 1.2);
    stroke("#aa4e4e", 2.1, p => { p.moveTo(8.7, 18.2); p.quadraticCurveTo(12, 21.3, 16.1, 18.2); });
  } else if (guest) {
    stroke("#a44947", 2, p => { p.moveTo(6.8, 17.8); p.quadraticCurveTo(12, 21, 17.1, 18.1); });
    stroke("#bd6459", 2.7, p => { p.moveTo(15.8, 19.1); p.lineTo(16.9, 23.2); });
  } else {
    fill("#f7e8c9", p => { p.moveTo(8.7, 17.3); p.lineTo(15.3, 17.3); p.lineTo(12, 24.5); p.closePath(); });
    oval("#a93f4b", 10.5, 19.3, 4.5, 2.7);
    oval("#a93f4b", 13.7, 19.3, 4.5, 2.7);
    oval("#e58679", 12, 19.2, 1.6, 1.5);
    oval("#f4ca81", 17, 21.7, 3, 1.2);
  }

  oval(outline, 12, 10.4, chef ? 16.2 : 15.8, 16.2);
  oval(hair, 12, 9.7, chef ? 15.5 : 14.6, 14.5);
  oval(skin, 5.8, 12.2, 2.8, 3.3);
  oval(skin, 18.2, 12.2, 2.8, 3.3);
  oval(skin, 12, 11.6, chef ? 13.8 : 12.6, 13.4);
  oval("#cf7c69", 7.9, 13.5, 2.6, 1.7);
  oval("#cf7c69", 16.1, 13.5, 2.6, 1.7);
  if (chef) {
    oval("#a4857a", 12, 6.5, 14, 4.4);
    oval("#f4e0c4", 7.8, 4.5, 7.5, 5.9);
    oval("#fff1d6", 12.1, 3.2, 8, 6.1);
    oval("#ead4b8", 16.2, 4.3, 7.6, 5.7);
    stroke("#fff2db", 1.55, p => { p.moveTo(6.1, 6.4); p.quadraticCurveTo(12, 8, 17.8, 6.4); });
  } else {
    fill(hair, p => {
      p.moveTo(5.2, 10.1); p.bezierCurveTo(4.5, 3.3, 9, 1.8, 13.4, 2.8);
      p.bezierCurveTo(17.8, 3.3, 19.5, 6.6, 18.3, 10);
      p.quadraticCurveTo(17, 6.7, 14.3, 6.2);
      p.quadraticCurveTo(9.5, 9.1, 5.2, 10.1);
    });
    stroke("#b18872", .75, p => { p.moveTo(7.4, 6.1); p.quadraticCurveTo(10.5, 3.8, 14.5, 4.2); });
  }

  const eyes = chef ? [8.7, 15.3] : [9, 15];
  for (const x of eyes) {
    if (expression === "grin") {
      stroke(outline, 1, p => { p.moveTo(x - 1.2, 12); p.quadraticCurveTo(x, 9.8, x + 1.2, 12); });
    } else {
      oval(outline, x, 11.6, 1.8, 2.6);
      oval("#fff0d4", x - .25, 11, .6, .72);
      if (expression === "surprised" || (expression === "wry" && x === eyes[1])) {
        stroke(hair, .85, p => { p.moveTo(x - 1.1, 9.2); p.quadraticCurveTo(x, 8.2, x + 1.1, 9); });
      }
    }
  }
  if (!guest && !chef) {
    stroke("#76483e", .8, p => {
      p.moveTo(9.9, 14); p.quadraticCurveTo(10.3, 14.8, 12, 14.2); p.quadraticCurveTo(13.7, 14.8, 14.1, 14);
    });
  }
  if (expression === "surprised") {
    oval("#88443f", 12, 15.9, 2.1, 2.4);
  } else if (expression === "grin") {
    oval("#88443f", 12, 15.5, 4.6, 2.8);
    oval("#fae4c3", 12, 15.1, 3, .85);
  } else {
    stroke("#88443f", .85, p => {
      p.moveTo(10.5, 15.6); p.quadraticCurveTo(12.2, 17.1, 13.7, expression === "wry" ? 15.15 : 15.6);
    });
  }
}

function castTextures(scene, role, avatar) {
  const poses = role === "guest"
    ? [0, 1, 2, "seated"]
    : [0, 1, 2, "smile", "wry", "grin", "surprised"];
  for (const pose of poses) {
    const canvas = document.createElement("canvas");
    canvas.width = 24 * CAST_RESOLUTION;
    canvas.height = 30 * CAST_RESOLUTION;
    const context = canvas.getContext("2d");
    context.scale(CAST_RESOLUTION, CAST_RESOLUTION);
    drawCharacter(context, role, avatar || {}, pose, pose);
    const texture = scene.textures.addCanvas(`${role}-${pose}`, canvas);
    texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
  }
}

function makeDogTextures(scene) {
  for (const pose of ["idle", "step-a", "step-b", "sit", "sit-wag"]) {
    const canvas = document.createElement("canvas");
    canvas.width = 44 * CAST_RESOLUTION;
    canvas.height = 32 * CAST_RESOLUTION;
    const pen = canvas.getContext("2d");
    pen.scale(CAST_RESOLUTION, CAST_RESOLUTION);
    const sitting = pose.startsWith("sit");
    const stride = pose === "step-a" ? 3 : pose === "step-b" ? -3 : 0;
    const outline = "#615064";
    const fur = "#fff9ed";
    const shade = "#dbd3df";
    const headX = sitting ? 29 : 32;
    const headY = sitting ? 12 : 13;

    function oval(color, x, y, radiusX, radiusY, angle = 0) {
      pen.fillStyle = color;
      pen.beginPath();
      pen.ellipse(x, y, radiusX, radiusY, angle, 0, Math.PI * 2);
      pen.fill();
    }
    function tail(color, width) {
      pen.strokeStyle = color;
      pen.lineWidth = width;
      pen.lineCap = "round";
      pen.beginPath();
      pen.moveTo(14, 21);
      pen.quadraticCurveTo(5, sitting ? 29 : 18, 5, sitting && pose === "sit" ? 24 : 13 + stride);
      pen.stroke();
    }
    tail(outline, 6);
    tail(fur, 4);
    if (sitting) {
      oval(outline, 18, 24, 10, 7);
      oval(shade, 18, 24, 8.7, 5.8);
      oval(outline, 27, 22, 8, 9);
      oval(fur, 27, 21, 6.7, 8);
      oval(outline, 31, 28, 5, 3);
      oval(fur, 31, 27.5, 4.2, 2.3);
    } else {
      for (const x of [15, 27]) {
        oval(outline, x - stride, 25, 3, 4);
        oval(shade, x - stride, 25, 2.2, 3.2);
      }
      oval(outline, 20, 21, 12, 7);
      oval(fur, 20, 20, 10.8, 6.1);
      for (const [x, offset] of [[14, stride], [27, -stride]]) {
        oval(outline, x + offset, 26, 3.2, 4.3);
        oval(fur, x + offset, 25.8, 2.4, 3.5);
      }
    }
    oval("#a54854", headX - 1, headY + 7, 6, 3);
    oval("#eab976", headX + 2, headY + 9, 1.6, 1.6);
    oval(outline, headX, headY, 9, 8);
    oval(fur, headX, headY - .4, 8, 7);
    oval(outline, headX - 6, headY, 3.6, 6.2, -.3);
    oval(shade, headX - 6, headY - .1, 2.8, 5.3, -.3);
    oval("#f5e6df", headX + 4, headY + 3, 5.5, 3.5);
    oval("#332832", headX + 1.8, headY - .5, 1.3, 1.6);
    oval("#332832", headX + 7.5, headY + 1.7, 1.8, 1.3);
    oval("#e7a39d", headX - 1, headY + 2.7, 1.6, .9);
    scene.textures.addCanvas(`dog-${pose}`, canvas).setFilter(Phaser.Textures.FilterMode.LINEAR);
  }
}

function drawStorefrontDetails(g) {
  const art = pixelPainter(g);
  // Window mullions and reflected lantern light on the snow.
  for (const x of [307, 419]) {
    art.rect(0xeaf2da, x + 4, 160, 64, 16, .45);
    art.rect(0x865044, x + 35, 155, 4, 65);
    art.rect(0x865044, x, 187, 74, 4);
    art.rect(0xffe5b5, x - 6, 222, 86, 5);
    art.tri(0xf6daab, x + 8, 158, x + 24, 158, x + 8, 183);
    art.tri(0xf6daab, x + 65, 158, x + 51, 158, x + 65, 183);
    art.rect(0xffefbf, x + 47, 197, 2, 10, .6);
    art.rect(0xffd38c, x + 46, 194, 4, 4);
  }
  for (let i = 0; i < 34; i++) {
    art.rect(i % 2 ? 0x7590a0 : 0xe4e3d0, (87 * i) % 790, 365 + (19 * i) % 77, 7 + (i % 4) * 4, 2, .6);
  }
  for (const x of [244, 561]) {
    art.rect(0x202c37, x, 183, 5, 173);
    art.rect(0x463340, x - 12, 182, 29, 28);
    art.rect(0xffbf72, x - 8, 186, 21, 18);
    art.rect(0xffedac, x + 1, 187, 6, 17);
    art.rect(0xac8379, x - 16, 178, 36, 4);
  }
  for (let row = 0; row < 6; row++) {
    for (let x = 266 + (row % 2) * 15; x < 530; x += 30) {
      art.rect(0xb6c2c2, x, 65 + row * 8, 18, 1, .2);
    }
  }
  wreath(art, 405, 260, 16);
  art.rect(0x7a5643, 300, 235, 88, 7);
  art.rect(0xb9c7bc, 300, 234, 88, 2);
  art.rect(0x7a5643, 416, 235, 84, 7);
  art.rect(0xb9c7bc, 416, 234, 84, 2);
  for (const x of [322, 478]) {
    for (let i = 0; i < 3; i++) {
      art.rect(0x56725b, x + 6 * i, 229 - (i % 2) * 5, 8, 6);
      art.rect(0xca6857, x + 5 + 6 * i, 229, 3, 3);
    }
  }
  // Little patches of exposed cobblestones lead up to the lit doorway.
  for (let row = 0; row < 5; row++) {
    const y = 376 + row * 12;
    const stoneWidth = 12 + row * 2;
    for (let col = -2; col <= 2; col++) {
      const x = 402 + col * (stoneWidth + 3) + (row % 2 ? 7 : 0);
      art.oval(0x181f2a, x + 1, y + 2, stoneWidth, 7, .65);
      art.oval((col + row) % 2 ? 0x657278 : 0x899092, x, y, stoneWidth, 5, .67);
      art.rect(0xc3ceca, x - 3, y - 2, 6, 1, .52);
    }
  }
}

function pixelPainter(g) {
  return {
    rect(color, x, y, w, h, alpha = 1) { g.fillStyle(color, alpha).fillRect(x, y, w, h); },
    rounded(color, x, y, w, h, radius) { g.fillStyle(color, 1).fillRoundedRect(x, y, w, h, radius); },
    oval(color, x, y, w, h, alpha = 1) { g.fillStyle(color, alpha).fillEllipse(x, y, w, h); },
    tri(color, x1, y1, x2, y2, x3, y3) { g.fillStyle(color, 1).fillTriangle(x1, y1, x2, y2, x3, y3); }
  };
}

function wreath(art, x, y, radius) {
  art.oval(0x23282a, x + 1, y + 2, radius * 2 + 4, radius * 2 + 4);
  art.oval(0x605044, x, y, radius * 2 - 5, radius * 2 - 5);
  for (let i = 0; i < 24; i++) {
    const angle = Math.PI * 2 * i / 24;
    const leafX = Math.round(x + Math.cos(angle) * radius);
    const leafY = Math.round(y + Math.sin(angle) * radius);
    art.rect([0x294238, 0x456247, 0x637b4e][i % 3], leafX - 4, leafY - 4, 8, 8);
    if (i % 4 === 0) art.rect(0xcc6453, leafX, leafY - 1, 3, 3);
  }
  art.tri(0xc4594a, x, y + radius, x - 13, y + radius - 5, x - 11, y + radius + 6);
  art.tri(0xc4594a, x, y + radius, x + 13, y + radius - 5, x + 11, y + radius + 6);
  art.rect(0xee9470, x - 3, y + radius - 3, 6, 7);
}

const CAFE_WINDOWS = [
  { x: 208, y: 74, width: 103, height: 95 },
  { x: 326, y: 66, width: 183, height: 135 },
  { x: 529, y: 74, width: 103, height: 95 }
];

function drawCafeWindow(art, { x, y, width, height }) {
  art.rect(0x87745f, x - 5, y - 5, width + 10, height + 12);
  art.rect(0xb6dbe7, x, y, width, height);
  art.oval(0xecf3ef, x + width * .26, y + 19, width * .33, 8, .85);
  art.oval(0xf5f7ef, x + width * .75, y + 28, width * .35, 10, .75);
  art.rect(0xe7edf0, x, y + height * .60, width, height * .40);
  for (const [position, scale] of [[.13, .55], [.35, .77], [.67, .65], [.88, .46]]) {
    const treeX = x + width * position;
    const treeY = y + height * .72;
    const span = width * scale * .14;
    const top = treeY - height * scale * .52;
    art.tri(0x86a8a6, treeX, top, treeX - span, treeY, treeX + span, treeY);
    art.tri(0xd9ebea, treeX, top, treeX - span * .72, treeY - 6, treeX + span * .72, treeY - 6);
    art.tri(0x8caaa6, treeX, top + 10, treeX - span, treeY, treeX + span, treeY);
  }
  art.rect(0xf6f4e9, x, y + height * .78, width, height * .22);
  art.rect(0xd8e1e0, x + 6, y + height * .87, width * .38, 2, .8);
  art.rect(0xfffbeb, x + width / 2 - 2, y, 4, height);
  art.rect(0xfffbeb, x, y + height * .52, width, 4);
  art.rect(0xe3ba8c, x - 7, y + height, width + 14, 8);
  art.rect(0xf9dbad, x - 7, y + height, width + 14, 2);
}

function drawPastryCounter(art) {
  const x = 40;
  const y = 169;
  art.rect(0x695846, x, y + 21, 144, 64);
  art.rect(0x8c9c7f, x + 4, y + 24, 136, 55);
  for (let panel = 0; panel < 3; panel++) {
    const panelX = x + 11 + panel * 43;
    art.rect(0x70866d, panelX, y + 31, 37, 41);
    art.rect(0xa6b696, panelX + 2, y + 33, 33, 35);
  }
  art.rect(0xf2d5a9, x - 4, y + 14, 152, 10);
  art.rect(0x789890, x + 14, y - 36, 116, 52);
  art.rect(0xc4d7ce, x + 17, y - 33, 110, 44);
  for (const shelfY of [y - 13, y + 10]) {
    art.rect(0xc3a687, x + 20, shelfY, 105, 3);
    for (let i = 0; i < 4; i++) {
      const pastryX = x + 32 + i * 25;
      art.oval(0x9b654b, pastryX, shelfY - 2, 19, 7);
      art.oval(0xe0a45e, pastryX, shelfY - 5, 16, 7);
      art.rect(0xf6dc9f, pastryX - 5, shelfY - 7, 9, 2);
    }
  }
  art.rect(0xeaf0d9, x + 22, y - 29, 2, 36, .8);
  art.rect(0xeaf0d9, x + 71, y - 29, 2, 36, .8);
  art.rect(0x6e7964, x + 26, y - 100, 92, 42);
  art.rect(0x354939, x + 30, y - 96, 84, 34);
}

function drawHolidayTree(art) {
  art.oval(0x271f26, 738, 348, 97, 26, .57);
  art.rect(0x5a382d, 733, 306, 12, 43);
  for (const [y, width] of [[165, 41], [202, 62], [237, 82]]) {
    art.tri(0x253d33, 740, y, 740 - width / 2, y + 82, 740 + width / 2, y + 82);
    art.tri(0x395743, 736, y + 7, 740 - width / 2 + 4, y + 74, 746, y + 65);
    art.tri(0x53694a, 734, y + 24, 740 - width / 2 + 8, y + 65, 744, y + 61);
    for (let i = 0; i < 20; i++) {
      const branchY = 46 + (i * 13) % 32;
      const spread = Math.floor((width / 2 - 5) * branchY / 82);
      const branchX = 740 - spread + (i * 17) % (spread * 2 + 1);
      art.rect(i % 3 ? 0x6a7953 : 0x25382f, branchX, y + branchY, 4, 1, .75);
    }
  }
  for (const [x, y, color] of [[733, 204, 0xe1a657], [745, 224, 0xb9494a], [720, 240, 0xda6756], [755, 255, 0xe3bb6c], [735, 270, 0xcc664e], [713, 285, 0xdab679], [763, 292, 0xa95058], [746, 304, 0xe0aa56]]) {
    art.oval(color, x, y, 9, 10);
    art.rect(0xffd594, x - 2, y - 3, 2, 2);
  }
  for (const [x, y, w, color] of [[705, 328, 21, 0xab4d48], [727, 337, 28, 0x427268], [759, 325, 25, 0x8e4960]]) {
    art.rect(0x352431, x - 2, y + 2, w + 4, 23);
    art.rect(color, x, y, w, 20);
    art.rect(0xe6bc7a, x + Math.floor(w / 2), y - 4, 3, 24);
    art.rect(0xf0c78b, x, y + 5, w, 3);
  }
  art.rect(0xffd07e, 737, 151, 5, 21);
  art.rect(0xffd07e, 730, 157, 19, 5);
  art.rect(0xffedb2, 736, 156, 7, 7);
}

const GUEST_TABLE = {
  x: 418,
  y: 301,
  chair: { x: 369, y: 283 },
  plate: { x: 369, y: 300 }
};

const CAFE_CHAIRS = {
  stripe: { wood: 0x604638, cloth: 0xc4a583, shadow: 0xa18162, accent: 0xe4cbaa, height: 47 },
  velvet: { wood: 0x633b36, cloth: 0xad6051, shadow: 0x86453e, accent: 0xd78867, height: 36 },
  sage: { wood: 0x5d6050, cloth: 0x9ca789, shadow: 0x75816b, accent: 0xc7c6a2, height: 41 },
  honey: { wood: 0x74513c, cloth: 0xd1a263, shadow: 0xab7b4c, accent: 0xebc788, height: 32 }
};

function drawArmchair(art, x, y, type) {
  const { wood, cloth, shadow, accent, height } = CAFE_CHAIRS[type];
  const backY = y - height;
  art.oval(0x5b4036, x, y + 10, 51, 13, .28);
  for (const foot of [-19, 15]) art.rect(wood, x + foot, y, 4, 12);
  if (type === "velvet") {
    art.oval(wood, x, backY + 13, 46, 36);
    art.oval(cloth, x, backY + 13, 41, 31);
    art.oval(accent, x - 7, backY + 4, 17, 4, .66);
  } else {
    art.rounded(wood, x - 22, backY, 44, height, type === "honey" ? 5 : 10);
    art.rounded(cloth, x - 19, backY + 3, 38, height - 7, type === "honey" ? 3 : 8);
  }
  if (type === "stripe") {
    for (let stripe = -16; stripe < 18; stripe += 5) {
      art.rect(stripe % 2 ? wood : accent, x + stripe, backY + 9, 1, height - 19, .7);
    }
  } else if (type === "sage") {
    for (const dx of [-10, 0, 10]) {
      for (const dy of [11, 22]) art.oval(shadow, x + dx, backY + dy, 3, 3);
    }
  } else if (type === "honey") {
    for (const dx of [-13, -7, -1, 5, 11]) {
      art.rect(shadow, x + dx, backY + 5, 3, height - 14);
    }
  }
  art.rounded(wood, x - 24, y - 14, 48, 17, 5);
  art.rounded(shadow, x - 17, y - 12, 34, 13, 4);
  art.rounded(cloth, x - 16, y - 13, 32, 9, 4);
  art.rect(accent, x - 10, y - 11, 20, 1, .52);
  for (const dx of [-22, 16]) {
    art.rounded(shadow, x + dx, y - 22, 7, 20, 3);
    art.oval(cloth, x + dx + 3.5, y - 20, 9, 6);
  }
}

function drawTableSetting(art, x, y, style = "round") {
  const main = style === "wood";
  const width = main ? 194 : 116;
  const height = main ? 64 : 38;
  art.oval(0x5a4035, x, y + 21, width + 8, height + 8, .34);
  if (style === "round") {
    art.rect(0x4f6458, x - 4, y + 8, 8, 26);
    art.oval(0x4f6458, x, y + 32, 33, 7);
    art.oval(0x677363, x, y + 5, width, height);
    art.oval(0xd3d4b1, x, y, width, height);
    art.oval(0xf1e9d0, x, y - 2, width - 6, height - 6);
    for (const [dx, dy] of [[-45, -2], [-15, -12], [19, 10], [43, -6]]) {
      art.rect(0xa4ae9b, x + dx, y + dy, 10, 1, .48);
      art.rect(0xa4ae9b, x + dx + 5, y + dy - 2, 5, 1, .33);
    }
  } else if (style === "tiled") {
    for (const dx of [-46, 42]) art.rect(0x547366, x + dx, y + 8, 5, 25);
    art.rounded(0x688777, x - 58, y - 15, 116, 39, 6);
    art.rounded(0xe2cbae, x - 58, y - 18, 116, 36, 6);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 9; col++) {
        const color = (row + col) % 2 ? 0xdfbc9c : 0xf1dcc0;
        art.rect(color, x - 53 + col * 12, y - 14 + row * 10, 11, 9);
      }
    }
  } else {
    for (const dx of [-67, 61]) art.rect(0x624231, x + dx, y + 14, 7, 29);
    art.rounded(0x765042, x - 97, y - 21, 194, 52, 15);
    art.rounded(0xc69870, x - 97, y - 25, 194, 51, 15);
    art.rounded(0xdcaf83, x - 93, y - 24, 186, 47, 13);
    for (const [dx, dy, length] of [[-77, -16, 58], [-86, -5, 42], [32, -12, 46], [-61, 12, 35], [19, 16, 60]]) {
      art.rect(0xa97858, x + dx, y + dy, length, 1, .55);
    }
    // A pair of small books at the far end of the window table.
    art.rect(0x788561, x + 64, y - 10, 21, 10);
    art.rect(0xf3d6ad, x + 66, y - 3, 17, 2);
    art.rect(0xa5584c, x + 69, y - 14, 15, 9);
    art.rect(0xe4bd83, x + 72, y - 12, 8, 1);
  }
  const offsets = main ? [GUEST_TABLE.plate.x - x] : [-27, 27];
  for (const dx of offsets) {
    art.oval(0x9b7061, x + dx, y + 1, 25, 12, .75);
    art.oval(0xffe8c7, x + dx, y - 1, 22, 10);
    art.rect(0x9a6c52, x + dx + 13, y - 4, 2, 8);
    art.rect(0xffe3b7, x + dx + 13, y - 4, 1, 5);
    art.rect(0x8a4b4e, x + dx - 9, y - 13, 5, 5);
    art.rect(0xc3847e, x + dx - 7, y - 8, 1, 4);
    art.rect(0xf1cfb7, x + dx - 9, y - 13, 2, 1);
    if (!main) {
      art.oval(0xab6350, x + dx, y - 1, 13, 6);
      art.rect(0x7a8860, x + dx - 1, y - 3, 4, 2);
      art.rect(0xf1ba79, x + dx - 4, y - 3, 3, 3);
    }
  }
  // A little vase of winter greenery instead of a dinner candle.
  art.oval(0x946d55, x, y + 2, 16, 6, .68);
  art.oval(0x9eb5a2, x, y - 5, 11, 13);
  art.rect(0xc6ccac, x - 3, y - 13, 6, 5);
  art.rect(0x637d58, x, y - 18, 2, 7);
  art.oval(0x7b956e, x - 3, y - 16, 6, 3);
  art.oval(0xa4a974, x + 3, y - 19, 6, 3);
}

function drawCafeGallery(art) {
  for (let row = 0; row < 8; row++) {
    const y = 62 + row * 11;
    for (let x = 704 + (row % 2) * 7; x < 790; x += 15) {
      const brick = [0xc1977c, 0xb9846f, 0xd1a98a][(x + row) % 3];
      art.rect(brick, x, y, Math.min(14, 797 - x), 9, .8);
    }
  }
  const paintings = [
    { x: 19, y: 64, w: 38, h: 45, frame: 0x8b5940, subject: "mountains" },
    { x: 713, y: 64, w: 35, h: 37, frame: 0x785543, subject: "flowers" },
    { x: 757, y: 61, w: 31, h: 43, frame: 0xa5754b, subject: "coffee" },
    { x: 705, y: 110, w: 34, h: 31, frame: 0x6d7460, subject: "coffee" },
    { x: 749, y: 112, w: 45, h: 31, frame: 0x8e5d49, subject: "mountains" }
  ];
  for (const { x, y, w, h, frame, subject } of paintings) {
    art.rect(0x75584a, x + 2, y + 3, w, h, .35);
    art.rect(frame, x, y, w, h);
    art.rect(0xf9e9cc, x + 3, y + 3, w - 6, h - 6);
    const centerX = x + w / 2;
    const centerY = y + h / 2;
    if (subject === "flowers") {
      art.rect(0xc1ceab, x + 6, y + 6, w - 12, h - 12);
      art.oval(0x778e83, centerX, centerY + 5, 10, 10);
      for (const [dx, dy, color] of [[-6, -5, 0xc57266], [0, -8, 0xe7bd72], [6, -4, 0xad7387]]) {
        art.tri(0x718e60, centerX + dx, centerY + dy, centerX - 1, centerY + 6, centerX + 2, centerY + 6);
        art.oval(color, centerX + dx, centerY + dy, 6, 6);
        art.oval(0xf7dca1, centerX + dx, centerY + dy, 2, 2);
      }
    } else if (subject === "coffee") {
      art.rect(0xd7aa8d, x + 6, y + 6, w - 12, h - 12);
      art.oval(0xf9e6c7, centerX, centerY + 5, 18, 7);
      art.oval(0x895945, centerX + 5, centerY, 7, 5);
      art.oval(0x708a71, centerX - 2, centerY, 12, 10);
      art.oval(0x654536, centerX - 2, centerY - 3, 10, 4);
      art.rect(0xf6d4a5, centerX - 3, centerY - 9, 2, 4, .7);
    } else {
      art.rect(0xacccd0, x + 6, y + 6, w - 12, h - 12);
      art.oval(0xf2d6a3, centerX + 5, y + 11, 6, 6);
      art.tri(0x85998c, x + 6, y + h - 6, centerX - 3, centerY - 4, x + w - 6, y + h - 6);
      art.tri(0xf4e8d4, centerX - 9, centerY + 5, centerX - 3, centerY - 4, centerX + 3, centerY + 4);
    }
  }
}

function drawCafePlant(art, x, y) {
  art.oval(0x5c493e, x, y + 2, 26, 7, .25);
  art.rounded(0xa36b52, x - 9, y - 17, 18, 18, 4);
  art.oval(0xc98c65, x, y - 17, 22, 6);
  art.oval(0x755e4b, x, y - 18, 16, 3);
  art.rect(0x64784d, x - 1, y - 34, 2, 18);
  for (const [dx, dy, color] of [[-7, -28, 0x7d9867], [6, -25, 0x5e825e], [5, -34, 0x779d6b], [-3, -39, 0x5e825e]]) {
    art.oval(color, x + dx, y + dy, 11, 5);
  }
}

function drawDiningRoom(g) {
  const art = pixelPainter(g);
  art.rect(0xd8c4a6, 0, 0, 800, 450);
  art.rect(0xf2dfbf, 0, 29, 800, 167);
  for (let x = 0; x < 800; x += 16) {
    art.rect(0xc4a580, x + 1, 29, 2, 155, .22);
    for (let y = 39 + (x % 32); y < 170; y += 32) art.rect(0xd8bc99, x + 6, y, 3, 3, .23);
  }
  art.rect(0x93a587, 0, 174, 800, 43);
  art.rect(0xc5c1a0, 0, 174, 800, 4);
  for (let x = 7; x < 800; x += 44) {
    art.rect(0xaab497, x, 184, 39, 25);
    art.rect(0x8e9f83, x + 3, 187, 33, 19);
  }
  for (let y = 217; y < 450; y += 16) {
    art.rect((y % 32 === 9) ? 0xbc9673 : 0xc9a37c, 0, y, 800, 16);
    art.rect(0xa07b5e, 0, y, 800, 1, .74);
    for (let x = (y % 32) * 3; x < 800; x += 68) {
      art.rect(0xb88c6c, x, y, 1, 16);
      art.rect(0xa47154, x + 8, y + 5, 22 + (x % 7), 1, .35);
      art.rect(0xa88265, x + 26, y + 12, 16, 1, .55);
    }
  }
  // Soft daylight falls from the large window onto the guest’s table.
  g.fillStyle(0xffefc5, .34);
  g.beginPath();
  g.moveTo(326, 216);
  g.lineTo(509, 216);
  g.lineTo(621, 414);
  g.lineTo(314, 414);
  g.closePath();
  g.fillPath();
  for (const window of CAFE_WINDOWS) drawCafeWindow(art, window);
  drawPastryCounter(art);
  drawCafeGallery(art);

  // Simple café pendants and a Christmas garland along the wall.
  for (const x of [174, 610]) {
    art.rect(0x777b63, x - 1, 0, 2, 53);
    art.tri(0x698675, x - 20, 64, x, 44, x + 20, 64);
    art.oval(0xe6c18c, x, 64, 40, 6);
  }
  for (let x = 4; x < 800; x += 8) {
    const y = 38 + Math.round(Math.sin((x % 160) / 160 * Math.PI) * 15);
    art.rect(0x23372e, x, y, 13, 8);
    art.rect(x % 3 ? 0x416044 : 0x60764c, x + 1, y - 3, 8, 5);
    if (x % 32 === 4) art.rect(0xb75747, x + 1, y + 3, 4, 3);
  }

  // The four diners keep their own chairs from the café's mismatched set.
  art.rect(0x4a2d34, 643, 91, 57, 144);
  art.rect(0xbc8a5c, 644, 93, 54, 6);
  art.rect(0x251f28, 650, 100, 43, 133);
  art.rect(0xb07b51, 681, 103, 11, 127);
  art.rect(0xb0744d, 650, 228, 44, 5);
  wreath(art, 671, 77, 10);
  for (const [x, y, type] of [[229, 235, "velvet"], [279, 235, "honey"], [545, 236, "sage"], [594, 236, "stripe"]]) {
    drawArmchair(art, x, y, type);
  }
  art.rect(0x795958, 311, 259, 231, 121);
  art.rect(0xb27265, 316, 264, 221, 111);
  art.rect(0xbb7d5b, 319, 268, 214, 2);
  art.rect(0xbb7d5b, 319, 370, 214, 2);
  for (let x = 324; x < 531; x += 12) {
    art.rect(0xa46a55, x, 274, 6, 2);
    art.rect(0xa46a55, x, 365, 6, 2);
  }
  for (const y of [306, 333, 360]) {
    for (const x of [330, 351, 502, 523]) {
      art.tri(0xab6658, x - 5, y, x, y - 4, x + 5, y);
      art.tri(0xab6658, x - 5, y, x, y + 4, x + 5, y);
      art.rect(0xd09970, x - 1, y - 1, 2, 2);
    }
  }
  drawHolidayTree(art);
  drawTableSetting(art, 255, 246, "round");
  drawTableSetting(art, 571, 247, "tiled");
  drawArmchair(art, GUEST_TABLE.chair.x, GUEST_TABLE.chair.y, "stripe");

  // A reading corner and a few plants make the room feel lived in.
  art.oval(0xa88768, 124, 357, 161, 65, .73);
  art.oval(0xd8bc91, 124, 354, 148, 55);
  drawArmchair(art, 91, 344, "sage");
  art.rect(0xe1d1ac, 79, 326, 13, 8);
  art.rect(0xb5876b, 80, 328, 10, 2);
  art.oval(0x6b6958, 147, 345, 41, 14);
  art.rect(0x655442, 145, 344, 4, 19);
  art.oval(0xbe9067, 147, 341, 40, 14);
  art.rect(0xa95f53, 135, 334, 18, 7);
  art.rect(0xf1d6a9, 137, 339, 15, 1);
  drawCafePlant(art, 29, 330);
  drawCafePlant(art, 491, 215);
  drawCafePlant(art, 692, 278);
}

const DINERS = [
  { x: 229, y: 239, coatColor: "#486c64", skinColor: "#c48a65", hairColor: "#3c2930", phase: 0, accessory: "glasses" },
  { x: 279, y: 239, coatColor: "#9d545b", skinColor: "#e7b68e", hairColor: "#684533", phase: 1.8, accessory: "scarf" },
  { x: 545, y: 240, coatColor: "#4a546c", skinColor: "#9c634e", hairColor: "#2c2630", phase: 3.8 },
  { x: 594, y: 240, coatColor: "#a76e44", skinColor: "#e4ac87", hairColor: "#825444", phase: 5.4 }
];

function drawDiner(texture, diner, time) {
  const context = texture.getContext();
  const beat = time / 1000 + diner.phase;
  const sip = Math.max(0, Math.min(1, (Math.sin(beat * 1.5) - .65) * 4));
  context.clearRect(0, 0, texture.width, texture.height);
  context.save();
  context.scale(CAST_RESOLUTION, CAST_RESOLUTION);
  context.translate(0, 1 + .4 * Math.sin(beat * 2));
  drawCharacter(context, "guest", diner, Math.sin(beat * 1.4) > .96 ? "grin" : "smile", null);

  if (diner.accessory === "glasses") {
    context.strokeStyle = "#674a3b";
    context.lineWidth = .6;
    context.beginPath();
    for (const x of [9, 15]) {
      context.moveTo(x + 2, 11.8);
      context.arc(x, 11.8, 2, 0, 2 * Math.PI);
    }
    context.moveTo(11, 11.8);
    context.lineTo(13, 11.8);
    context.stroke();
  } else if (diner.accessory === "scarf") {
    context.fillStyle = "#e5b27a";
    context.fillRect(9, 18, 7, 1.4);
    context.fillStyle = "#cc875f";
    context.fillRect(14, 19, 2.1, 4);
  }
  if (sip > 0) {
    const y = 22 - 8 * sip;
    context.fillStyle = diner.coatColor;
    context.fillRect(16, y + 2, 3, 7 - 4 * sip);
    context.fillStyle = diner.skinColor;
    context.fillRect(16, y + 1, 3, 3);
    context.fillStyle = "#ead2a4";
    context.fillRect(14.5, y - 2, 4.5, 4);
    context.fillStyle = "#9c5a58";
    context.fillRect(15, y - 1.5, 3.5, 1.4);
  }
  context.restore();
  texture.refresh();
}

function drawOpeningDoor(g, openness) {
  const art = pixelPainter(g);
  const opening = Math.round(53 * openness);

  // A wide wash across the snow and a smaller, brighter patch by the threshold.
  g.fillStyle(0xfbc481, .25 * openness);
  g.fillTriangle(380, 363, 431, 363, 483, 430);
  g.fillTriangle(380, 363, 483, 430, 312, 430);
  g.fillStyle(0xffdca0, .27 * openness);
  g.fillTriangle(385, 366, 425, 366, 447, 402);
  g.fillTriangle(385, 366, 447, 402, 352, 402);
  art.oval(0xffd995, 406, 369, 85, 23, .34 * openness);

  art.rect(0xb9784e, 378, 241, opening, 126);
  art.rect(0xffd794, 378, 243, opening, 116);
  art.rect(0xffe7b5, 378, 245, opening, 12);
  art.rect(0xad6b4b, 378, 342, opening, 25);
  for (const x of [385, 403, 421]) {
    if (x + 3 < 378 + opening) art.rect(0xd29862, x, 260, 3, 81);
  }
  const leafEdge = 378 + opening;
  art.rect(0x51382f, leafEdge, 241, 54 - opening, 127);
  art.rect(0xb27954, leafEdge, 244, 3, 121);
  art.rect(0xf1c587, 378, 366, 54, 3);
}

function drawCourse(art, course, x, y, time, served) {
  art.oval(0x73574e, x, y + 2, 40, 15, .65);
  art.oval(0xefdfc2, x, y, 40, 14);
  art.oval(0xa9a3a0, x, y, 32, 10);
  art.oval(0xf9e8ce, x, y - 1, 27, 8);

  if (course === 0) {
    // A porcelain cup of Vietnamese coffee with a little milk at the bottom.
    art.oval(0x617f73, x + 10, y - 8, 11, 10);
    art.oval(0xe7d4b5, x + 11, y - 8, 6, 5);
    art.oval(0x77958a, x - 1, y - 7, 23, 17);
    art.oval(0xc2d0b7, x - 1, y - 12, 23, 10);
    art.oval(0x634337, x - 1, y - 12, 18, 7);
    art.oval(0xb7845c, x - 3, y - 13, 10, 2);
    art.rect(0xe7c299, x - 4, y - 3, 7, 2);
  } else if (course === 1) {
    // A layered blueberry matcha latte with ice.
    art.rect(0x9bada0, x - 8, y - 24, 17, 25);
    art.rect(0x7f5b91, x - 7, y - 7, 15, 7);
    art.rect(0xf2ddbe, x - 7, y - 15, 15, 8);
    art.rect(0x87a95d, x - 7, y - 24, 15, 10);
    art.oval(0xb9ca82, x + .5, y - 24, 17, 6);
    art.rect(0xdfe3b2, x - 6, y - 25, 5, 3);
    art.rect(0xdfe3b2, x + 2, y - 23, 4, 2);
    art.rect(0xf9efd7, x - 6, y - 21, 1, 18, .65);
    art.rect(0xedc196, x + 4, y - 32, 2, 9);
  } else if (course === 2) {
    // A café pastry accompanies the still wrapped third gift.
    art.oval(0xa66945, x, y - 4, 29, 13);
    art.oval(0xd19555, x, y - 7, 26, 12);
    art.oval(0xf1bf7c, x - 4, y - 9, 13, 7);
    art.oval(0xe8aa64, x + 5, y - 9, 12, 7);
    art.rect(0xc28650, x - 4, y - 11, 2, 8);
    art.rect(0xc28650, x + 3, y - 11, 2, 8);
  } else {
    // Chocolate bûche with a cream spiral, sugar and a holly sprig.
    art.oval(0x59372f, x, y - 6, 32, 12);
    art.rect(0x704136, x - 10, y - 15, 20, 10);
    art.oval(0x895444, x - 1, y - 13, 26, 8);
    art.oval(0xb17b57, x + 9, y - 7, 12, 12);
    art.oval(0xf0c899, x + 9, y - 7, 8, 8);
    art.oval(0x7b4638, x + 9, y - 7, 5, 5);
    art.rect(0xf6d7ae, x + 9, y - 7, 2, 2);
    art.rect(0x583731, x - 11, y - 10, 13, 1);
    art.rect(0x583731, x - 8, y - 7, 9, 1);
    for (const [dx, dy] of [[-10, -14], [-7, -16], [-3, -14], [0, -16], [4, -13], [13, -1], [-13, 0]]) {
      art.rect(0xffedcf, x + dx, y + dy, 2, 1);
    }
    art.oval(0x628357, x - 6, y - 15, 8, 3);
    art.oval(0xca6454, x - 5, y - 16, 3, 3);
    art.rect(0xf0ba81, x + 2, y - 23, 3, 9);
    const flicker = Math.round(Math.sin(time / 125));
    art.oval(0xffbf6e, x + 3, y - 26 + flicker, 5, 7);
    art.oval(0xfff0b9, x + 3, y - 26 + flicker, 2, 4);
  }

  if (served && course === 0) {
    for (let i = 0; i < 3; i++) {
      const rise = (time / 75 + i * 6) % 18;
      art.rect(0xffead1, x - 8 + i * 7 + Math.sin(rise / 4) * 3, y - 16 - rise, 2, 3, (1 - rise / 18) * .48);
    }
  }
}

function drawDessertParcel(art, x, y, time, alpha) {
  art.oval(0x442931, x, y + 2, 32, 10, .7 * alpha);
  art.rect(0x853e4c, x - 13, y - 19, 26, 20, alpha);
  art.rect(0xbb5961, x - 15, y - 20, 30, 6, alpha);
  art.rect(0xcd7070, x - 11, y - 14, 4, 11, alpha);
  art.rect(0xe1ac66, x - 2, y - 21, 5, 22, alpha);
  art.rect(0xffd892, x - 14, y - 15, 28, 3, alpha);
  art.oval(0xf0b974, x - 5, y - 22, 10, 4, alpha);
  art.oval(0xf0b974, x + 5, y - 23, 10, 4, alpha);
  art.rect(0xf8dfae, x + 6, y - 10, 7, 6, alpha);
  for (const [i, [dx, dy]] of [[-18, -20], [16, -24], [5, -31]].entries()) {
    const twinkle = Math.max(0, Math.sin(time / 370 + i * 2)) * alpha;
    art.rect(0xffe0a0, x + dx - 2, y + dy, 5, 1, twinkle);
    art.rect(0xffe0a0, x + dx, y + dy - 2, 1, 5, twinkle);
  }
}
