# The Jin Little Paws Co. — Interactive 3D Presentation

An interactive, presentation-ready reconstruction of a pet retail, grooming and
hamster-hotel floor plan. The project turns a single plan image into a navigable
procedural 3D environment without remote models or textures.

## Main functions

- **Reference plan:** choose **Open floor plan** on the welcome menu to view the PNG in a new tab.
- **Grooming hoses:** select either grooming room and toggle **Rinse hose** in its room card. Each hose shows a lightweight spray effect without simulating water.
- **Staff supplies:** the preparation area has washing and portioning supplies; the storage room holds boxed stock, feed and bedding bags, and lidded totes.
- **Three viewing modes:** orbiting dollhouse, true top-plan view, and
  first-person walkthrough.
- **13-stop guided tour:** walls turn transparent automatically during the tour.
  Visit the entrance, retail, service, waiting, two grooming
  rooms, breakroom, staff WC, secure hamster-hotel entrance, storage, boarding,
  enrichment, and food preparation.
- **Room interaction:** hover over a room in Top plan to preview its details, or
  click or tap it to keep its details open. Click a room in Dollhouse, or
  double-click in Walk inside. The room index can also locate, isolate or hide rooms.
- **Fixture focus:** hover over a fixture in Dollhouse or aim at it in Walk inside
  to see its name. The center ring stays visible in Walk inside even when room
  labels or furniture are hidden. Press `P` to pick up or put down a hamster.
- **Detailed access:** visible hinged doors and walk-through openings for both
  grooming rooms, breakroom, staff WC, secure two-stage hamster-hotel entry,
  storage, enrichment, boarding and food-preparation circulation.
- **Presentation layers:** walls, transparent X-ray walls, ceiling, furniture,
  room zones, labels, hamsters and animations.
- **Layers panel:** choose **Layers** to open layer controls in the right-side
  detail area, including independent rinse-hose controls for both grooming
  rooms; room details return when the panel closes.
- **Design controls:** three coordinated material schemes, lighting intensity,
  and day/evening modes.
- **Responsive controls:** keyboard and mouse on desktop; swipe look and touch
  joystick on mobile.

## Plan interpretation

The submitted plan is treated as an approximately 12 m × 22 m, single-storey model with a 4 m estimated clear height. The length and small fixture dimensions are visual estimates from the annotated plan. The centred south entrance opens into the retail zone; service and grooming occupy the middle; grooming rooms sit west, waiting and storage east; staff amenities form a transition band; and enrichment, boarding, food preparation and cleaning occupy the north.

The secure vestibule between the staff WC and storage opens directly into food
preparation. The rear care aisle connects food preparation, two facing rows of
six boarding habitats, and enrichment without full-height dividers.

## Assumptions

- Dimensions are proportional estimates because the source plan has no scale.
- Doors, counters, aisles and equipment use typical commercial clearances.
- Wall thickness is 180 mm; interior doors are approximately 900 mm wide.
- The ceiling is flat and intentionally hidden by default.
- Materials and equipment are visualization concepts, not construction specifications.

## Architecture

- `app/`: Next.js App Router entry, metadata and responsive visual system.
- `components/Experience.tsx`: WebGL canvas, camera movement, collision, post-processing and app state.
- `components/ShopScene.tsx`: procedural architecture, rooms, furniture, products, hamsters and lighting.
- `components/Hud.tsx`: room browser, information panels, layers, materials, tour and touch controls.
- `data/shop.ts`: centralized room dimensions, metadata, colours and camera/tour positions.

## Run locally

```bash
npm install
npm run dev
```

## Production preview

```bash
npm run build
npm start
```

The `postbuild` script copies public and static assets into the standalone
Next.js bundle automatically.

## Vercel deployment

Import the repository in Vercel and keep the detected Next.js defaults. No
environment variables, remote assets or custom build command are required.

## Adjustment guide

- Shop width, length and height: `data/floorPlan.ts`
- Room centres, dimensions, names, descriptions and camera targets: `data/shop.ts` → `rooms`
- Guided tour sequence: `data/shop.ts` → `tour`
- Material colours: `data/shop.ts` → `palettes`
- Physical walls, door openings and fixture geometry: `components/ShopScene.tsx`
- Walls, door openings, walk spawn points and fixture collision footprints: `data/floorPlan.ts`

## Test checklist

- From the welcome menu, **Open floor plan** opens the PNG in a separate tab.
- Open **Layers** and toggle each grooming room's rinse hose independently; confirm its spray appears and disappears.
- Inspect the prep worktop and storage shelves in Walk inside; the new supplies stay on the fixtures and leave the aisles clear.
- Orbit, pan, zoom and reset work with mouse and touch.
- Every labelled room opens the correct information panel.
- Search, hide, isolate and restore operate from the room drawer.
- Roof, walls, furniture, zones, labels and hamster layers toggle independently.
- Open **Layers** with a room selected: layer controls replace the room detail
  card, and closing them restores it.
- Walk mode responds to keyboard, dragging and the mobile joystick without leaving the shell.
- In Walk inside, turn off Floating room labels and aim at a retail shelf: the center ring and fixture name still appear. Hiding furniture clears the name but leaves the ring.
- Use Walk here from a room card while already walking to jump to that room. In the room drawer, Show restores a room even if another room is isolated.
- The former service sink location is walkable, and the pet-accessories display beside Grooming Room 2 follows its furniture visibility and collision settings.
- In Walk inside, retail wall racks face the shop interior, shelf seams stay clean, and products sit on the boards.
- Every modeled door opening is accessible in walk mode, including the staff WC.
- Top Plan enters a north-oriented overhead view with pan and zoom.
- The guided tour reaches all 13 spaces; previous, next, pause, replay and exit work.
- Walls become transparent during the guided tour and return to the selected wall setting on exit.
- Day/evening modes, intensity and all three material presets update the scene.
- Fullscreen, keyboard focus, reduced motion and WebGL fallback behave correctly.
- Layout is usable at desktop, tablet and phone widths in Chromium.

## Credit
This project is created and maintenance by these people with :heart:
- Deployment : Vercel
- Coding by : Yongjern with AI (ChatGPT 5.2-sol, Mulerun, ChatGPT 6.2-sol)
- Plan Based by : Jacen
