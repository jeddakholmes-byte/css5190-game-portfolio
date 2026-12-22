# V5.0 · Asset credits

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
