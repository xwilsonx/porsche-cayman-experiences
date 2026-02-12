# Feature: Keyboard Navigation & Accessibility

## Objective
Enable power users and accessibility-minded visitors to navigate the experience using keyboard shortcuts. Addresses **Known Limitation #2** (Limited Interactivity).

## Requirements
1. **Arrow Key Section Navigation**: `↑`/`↓` or `J`/`K` to move between sections
2. **Number Keys**: `1–7` to jump directly to content sections
3. **Home/End**: Jump to Hero / Footer
4. **Escape**: Close any open overlay (Configurator, Lightbox)
5. **Visual Focus Indicators**: Show a subtle glow on focused interactive elements
6. **Reduced Motion**: Respect `prefers-reduced-motion` media query

## Stories
- **story.keyboard-nav**: Implement key listeners and scroll-to-section logic
- **story.focus-indicators**: Add visible focus styles for all interactive elements
- **story.reduced-motion**: Add media query support for animations
