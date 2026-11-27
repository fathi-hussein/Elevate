# Week 4 — Data Fetching & Testing Report

**Project:** Elevate  
**Assignment:** Week 4 — Connect Data and Handle Failures  
**Date:** 27 November 2026

## 1. Overview

This week, the Elevate platform was updated to fetch learning resources from a JSON file instead of relying on a statically imported data array.

The implementation uses JavaScript's Fetch API, async/await, and React's useEffect to retrieve and display resources.

The application also handles different data states to keep the interface usable when data is loading, unavailable, empty, or incomplete.

## 2. Data Source and Structure

**Data file:** `public/data/resources.json`

Each resource contains the following fields:

- `id` — A unique identifier for the resource.
- `name` — The resource name.
- `description` — A short description.
- `category` — The learning category.
- `difficulty` — The difficulty level.
- `pricing` — Whether the resource is free or paid.

**Data sources and credits:** [Add the sources used for the resource information here.]

## 3. Data-State Testing

The following scenarios were tested to check how the application handles different data conditions.

### Test 1: Normal Data

- **Expected:** Resources should load and display correctly.
- **Result:** Resources loaded and displayed successfully.
- **Status:** Passed.

### Test 2: Empty List

- **Expected:** An empty-state message should appear when the JSON array contains no records.
- **Result:** The empty-state message appeared correctly.
- **Status:** Passed.

### Test 3: Missing Field

- **Expected:** The application should continue working without crashing if a resource is missing a field.
- **Result:** The application handled the missing field without crashing.
- **Status:** Passed.

### Test 4: Failed Request

- **Expected:** An error message should appear when the data request fails.
- **Result:** The error state appeared correctly.
- **Status:** Passed.

## 4. Regression Checks

I also checked the existing features to make sure they continued working after changing how the data was loaded.

- **Keyword search:** Returned matching resources correctly.
- **Category filtering:** Filtered resources by the selected category.
- **Difficulty filtering:** Filtered resources by difficulty level.
- **Pricing filtering:** Filtered resources by free or paid status.
- **Reset filters:** Cleared the selected filters correctly.

All the checks above passed.

## 5. Loading and Error Handling

The application now provides different interface states depending on the data request:

- **Loading:** Displays a loading indicator while resources are being fetched.
- **Success:** Displays the retrieved resources.
- **Empty:** Displays an appropriate message when there are no resources.
- **Error:** Displays an error message when the request fails.

Optional chaining is also used when accessing certain resource properties to prevent errors when fields are missing.

## 6. Challenges and Solutions

**GitHub Pages data path:** The initial request returned a 404 error because the deployed application uses a project-specific base path. I corrected the fetch URL to match the `/Elevate/` deployment path.

**Filtering after fetching:** The filtered results were not updating correctly because `resourcesData` was missing from the `useMemo` dependency array. Adding it ensured the filtering logic recalculates when the fetched data changes.

## 7. Tools and Technologies

- React
- JavaScript
- Fetch API
- JSON
- Git and GitHub
- GitHub Pages
- Browser Developer Tools

**AI assistance:** AI tools were used for guidance and debugging. Implementation decisions, testing, and understanding the code were part of my own work.

## 8. Remaining Improvements

- Add a retry action to the error state.
- Continue improving error feedback and data validation.

## 9. Project Links

**GitHub Repository:** https://github.com/fathi-hussein/Elevate

**Live Project:** https://fathi-hussein.github.io/Elevate/