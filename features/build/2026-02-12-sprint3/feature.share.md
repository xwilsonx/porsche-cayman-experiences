# Feature: Build Summary & Share Card

## Objective
Let users see a summary of their configured Cayman (selected color) and generate a shareable visual card. Addresses **Known Limitation #4** (No Personalization).

## Requirements
1. **Summary Panel**: Show selected color, car name, and key specs in a styled card
2. **Share Card**: Generate a visually beautiful card with the configuration details
3. **Copy to Clipboard**: One-click copy of the card content or a share URL
4. **Trigger**: Accessible from a "Share My Build" button in the Configurator panel
5. **No Backend**: Encode build state in URL parameters (e.g., `?color=miami-blue`)

## Stories
- **story.build-summary**: Create the BuildSummary component with config details
- **story.share-url**: Encode/decode color selection in URL query params
- **story.share-card**: Create the styled share card overlay
