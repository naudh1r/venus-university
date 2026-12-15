# Playtest harness

Rebuilt 2026-12-15. Run from a checkout `R` with `npm ci --ignore-scripts`, then:

- `node node_modules/electron/install.js` (the Electron binary) and `chmod +x node_modules/7zip-bin/linux/*/7za`.
- Unzip each `assets/characters/<id>.zip` in place (`7za x <zip> '-xr!cg'`); the game reads folders.
- `npx electron-vite build`.
- Profile `D/data`: copy `testsave/1790392968199` to `D/data/saves/`.
- `DELAY=5000 node fakecomfy.mjs R/assets/vu_map.png D/comfy.log &` (a ComfyUI on 8188 that lists
  every node and model the workflows name and answers each prompt after `DELAY` ms).
- `xvfb-run -a -s "-screen 0 1600x900x24" node driver.mjs R D/data D/console.log &`, then drive it
  with `./vu <eval|click|fill|press|shot|wait|quit> '<json>'`, `./thread <Name> ["text"] [ms]` and
  `./until_input [n]`. Every network call is logged to `D/net.log`.
- First run: Setup → Custom provider, endpoint `https://openrouter.ai/api/v1`, any key (the proxy
  injects the real one), model `google/gemini-3.8-flash`; ComfyUI → Use my own,
  `http://127.0.0.1:8188`. Then Mods: Photo Feature and Bunnyfeeds on; Photo's Configure: SDXL,
  Two in one photo, Your place in scene photos.
