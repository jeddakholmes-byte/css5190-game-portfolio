# The Distant Rail · V3

[Open the standalone HTML](The-Distant-Rail-V3.html) in desktop Chrome with WebGL 2. No installation, network, camera or microphone is needed. Choose English on the title screen. V1 and V2 are separate builds.

You are at work. Your mother is alone in the flat. Check on her eight times, respond to danger and listen when her behaviour puzzles you. At midnight, choose six belongings she would want to keep. The story is fictional.

## Play

Start the day to play a first round without a deadline. Skip intro starts a timed round. The left panel always shows the current task and a clickable action. After resolving it, choose Continue. Mum walks from her previous position to the next location. Space speeds up a walk or continues after a response.

- Click a room or press 1–5 to move along the rails. WASD moves in the closest available rail direction relative to the view. A wall or the end of a rail stops movement. Drag or use the arrows to look. Scroll to zoom.
- Move closer places the camera at a listening stop. Keep Mum in view within 3.69 metres, then hold F or the on-screen button for 2.5 seconds. F never steers. A responds, B gives her space.
- E calls out. L lights, C curtains, P power, M music, N notes, T neighbour. Esc pauses. Timed rounds budget 100 seconds of active situations. Walking and the notebook do not use that budget. Red timers have a separate 20 second limit. A missed hazard costs a shield. Trust starts at 50. Finishing the corridor with at least 60 gives the reunion ending.
- F2 toggles the developer overlay during play. Drag its title bar or collapse it. Energy and calls are unlimited by default with the overlay enabled. Clock freeze, protection, faster listening and speed are independent. Disabling assistance leaves the current game running. Test loads a staged event. Story restarts the current story event. Jump and ending previews intentionally change scenes. There is no persistent save.

## Verification

Node 24 and npm install followed by npm run build rebuild the offline HTML. Run node check.mjs for 5,000 schedules and node verify.mjs for route interruption, rest positions, reachability, listening distances and left/right travel. These are geometry and schedule tests. Local Chrome tests covered the first round, moving away mid-listen, the developer overlay, selecting the 54 events and an assisted path through the eight rounds and six memories.

[Start](previews/start.jpg) · [Near](previews/near.jpg) · [Conversation](previews/talk.jpg) · [After](previews/after.jpg) · [Kitchen](previews/kitchen.jpg) · [Power off](previews/safe.jpg) · [Clocks](previews/clocks.jpg) · [Overlay](previews/assist.jpg) · [English](previews/english.jpg)
