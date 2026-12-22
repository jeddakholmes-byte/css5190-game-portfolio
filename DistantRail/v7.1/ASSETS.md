# V7.1 · Asset credits

The rail animation in src/arrival.ts and the rebuilt clothes, seams and keepsakes in src/evidence.ts and src/world.ts were drawn or modelled in code for 7.1. The home scan and all alerts are fictional game events. No live surveillance, patient data or external messaging service is used.

The V7.0 fittings, ceramic profiles, steel doors, wooden hooks, jars, sockets, shelf, linen and the water shader changes are authored in src/world.ts, src/detail.ts and src/evidence.ts. This edition reuses the earlier image assets and their credits below.

Three.js and its add-ons are distributed under the [MIT license](https://github.com/mrdoob/three.js/blob/dev/LICENSE). The license text is embedded in the standalone HTML.

The family album in assets/family.png was generated for this fictional family with ImageGen. V3.7 retains the four original family portraits and adds nine different photographs in assets/moments_diff.jpg. The new images were generated with ImageGen using the original fictional family as a visual reference. Images are cropped per frame. Some narrative callbacks deliberately recall earlier images. No actual family photos were supplied. The letters, clock and calendar logic, signs, garment geometry, room shells, rail system, camera and bathtub surfaces were authored for this build.

The following [Poly Haven assets](https://polyhaven.com/license) use CC0. Model glTF files contain embedded buffers and locally packed textures. The room geometry uses resized texture maps and cropped panorama views.

## Models

- [Vintage Microwave](https://polyhaven.com/a/vintage_microwave) · Adam Nekola
- [Chinese Stool](https://polyhaven.com/a/chinese_stool) · Kirill Sannikov
- [Book Encyclopedia Set 01](https://polyhaven.com/a/book_encyclopedia_set_01) · John Malcolm
- [Painted Wooden Chair 01](https://polyhaven.com/a/painted_wooden_chair_01) · Kuutti Siitonen
- [Wooden Stool 01](https://polyhaven.com/a/wooden_stool_01) · Kuutti Siitonen

- [Alarm Clock 01](https://polyhaven.com/a/alarm_clock_01) · Yann Kervran, James Ray Cock
- [Ceramic Vase 01](https://polyhaven.com/a/ceramic_vase_01) · James Ray Cock
- [Desk Lamp Arm 01](https://polyhaven.com/a/desk_lamp_arm_01) · Yann Kervran, Kuutti Siitonen
- [Drawer Cabinet](https://polyhaven.com/a/drawer_cabinet) · Ulan Cabanilla
- [Multi Cleaner Bottle](https://polyhaven.com/a/multi_cleaner_bottle) · James Ray Cock
- [Potted Plant 01](https://polyhaven.com/a/potted_plant_01) · Rico Cilliers
- [Sofa 03](https://polyhaven.com/a/sofa_03) · Fran Calvente
- [Throw Pillows 01](https://polyhaven.com/a/throw_pillows_01) · Serhii Khromov
- [Vintage Electric Kettle](https://polyhaven.com/a/vintage_electric_kettle) · SV Garip
- [Vintage Suitcase](https://polyhaven.com/a/vintage_suitcase) · Maximilian Schuster
- [Wall Clock](https://polyhaven.com/a/wall_clock) · PierreB3D

## Materials and panoramas

- [marble_01](https://polyhaven.com/a/marble_01)
- [plastered_wall_02](https://polyhaven.com/a/plastered_wall_02)
- [urban_street_01](https://polyhaven.com/a/urban_street_01)
- [venice_sunset](https://polyhaven.com/a/venice_sunset)
- [wood_floor_deck](https://polyhaven.com/a/wood_floor_deck)
- [wood_floor_worn](https://polyhaven.com/a/wood_floor_worn)
- [wood_planks_grey](https://polyhaven.com/a/wood_planks_grey)
- [wood_table_001](https://polyhaven.com/a/wood_table_001)
- [wool_boucle](https://polyhaven.com/a/wool_boucle)

V3.6 adds original Three.js meshes for the enamel mug, named Chinese books, ceiling and floor lights, bedding, footwear, refrigerator, laundry drum, basin, toilet, fixtures, utensils, sewing machine, props and cabinet hardware. The lighting and contact shading shaders are in src/light.ts.

The updated door opening, television, pan and tilt head, kitchen packaging, print layouts, time calibration and light transport approximation are original project code.

V3.9 adds authored household props, printed labels, cloth surfaces and a moving lens assembly. The build uses the meshoptimizer simplifier supplied with Three.js on packaged copies of the potted plant, encyclopedia set and cabinet. The source glTF files remain unchanged.

## V5.0 materials

The new files under `assets/hd` are original Poly Haven CC0 downloads for the models and materials credited above. The filename before the map suffix identifies the original asset or material slot. The game embeds replacements at build time, retains packed metallic/roughness and glass/fringe texture slots when channel layouts differ, and loads the lossless family atlas. No remote fetch is made by the game. The shipped map dimensions and decoded-image checks are in [the asset inventory](qa/results/assets.json), and the rendered texture sheet is [here](qa/results/materials.jpg).

The seven tiled surfaces use tangent-space OpenGL normal maps in linear space. Standalone roughness maps are included for marble, wood table and wool. The original stashed 1K copies remain as sources. The exterior street panorama and sunset picture retain the resolution of the available source panoramas.

## V5.0

[Title artwork](assets/title.png) was generated for this project with the built-in OpenAI image generation tool. The lettering, needle, animation, album and in-game interface are rendered separately in HTML, CSS and SVG. All gameplay images in the collection come from the player's own camera.

The title layout was informed by the [interface reference for The Last of Us](https://ilikeinterfaces.com/2015/01/07/main-menu-ui-the-last-of-us/). No art, logo, music, scene or code was taken from that title.

Generation prompt

> Create an original wide 16:9 cinematic film still, a photoreal photograph for a narrative video game title background, 2560x1440 if possible. NO TITLES OR GRAPHICS OR TYPE. An intimate, nostalgic everyday moment, quiet December late afternoon in a retired Chinese mother's tailoring shop in an old apartment. Strong asymmetry: the LEFT 43 percent is very dark, deep petrol shadow of an out of focus wall in the foreground, empty space. All the action is to the right. A beautiful vintage Chinese black enamel mechanical sewing machine with worn gold botanical inlays, fine silver needle and flywheel, vermilion thread spool, on a scratched walnut worktable, the whole machine clearly seen in three quarter view in the middle-right of the frame at 71% x and 50% y. Sunlight grazes a faded indigo work jacket with a small patch under the presser foot, a single curling loose red thread, an old curled family snapshot with deckled white edges on the desk near camera. Richly tactile chipped enamel, actual threads, life and wear. Behind it on the far right an old painted jade wooden apartment window casting a shaft of warm amber daylight through cotton lace, very subtle haze. Beautiful natural reflections and long dramatic cast shadows, muted teal blacks, film grain, handheld 35mm Chinese arthouse cinema, subtle optical softness at edges but CRISP detailed subject. No people present, no visible writing, no lettering, no logo, no split panels, no frame, no CGI.

## V6.0 · Photographs and materials

[Street](assets/street.png), [courtyard](assets/courtyard.png) and [the print from the shop](assets/shop.png) are original images made with OpenAI ImageGen for this fictional story. These are synthetic images. The windows project two fixed scenes with view-dependent sampling, a small position offset, and lighting controlled by the time in the flat. No location or family identity is implied. The visible patch on the delivered print is on the father's right arm. The added portrait is the existing grown son's portrait in the bottom-right quadrant of [the family sheet](assets/family.png).

The curtains, rug, furniture panels, hanging tools, spools, scissors, rolled and folded yardage, and pen holder use project-authored meshes and textile patterns in [craft.ts](src/craft.ts). The water and paper surfaces are in [evidence.ts](src/evidence.ts).

### Generation prompts

#### street

> Very wide, horizontal 2.4:1 high fidelity documentary photograph. Full bleed outdoor view from 4th floor looking slightly downward along a side street in an older residential district of Guangzhou, China on a clear December afternoon. The lower half is full of richly detailed real mature camphor trees and sunlit muted green canopy, shadows on pavement, blue and beige awnings and a glimpse of the narrow side street receding toward the right. Across the street, mid-distance 6-storey 1990s light ochre tile apartment blocks, balconies and air conditioners and laundry, a few sloping red tile roofs and distant city towers in hazy pale sky. Natural sun from the right, rich detail, deep focus full color photographic realism, no HDR. Normal photographic perspective, no fisheye, horizon at top third. No window frames, no glass reflections, no nearby ledge, no letterboxing, text or close people. An actual believable street scene across the entire picture.

#### courtyard

> An entirely original hyperreal panoramic documentary color photograph for the exterior texture of a 3D game. Landscape 2.4:1 wide. View outdoors from fourth floor height in a well lived in urban neighborhood of southern China in December, looking slightly downward across a small residential garden. Full bleed clear exterior, no framing, absolutely no window, railing or reflections in foreground. Normal rectilinear photographic perspective. Middle ground across courtyard, midrise 1990s cream ceramic tiled Chinese residential flats, enclosed balconies with grilles, individual plants and occasional colorful laundry, air conditioner units, realistic pipes. A gap between buildings with a glimpse of distant urban skyline under hazy bright pale blue sky in top fifth of picture. Lush real banyan tree crowns and scattered golden ginkgo foliage on both sides, lower third shows textured canopy, narrow path below and a few parked bicycles. Late autumn gentle morning sunlight, sunlight and open shadows, muted realistic colors. Center is interesting and detailed. Crisp, deep focus, accurate proportions, natural rich fine grain but no overprocessing. No people, visible text, logo, fantasy or illustration, no vignetting.

#### shop

> Create an original authentic 1990s Chinese family snapshot, 3:2 horizontal, faded muted color analog film. The entire image IS the photograph, edge-to-edge without paper border, titles, writing, lettering, graphics or date. Candid eye-height view by a young photographer. Three people, only three, in a humble sunlit tailor's shop on a South China street. Left, a Chinese father aged around 40 wearing navy blue factory chore jacket with a sewn lighter blue patch on his left elbow, sitting on a stool holding his enamel tea mug. Middle, a 38-year-old Chinese mother with short wavy black hair, in a burgundy flower print blouse smiling naturally at the camera, seated at a vintage black mechanical sewing machine with worn gold decals by a wooden window. Right, their Chinese teenage daughter aged 15 in a white and blue school tracksuit, standing and leaning in beside her mother, an ordinary gentle happy moment. No other people. Compose all three faces safely inside middle 65%, generous headroom. Lower right corner just dark walnut tabletop and folds of indigo fabric, unobstructed, leave that corner empty. Soft window daylight, stacked folded fabrics, old plaster walls, slightly imperfect analog exposure, nostalgic, tactile, natural skin, slight camera grain. No modern items. 
