# Elevate

Elevate is a learning resource discovery platform designed to help beginners and learners explore educational opportunities in technology. It brings learning resources into one place and makes them easier to discover through categories, keyword search, and multi-criteria filters.

**Live Demo:** https://fathi-hussein.github.io/Elevate/

**Repository:** https://github.com/fathi-hussein/Elevate

## Project Overview

Finding relevant learning resources can be overwhelming, especially for beginners who are unsure where to start or which opportunities match their current skill level.

Elevate addresses this by organising educational resources and opportunities into a searchable directory. Learners can discover resources, narrow their options using filters, and organise their personal learning progress.

## Features

### Resource Discovery
- Browse an expanded collection of learning resources across technology categories.
- Explore courses, bootcamps, internships, and scholarships.
- Search by keywords across resource titles, descriptions, categories, and providers.
- Filter by category, difficulty, pricing, and opportunity type.
- Combine filters and reset them when needed.

### Personal Learning Workspace
- Save resources for later.
- Track learning status: Not Started, In Progress, and Completed.
- Add personal study notes to saved resources.
- Track weekly study hours against a personal goal.
- Log additional study time and reset weekly tracking.

### Dark Mode
- Switch between light and dark themes.
- Save theme preferences using localStorage.
- Use system theme preferences as a fallback.
- Apply a consistent custom dark colour palette throughout the application.

### Reliability and User Experience
- Load resource information from a JSON file using the Fetch API.
- Display loading, empty, and error states.
- Retry resource loading after a failed request.
- Handle missing resource information gracefully.
- Provide responsive layouts and keyboard-accessible controls.

### About and Companion Applications
The About page introduces Elevate's purpose and provides navigation to its companion applications:

- **Pathfinder:** Career exploration.
- **Study Buddy:** AI-assisted question and answer support.
- **Focus Board:** Daily focus and consistency.

## Pages

- **Home:** Introduces Elevate and guides learners towards available resources.
- **Explore:** Provides resource discovery, search, categories, and filters.
- **My Learning:** Allows learners to organise saved resources and track progress.
- **About:** Explains the platform and introduces its companion applications.

## Technology Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite
- JSON
- Fetch API
- React Router
- Lucide React
- Browser localStorage
- Git and GitHub

## Getting Started

### Prerequisites
- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/fathi-hussein/Elevate.git
   ```

2. Navigate into the project:

   ```bash
   cd Elevate
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

Run the following commands:

```bash
npm run lint
npm run build
```

The production build is generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Data Sources and Storage

### Resource Data

Learning resources are stored in a JSON file located in the public data directory and retrieved through the Fetch API.

The application uses this data to populate resource listings, categories, and filtering functionality.

### Browser Storage

Elevate uses localStorage to preserve user preferences and learning information:

- `elevate_theme_v1`: Theme preference.
- `elevate_my_learning_v1`: Saved learning resources and associated progress information.
- `elevate_weekly_goal_v1`: Weekly study goal and tracking information.

This storage is browser-specific and does not provide account-based synchronisation.

## Testing and Quality Assurance

Testing has covered:

### Functional Testing
- Resource loading and missing information.
- Keyword search.
- Individual and combined filters.
- Filter reset functionality.
- Empty search results.
- Loading, error, and empty states.
- Retry after a failed request.
- Theme switching and persistence.
- Saving resources and updating learning status.
- Study notes and weekly goal tracking.

### Responsive Testing
- Mobile: 360px.
- Tablet: 768px.
- Desktop: 1440px.

### Cross-Browser Testing
- Google Chrome.
- Microsoft Edge.

### Accessibility Testing
- Keyboard navigation using Tab.
- Keyboard activation of links and buttons.
- Keyboard navigation through form controls.
- Visible keyboard focus indicators.

### Code Quality
- ESLint.
- Production build verification.

See the documentation in `docs/` for detailed testing records and final verification results.

## Known Limitations

- Learning progress and theme preferences are stored locally in the browser.
- Learning data is not synchronised across devices or user accounts.
- Resource information depends on the locally maintained JSON dataset.
- External resources and companion applications depend on their respective websites and services being available.
- The platform does not currently provide user authentication or a centralised backend.

## Project Structure

The main project directories include:

```text
Elevate/
├── public/
│   └── data/
│       └── resources.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
|   ├── context/
|   ├── App.jsx
|   ├── index.css
|   ├── main.jsx
│   └── pages/
├── docs/
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

See the repository for the complete source structure.

## Deployment

Elevate is deployed using GitHub Pages.

**Live application:** https://fathi-hussein.github.io/Elevate/

## Project Status

Final handover preparation — December 2026.

The project has progressed from a learning resource directory into a platform combining resource discovery, personal learning organisation, and companion learning tools.

## Author

Fathi Hussein

## Acknowledgements and Asset Credits

Third-party assets, icons, and external resources should be credited to their respective creators and original sources. See the relevant asset references in the project where applicable.