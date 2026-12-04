# Elevate

Elevate is a learning resource discovery platform designed to help beginners and learners explore educational opportunities in technology. It brings learning resources into one place and makes them easier to discover through search, categories, and filters.

**Live Demo:** https://fathi-hussein.github.io/Elevate/

**Repository:** https://github.com/fathi-hussein/Elevate

## Project Overview

Finding relevant learning resources can be overwhelming, especially for beginners who are unsure where to start or which opportunities match their current skill level.

Elevate addresses this by organising learning resources into a searchable directory. Users can explore opportunities based on their interests, difficulty level, and pricing.

## Features

- Browse learning resources from different categories.
- Search resources using keywords.
- Filter resources by category, difficulty, and pricing.
- Load resource data from a JSON file using the Fetch API.
- Display loading, empty, and error states.
- Retry loading resources when a request fails.
- Handle missing resource information gracefully.
- Navigate between Home, Explore, and About pages.

## Pages

- **Home:** Introduces Elevate and guides users towards exploring resources.
- **Explore:** Displays learning resources with search and filtering functionality.
- **About:** Explains the platform's purpose.

## Technology Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite
- JSON
- Fetch API
- React Router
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

2. Navigate to the project directory:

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

## Quality Checks

Run the following commands before committing changes:

```bash
npm run lint
npm run build
```

- `npm run lint` checks the code for linting issues.
- `npm run build` generates the production build.

## Testing and Quality Assurance

The application has undergone manual testing covering:

### Functional Testing
- Resource loading.
- Search functionality.
- Individual and combined filters.
- Clearing search and filters.
- Empty search results.
- Loading, empty, and error states.
- Retry functionality after a failed resource request.

### Responsive Testing
The application was checked at the following viewport widths:

- Mobile: 360px
- Tablet: 768px
- Desktop: 1440px

### Cross-Browser Testing
- Google Chrome
- Microsoft Edge

### Accessibility Testing
- Keyboard navigation using Tab.
- Activating links and buttons using the keyboard.
- Navigating form controls using keyboard input.
- Checking visible keyboard focus indicators.

### Build and Code Quality
- ESLint completed without errors.
- Production build completed successfully.

See [Week 5 Testing Documentation](./docs/week-5-testing.md) for detailed test cases and results.

## Deployment

Elevate is deployed using GitHub Pages.

**Live application:** https://fathi-hussein.github.io/Elevate/

## Project Structure

```text
Elevate/
├── public/
│   └── data/
│       └── resources.json
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   └── pages/
├── docs/
├── index.html
├── package.json
└── README.md
```

## Project Status

**Week 5 — Testing and Quality Assurance**

The project has progressed from implementing resource discovery and data fetching to testing functionality, responsive layouts, browser compatibility, keyboard accessibility, and production readiness.

## Author

Fathi Hussein