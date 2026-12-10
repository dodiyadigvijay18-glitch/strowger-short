# RICK'S CLIPS-INSPIRED 3D ANIMATION MASTER PRODUCTION RULES

Every video in `code/src/videos/` must follow these master production rules:

1. **Character Design & Consistency**:
   - Use consistent `Who` IDs from `code/src/engine/chars/charparts.ts` (`goldman`, `woman`, `man`, `grandma`, `youngman`, `youngwoman`, `shopper`, `shopper2`, `kid`, `magee`, `preacher`, `rancher`, `cop`).
   - Maintain identical character roles, outfits, and proportions across all scenes.
   - Never freeze characters — use `seq()` moving holds, matching facial expressions, and purposeful `gaze` targets.

2. **Cinematic Camera Direction (`takes.ts`)**:
   - Vary angles across Establishing Wide (`WS`), Full/Medium (`FS`), Close-up (`CU`), Low-angle, High-angle, Arc (`move: 'arc'`), Dolly-in (`push > 1.0`), Dolly-out (`push < 1.0`), Reaction shots, and Insert prop shots (`prop:<name>`).
   - Always verify `PROPS` coordinates match the scene's `x` coordinate, and set `track: 0, smooth: 0` on location cuts.

3. **Full 3D Environments (`set.tsx` & `props.tsx`)**:
   - Never leave empty blue/green/blank backgrounds.
   - Always pair `CitySkylineEnv`, `ForestEnv`, or `StadiumArenaEnv` with rich foreground/midground 3D props, buildings, trees, and contact shadows.

4. **Lighting & Transitions (`look.ts`)**:
   - Use a 3-act lighting arc (`day` -> `evening` -> `day`) with consistent shadows and zero blank transition frames.

5. **Text, Subtitles & Audio**:
   - Keep 3D sign text short, crisp, and readable (`drawSign` memoized).
   - Accurate Hindi Devanagari captions (`timeline.ts`) without covering character faces.
   - `-14.0 LUFS` voiceover + melodic BGM & action-matched SFX (zero repetitive tik-tik percussion).
