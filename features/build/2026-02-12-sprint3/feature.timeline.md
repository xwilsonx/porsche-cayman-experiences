# Feature: Animated Heritage Timeline

## Objective
Replace the static History section content with a visually rich, horizontal scrolling timeline showing the Cayman's evolution from the original 987 to the GT4.

## Requirements
1. **Horizontal Timeline**: A scrollable timeline with milestones
2. **Milestones**: Key moments (987 launch, 981 refresh, GT4 debut, etc.)
3. **Scroll-triggered Reveal**: Each milestone animates in as it enters view
4. **Visual Design**: Thin line with year markers, expanding cards per milestone
5. **No External Dependencies**: Uses Framer Motion + CSS only

## Stories
- **story.timeline-data**: Define milestone data in constants
- **story.timeline-component**: Build the horizontal timeline component
- **story.timeline-integration**: Replace/augment the History section
