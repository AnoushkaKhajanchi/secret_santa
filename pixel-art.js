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
    art.rect(0xffdc96, x + 4, 160, 64, 16, .5);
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

function drawBistroWindow(art, x) {
  art.rect(0x39272d, x - 5, 66, 114, 99);
  art.rect(0x996d53, x, 68, 104, 91);
  art.rect(0x35455b, x + 4, 72, 96, 83);
  art.rect(0x53667a, x + 4, 111, 96, 44);
  for (const [dx, y, w] of [[7, 127, 24], [43, 117, 29], [78, 132, 17]]) {
    art.rect(0x273849, x + dx, y, w, 155 - y);
    art.tri(0x8b9b9e, x + dx - 3, y, x + dx + w / 2, y - 13, x + dx + w + 3, y);
    art.rect(0xe2ae6e, x + dx + 7, y + 8, 4, 6);
  }
  art.rect(0x946a4e, x + 49, 70, 5, 89);
  art.rect(0x946a4e, x + 4, 108, 96, 4);
  art.rect(0x4a2b35, x - 4, 69, 14, 63);
  art.rect(0x4a2b35, x + 95, 69, 14, 63);
  art.rect(0x914b4e, x - 2, 69, 6, 58);
  art.rect(0x914b4e, x + 100, 69, 6, 58);
  art.rect(0xaf8056, x - 5, 154, 114, 4);
  art.rect(0xd1a177, x + 2, 154, 100, 1);
  for (const dx of [15, 63]) {
    art.rect(0xbacbcf, x + dx, 76, 2, 20, .28);
    art.rect(0xbacbcf, x + dx + 4, 81, 1, 12, .22);
  }
  for (let i = 0; i < 23; i++) {
    const dx = 10 + (29 * i) % 85;
    const y = 146 + (13 * i) % 7;
    if (dx < 47 || dx > 55) art.rect(0xd7d9cc, x + dx, y, 3, 1, .57);
  }
}

function drawFireplace(art) {
  art.rect(0x36272a, 48, 114, 141, 128);
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 10; col++) {
      const x = 52 + col * 13 + (row % 2) * 4;
      art.rect([0x875147, 0x9f5e4b, 0x6c423d][(row + col * 2) % 3], x, 121 + row * 14, 11, 11);
      art.rect(0xd48864, x + 1, 122 + row * 14, 8, 1, .29);
      art.rect(0x4b3033, x + 2, 130 + row * 14, 8, 1, .41);
    }
  }
  art.rect(0x422b2c, 74, 145, 88, 86);
  art.rect(0x261f25, 82, 151, 72, 77);
  art.rect(0x523535, 89, 212, 60, 13);
  art.rect(0xa96546, 96, 216, 45, 4);
  art.rect(0x4c2d30, 47, 229, 145, 13);
  art.rect(0xaf7955, 49, 230, 140, 4);
  art.rect(0x633d37, 42, 107, 153, 14);
  art.rect(0xbe8960, 42, 107, 153, 4);
  for (const [x, color] of [[70, 0xc3524a], [161, 0x557758]]) {
    art.rect(0xf2d5ad, x, 120, 12, 5);
    art.rect(color, x + 1, 125, 9, 12);
    art.rect(color, x - 3, 132, 12, 5);
  }
  wreath(art, 118, 79, 17);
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
  y: 329,
  chair: { x: 369, y: 313 },
  plate: { x: 369, y: 328 }
};

function drawGuestChair(art) {
  const { x, y } = GUEST_TABLE.chair;
  art.oval(0x302126, x, y + 13, 48, 15, .6);
  art.rect(0x4b2b30, x - 22, y - 50, 44, 53);
  art.rect(0xae7654, x - 22, y - 49, 44, 4);
  art.rect(0x7f464c, x - 17, y - 44, 34, 30);
  art.rect(0xa75b57, x - 14, y - 41, 28, 3);
  art.rect(0x4b2b30, x - 19, y, 5, 16);
  art.rect(0x4b2b30, x + 14, y, 5, 16);
  art.oval(0x512d35, x, y - 2, 42, 15);
  art.oval(0xb26b5e, x, y - 4, 36, 11);
}

