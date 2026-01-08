# Spaceship Window Simulator

A 3D visualization tool for designing a spaceship-themed bedroom with a projected "window" looking out into space.

![Spaceship Window Simulator](screenshot.png)

## The Project

My son's room is being transformed into a spaceship. One wall will have a false wall with a window cutout, and a projector will display a space scene on the back wall behind it. When you look through the window, it should feel like you're looking out of a spaceship into the cosmos.

This tool helps figure out:
- What portion of the projected image is visible from different positions in the room
- How the parallax effect changes as you move around
- The optimal window size and placement
- How far the false wall should be from the back wall

## Features

- **Room Overview** (left panel): Bird's-eye view of the room showing the viewer position, window, and view frustum
- **Viewer Perspective** (right panel): What you actually see when looking through the window
- **Interactive Controls**: Adjust viewer position, window dimensions, room layout, and projected image settings in real-time
- **Parallax Visualization**: Toggle between fixed camera (shows parallax shift) and dynamic camera (follows viewer)

## Running Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Controls

| Group | Setting | Description |
|-------|---------|-------------|
| Viewer Position | X, Y | Where you're standing in the room |
| Viewer Position | Distance from Window | How far back from the window |
| Window | Width, Height | Window opening dimensions |
| Window | X, Y Position | Window placement on the wall |
| Room | Ceiling Height | Room height |
| Room | Window Wall from Back | Gap between false wall and back wall |
| Room | Window Wall Opacity | Transparency of the false wall (for visualization) |
| Room | Room Light Level | Ambient light affecting wall colors |
| Projected Image | Width, Height | Size of the projected space scene |
| Projected Image | Vertical Offset | Shift the image up or down |
| Visualization | Fixed POV Camera | Toggle parallax demonstration mode |

## How It Works

The simulator calculates a view frustum from the viewer's eye position through the window corners to the back wall. This shows exactly what portion of the projected image is visible from any position in the room.

In "Fixed POV Camera" mode, the right panel stays centered on the window while the content shifts based on viewer position—demonstrating the parallax effect that makes the window feel real.

## Tech Stack

- React + TypeScript
- Three.js via react-three-fiber
- Leva for controls
- Vite

## License

MIT
