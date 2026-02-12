# Feature: Interactive Performance Dashboard

## Objective
Replace the static specs table with an interactive, visually engaging dashboard where users can compare performance metrics between Cayman, Cayman S, and Cayman GT4 using animated charts and cards.

## Requirements
1. **Animated Stat Cards**: Key stats (e.g., 0-100 km/h, Top Speed, Power) displayed as animated number counters.
2. **Visual Comparison**: Use horizontal bar charts to visually compare metrics across the three models.
3. **Scroll-triggered Animation**: Stats animate into view when the section enters the viewport.
4. **No External Dependencies**: Use CSS and Framer Motion only (no chart library CDN needed).

## Stories
- **story.perfDash-statCards**: Create animated stat card components.
- **story.perfDash-barCharts**: Create horizontal bar comparison chart components.
- **story.perfDash-integration**: Replace or augment the SpecsTable with the new dashboard.
