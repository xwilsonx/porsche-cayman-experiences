# Feature: Image Gallery Lightbox

## Objective
Allow users to click on section images to open them in a full-screen, immersive lightbox overlay with smooth transitions.

## Requirements
1. **Click-to-Expand**: Each section image becomes clickable, opening a lightbox overlay.
2. **Smooth Transition**: Use Framer Motion `layoutId` for a seamless expand animation.
3. **Overlay Controls**: Close button, click-outside-to-close, and Escape key support.
4. **Image Details**: Show section title and subtitle within the lightbox.
5. **No CDN Dependencies**: Fully self-contained using existing project assets.

## Stories
- **story.gallery-lightbox**: Create the Lightbox overlay component.
- **story.gallery-infoSection**: Update InfoSection to trigger the lightbox on image click.