function drawTableSetting(art, x, y, main = false) {
  const width = main ? 194 : 116;
  const height = main ? 64 : 38;
  art.oval(0x301e25, x, y + 24, width + 16, height + 14, .63);
  art.rect(0x4a2d30, x - 5, y + 12, 10, 26);
  art.oval(0x603a34, x, y + 8, width, height);
  art.oval(0xcda681, x, y, width, height);
  art.oval(0xe7c7a1, x, y - 3, width - 8, height - 8);
  art.rect(0xa04f49, x - 14, y - height / 2 + 3, 28, height - 9);
  art.rect(0xe9b18a, x - 12, y - height / 2 + 4, 2, height - 13);
  art.rect(0xe9b18a, x + 10, y - height / 2 + 4, 2, height - 13);
  for (let row = 0; row < height - 17; row += 5) {
    art.rect(0xf3bf91, x - 9, y - height / 2 + 8 + row, 17, 1, .24);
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
  art.oval(0x916044, x, y + 2, 15, 6);
  art.rect(0xf3d6a0, x - 2, y - 11, 4, 13);
  art.rect(0xa47650, x - 1, y - 14, 1, 3);
}

function drawDiningRoom(g) {
  const art = pixelPainter(g);
  art.rect(0x302c31, 0, 0, 800, 450);
  art.rect(0x643b40, 0, 29, 800, 167);
  for (let x = 0; x < 800; x += 16) {
    art.rect(0xa16a5b, x + 1, 29, 2, 155, .22);
    for (let y = 39 + (x % 32); y < 170; y += 32) art.rect(0xb28063, x + 6, y, 3, 3, .23);
  }
  art.rect(0x362b32, 0, 174, 800, 43);
  art.rect(0x9d7153, 0, 174, 800, 4);
  for (let x = 7; x < 800; x += 44) {
    art.rect(0x654341, x, 184, 39, 25);
    art.rect(0x492e32, x + 3, 187, 33, 19);
  }
  for (let y = 217; y < 450; y += 16) {
    art.rect((y % 32 === 9) ? 0x63443b : 0x77513f, 0, y, 800, 16);
    art.rect(0x452f32, 0, y, 800, 1, .74);
    for (let x = (y % 32) * 3; x < 800; x += 68) {
      art.rect(0x4d3432, x, y, 1, 16);
      art.rect(0xa47154, x + 8, y + 5, 22 + (x % 7), 1, .35);
      art.rect(0x503232, x + 26, y + 12, 16, 1, .55);
    }
  }
  for (const x of [208, 498]) drawBistroWindow(art, x);
  drawFireplace(art);
  // Small framed winter prints and shaded brass wall lamps.
  for (const [x, y] of [[327, 90], [454, 98], [736, 83]]) {
    art.rect(0x392a30, x - 1, y + 2, 24, 31);
    art.rect(0xb07c56, x, y, 22, 29);
    art.rect(0xe1bb8b, x + 3, y + 3, 16, 23);
    art.rect(0x667780, x + 5, y + 5, 12, 17);
    art.tri(0xd9d4bd, x + 5, y + 21, x + 11, y + 11, x + 17, y + 21);
  }
  for (const x of [22, 779]) {
    art.rect(0x9d7956, x - 2, 117, 4, 19);
    art.oval(0x8b624b, x, 130, 14, 7);
    art.tri(0xd09363, x - 11, 120, x, 103, x + 11, 120);
    art.rect(0xeac289, x - 9, 118, 18, 2);
  }

  // Brass chandelier and evergreen garland.
  wreath(art, 399, 120, 22);
  art.rect(0xc08e5d, 398, 0, 4, 61);
  art.oval(0x986044, 400, 61, 97, 13);
  for (const x of [364, 400, 436]) {
    art.rect(0xf4c796, x - 2, 49, 4, 11);
    art.rect(0xf4ad61, x - 1, 43, 2, 5);
  }
  for (let x = 4; x < 800; x += 8) {
    const y = 38 + Math.round(Math.sin((x % 160) / 160 * Math.PI) * 15);
    art.rect(0x23372e, x, y, 13, 8);
    art.rect(x % 3 ? 0x416044 : 0x60764c, x + 1, y - 3, 8, 5);
    if (x % 32 === 4) art.rect(0xb75747, x + 1, y + 3, 4, 3);
  }

  // Light from the kitchen and velvet seating along the wall.
  art.rect(0x4a2d34, 643, 91, 57, 144);
  art.rect(0xbc8a5c, 644, 93, 54, 6);
  art.rect(0x251f28, 650, 100, 43, 133);
  art.rect(0xb07b51, 681, 103, 11, 127);
  art.rect(0xb0744d, 650, 228, 44, 5);
  wreath(art, 671, 77, 10);
  for (const x of [203, 521]) {
    art.rect(0x3a272e, x, 196, 103, 62);
    art.rect(0x77424a, x + 3, 200, 97, 39);
    art.rect(0xa25a57, x + 5, 201, 93, 4);
    for (let dx = 12; dx < 95; dx += 16) art.rect(0x623842, x + dx, 205, 2, 31);
    art.rect(0x925052, x + 4, 230, 95, 13);
  }
  art.rect(0x4c3034, 311, 278, 231, 121);
  art.rect(0x874b48, 316, 283, 221, 111);
  art.rect(0xbb7d5b, 319, 286, 214, 2);
  art.rect(0xbb7d5b, 319, 389, 214, 2);
  for (let x = 324; x < 531; x += 12) {
    art.rect(0xa46a55, x, 292, 6, 2);
    art.rect(0xa46a55, x, 383, 6, 2);
  }
  for (const y of [306, 333, 360]) {
    for (const x of [330, 351, 502, 523]) {
      art.tri(0xab6658, x - 5, y, x, y - 4, x + 5, y);
      art.tri(0xab6658, x - 5, y, x, y + 4, x + 5, y);
      art.rect(0xd09970, x - 1, y - 1, 2, 2);
    }
  }
  drawHolidayTree(art);
  drawTableSetting(art, 255, 246);
  drawTableSetting(art, 571, 247);
  drawGuestChair(art);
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
    // A fluted tartlet, with roasted fruit and a twig of rosemary.
    art.oval(0x9b5236, x, y - 3, 24, 10);
    art.oval(0xd78a44, x, y - 7, 25, 10);
    art.oval(0xf4c680, x, y - 9, 23, 10);
    art.oval(0xb85f43, x, y - 9, 18, 7);
    for (const dx of [-8, -4, 0, 4, 8]) art.rect(0xb96e38, x + dx, y - 4, 1, 4);
    art.oval(0xe6915e, x - 3, y - 10, 6, 4);
    art.oval(0xd3754b, x + 4, y - 9, 5, 3);
    art.rect(0x657b51, x - 1, y - 11, 8, 2);
  } else if (course === 1) {
    // A deep ceramic soup bowl, with a swirl of cream.
    art.oval(0x394c59, x, y - 1, 25, 13);
    art.oval(0x638076, x, y - 4, 30, 16);
    art.oval(0xc4d0ae, x, y - 9, 31, 12);
    art.oval(0xba663e, x, y - 9, 25, 8);
    art.oval(0xf2ac5e, x - 1, y - 9, 18, 6);
    art.rect(0xffe0a3, x - 6, y - 9, 9, 1);
    art.rect(0xffe0a3, x + 2, y - 8, 4, 1);
    art.rect(0x65794f, x - 1, y - 11, 3, 2);
  } else if (course === 2) {
    // Roast with glazed vegetables, visible once the cloche lifts.
    art.oval(0xad735e, x, y - 1, 27, 8);
    art.oval(0x70413c, x - 3, y - 7, 21, 11);
    art.oval(0x9e5540, x - 4, y - 8, 18, 8);
    for (const dx of [-8, -4, 0]) art.rect(0xd3865a, x + dx, y - 10, 2, 5);
    art.oval(0x738e55, x + 8, y - 3, 8, 4);
    art.rect(0xe79e50, x + 6, y - 6, 6, 3);
    art.rect(0xa5ad64, x + 9, y - 8, 4, 2);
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

  if (served && course < 3) {
    for (let i = 0; i < 3; i++) {
      const rise = (time / 75 + i * 6) % 18;
      art.rect(0xffead1, x - 8 + i * 7 + Math.sin(rise / 4) * 3, y - 16 - rise, 2, 3, (1 - rise / 18) * .48);
    }
  }
}

function drawCloche(art, x, y, alpha) {
  art.oval(0x464854, x, y + 1, 40, 10, alpha);
  art.oval(0x979ba0, x, y - 5, 34, 17, alpha);
  art.oval(0xc8c5b8, x - 2, y - 8, 26, 12, alpha);
  art.rect(0xeeead3, x - 11, y - 9, 6, 2, alpha);
  art.rect(0x6b6b72, x - 18, y - 1, 36, 2, alpha);
  art.rect(0xc0a67f, x - 3, y - 17, 6, 4, alpha);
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
