{{NAME}} {{VERSION}} (unofficial)
=================================================================

Private Affairs is a mod that needs a few extra connections ("hooks") in the
game's code. This patch adds them to {{OVER}} {{OVER_VERSION}}.
It has no art, no music and no new mods in it. It also brings small updates to
Bunnyfeeds and Photo Feature, which are part of {{OVER}}.

It is made by naudh1r, not by Venus Dev or the {{OVER}} team.
Please don't report problems with it to them.

Install
-------
1. Install the official Venus University {{GAME_VERSION}}, then {{OVER}} {{OVER_VERSION}}.
2. Close the game.
3. Back up your saves (the "data" folder next to Venus University.exe).
4. Extract this whole zip. Inside your game folder is easiest: the scripts
   then find the game by themselves.
5. Double-click Install.cmd. If it asks, paste the path of your game folder
   (the one with "Venus University.exe" in it).
6. Start the game and install Private Affairs from Mods > Browse. Its page
   says how to add the source: https://github.com/naudh1r/vx-mods

It checks that your game has exactly {{OVER}} {{OVER_VERSION}}
before changing anything, and keeps a copy of the game code as it found it.

Uninstall
---------
Close the game and double-click Uninstall.cmd. Your game goes back to
{{OVER}} {{OVER_VERSION}}. Your saves are not touched.

Before you update or uninstall {{OVER}}, run Uninstall.cmd
here first. Otherwise their installer finds code it doesn't know and stops.

After an update, wait for the patch made for the new version. Until then, don't
play saves that use Private Affairs: without the patch, the game doesn't know
everything in them.

What is in this zip
-------------------
  Install.cmd, Uninstall.cmd   start the patch on the game's own exe
  patch.mjs                    the patch itself, readable JavaScript
  payload/                     the code files it installs, and expected.json:
                               the hashes it checks first

Source code (AGPL-3.0): {{SOURCE}}
