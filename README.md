# Elevate

Elevate is a learning resource platform designed to help learners discover educational resources and online learning opportunities.

## Project Overview

Finding suitable learning resources can be challenging, especially for beginners who may not know where to start.

Elevate aims to make learning opportunities easier to discover by organising resources into categories and providing filtering and search functionality.

## Features

- Browse learning resources.
- Search resources by keyword.
- Filter resources by category, difficulty, and pricing.
- Fetch resource data from a JSON file.
- Display loading, empty, and error states.
- Handle missing resource information without crashing.

## Pages

- **Home:** Introduction to the platform.
- **Explore:** Browse, search, and filter learning resources.
- **About:** Information about the platform and its purpose.

## Technology Stack

- React
- JavaScript
- HTML5
- CSS3
- JSON
- Fetch API
- Git and GitHub

## Project Structure

```text
Elevate/
├── public/
│   └── data/
│       └── resources.json
├── src/
|   ├── assets/
│   ├── components/
│   ├── data/
|   └── pages/
|   
├── index.html
├── package.json
├── README.md
└── TESTING.md
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/fathi-hussein/Elevate.git
   ```

2. Navigate into the project directory:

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

5. Open the local URL provided in your terminal.

## Testing

The application has been tested with different data scenarios, including:

- Normal data loading.
- Empty data.
- Missing resource fields.
- Failed data requests.

Search and filtering functionality were also checked.

See [TESTING.md](./TESTING.md) for the testing details and results.

## Project Status

**Week 4 — Data Fetching and Error Handling**

The application now retrieves learning resources from a JSON file and handles different data states.

## Live Demo

https://fathi-hussein.github.io/Elevate/

## Repository

https://github.com/fathi-hussein/Elevate

## Author

Fathi Hussein