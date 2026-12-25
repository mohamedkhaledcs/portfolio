import sharp from "sharp";
import path from "path";
import fs from "fs";

const out = path.join("public", "images", "portraits");
fs.mkdirSync(out, { recursive: true });

async function crop(src, name, left, top, width, height) {
  const meta = await sharp(src).metadata();
  const l = Math.max(0, Math.round(left));
  const t = Math.max(0, Math.round(top));
  const w = Math.min(Math.round(width), meta.width - l);
  const h = Math.min(Math.round(height), meta.height - t);
  await sharp(src)
    .extract({ left: l, top: t, width: w, height: h })
    .png()
    .toFile(path.join(out, name));
  console.log("wrote", name, w, "x", h);
}

const action = "public/images/collage-action.png";
const faces = "public/images/collage-faces.png";
const W = 1024;
const H = 682;

const aw = W / 4;
const ah = H / 3;

await crop(action, "closeup-down.png", 0, 0, aw, ah);
await crop(action, "profile-up.png", aw, 0, aw, ah);
await crop(action, "closeup-serious.png", aw * 2, 0, aw, ah);
await crop(action, "hoodie-up.png", aw * 3, 0, aw, ah);

await crop(action, "glasses.png", 0, ah, aw, ah);
await crop(action, "front-intense.png", aw, ah * 0.15, aw * 0.9, ah * 0.9);
await crop(action, "pointing.png", aw * 2, ah, aw, ah);
await crop(action, "profile-right.png", aw * 3, ah, aw, ah);

await crop(action, "hand-face.png", 0, ah * 2, aw, ah);
await crop(action, "back-view.png", aw, ah * 2, aw, ah);
await crop(action, "blue-rim.png", aw * 2, ah * 2, aw, ah);
await crop(action, "peeking.png", aw * 3, ah * 2, aw, ah);

await crop(action, "fullbody.png", aw * 0.9, ah * 0.15, aw * 1.2, H - ah * 0.15);

const cols = 6;
const rows = 4;
const fw = W / cols;
const fh = H / rows;

await crop(faces, "face-front.png", 0, 0, fw, fh);
await crop(faces, "face-3q.png", fw * 2, 0, fw, fh);
await crop(faces, "face-profile.png", fw * 5, 0, fw, fh);
await crop(faces, "face-down.png", 0, fh, fw, fh);
await crop(faces, "face-up.png", fw * 4, fh, fw, fh);
await crop(faces, "face-tilt.png", fw * 2, fh * 2, fw, fh);
await crop(faces, "face-back.png", fw * 2.5, fh * 3, fw, fh);
await crop(faces, "face-lookback.png", fw * 4, fh * 3, fw, fh);

await sharp("public/images/hero-point.png").png().toFile(path.join(out, "hero.png"));

console.log("done");
