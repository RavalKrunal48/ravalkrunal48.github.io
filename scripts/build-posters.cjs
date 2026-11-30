// Rebuilds the publication "poster" tiles in src/assets/posters/<bibkey>/<n>.webp.
// Usage: node scripts/build-posters.cjs <dir-with-source-pngs> src/assets/posters
// Source PNGs were rendered from the paper figures with `pdftoppm -png -r 200`:
//   ~/Desktop/GIF/*.pdf                       (LR-TB figures: lrtb_basis, struct1/3, adapt2/3, react_surf)
//   frames of 'tb-spline in iga long.gif'     (tb_poly = frame 0, tb_cheb = 2, tb_sol1 = 5, tb_sol2 = 9)
//   ~/Papers/msLRfaultdetection/images/...    (cad_pcd, cad_faults, cad_mesh, cad_surf: facade example)
const sharp = require('sharp');
const fs = require('fs'), path = require('path');
const [src, out] = process.argv.slice(2);
const W = 720, H = 540; // 4:3 tiles
const sets = {
  'biliotti2026datadriven': ['cad_pcd', 'cad_faults', 'cad_mesh', 'cad_surf'],
  'raval2024tchebycheffianLR': ['lrtb_basis', 'struct3', 'adapt3', 'react_surf'],
  'raval2023tchebycheffian': ['tb_poly', 'tb_cheb', 'tb_sol1', 'tb_sol2'],
  'ravaldissertation': ['tb_cheb', 'lrtb_basis6', 'struct1', 'adapt2'],
};
(async () => {
  for (const [key, files] of Object.entries(sets)) {
    const dir = path.join(out, key); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < files.length; i++) {
      const trimmed = await sharp(path.join(src, files[i] + '.png')).flatten({ background: '#fff' })
        .trim({ background: '#ffffff', threshold: 12 }).toBuffer();
      const pad = 0.06, iw = Math.round(W * (1 - 2 * pad)), ih = Math.round(H * (1 - 2 * pad));
      const fitted = await sharp(trimmed).resize(iw, ih, { fit: 'inside' }).toBuffer();
      await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
        .composite([{ input: fitted, gravity: 'center' }]).webp({ quality: 86 }).toFile(path.join(dir, `${i + 1}.webp`));
    }
    console.log(key, files.length);
  }
})();
