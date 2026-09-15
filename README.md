# Ricardo Caldara — Portfolio

A hand-drawn interactive portfolio. Walk through a paper sketchbook where each chapter is a hand-drawn scene, the character reacts to your scroll, and the projects live inside the world.

## Stack

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS** for styling
- **GSAP + ScrollTrigger** for the scroll timeline
- **Lenis** for smooth scrolling
- **Web Audio API** for synthesized SFX + music engine

## Layout

- **Desktop**: a horizontal camera pan through nine chapters. The character stays centered, the world moves under them.
- **Mobile**: the same nine chapters restacked vertically.
- **Rooms**: Projects, Experience and Experiments open as cinematic overlays via hand-drawn doors.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Credits

Background music: [Cabin Retreat](https://pixabay.com/music/lofi-cabin-retreat-487558/) by [Turning Pages](https://pixabay.com/users/turning_pages-50915814/) via [Pixabay](https://pixabay.com/).
