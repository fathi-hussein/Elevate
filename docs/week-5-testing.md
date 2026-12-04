# Week 5 — Testing and Quality Assurance

## 1. Overview

This document records the testing and quality assurance activities carried out on Elevate during Week 5.

The objective was to verify that the application works as expected, handles different data states, remains usable across screen sizes and browsers, and supports keyboard navigation.

## 2. Functional Testing

The main application features were tested manually to verify their expected behaviour.

| Test Case | Expected Result | Status |
|---|---|---|
| Load the Explore page | Resources are displayed successfully | Passed |
| Search by keyword | Matching resources are displayed | Passed |
| Apply a category filter | Only resources from the selected category appear | Passed |
| Apply a difficulty filter | Resources matching the selected difficulty appear | Passed |
| Apply a pricing filter | Resources matching the selected pricing option appear | Passed |
| Combine multiple filters | Results match all active filters | Passed |
| Clear search and filters | The resource list returns to its unfiltered state | Passed |
| Search with no matching results | An appropriate empty state is displayed | Passed |
| Load the application | Loading state is displayed while resources are being retrieved | Passed |
| Fail to retrieve resources | An error message is displayed | Passed |
| Retry after a failed request | The application attempts to retrieve resources again | Passed |

## 3. Responsive Testing

The application was checked at different viewport widths to verify that its layout and components remain usable across screen sizes.

| Device Category | Viewport Width | Result |
|---|---:|---|
| Mobile | 360px | Passed |
| Tablet | 768px | Passed |
| Desktop | 1440px | Passed |

The following were checked:

- Page layout and content alignment.
- Navigation usability.
- Resource card layout.
- Text readability.
- Horizontal overflow.
- Spacing and component positioning.

No layout or usability issues were observed during these checks.

## 4. Cross-Browser Testing

The application was tested in two desktop browsers.

| Browser | Result |
|---|---|
| Google Chrome | Passed |
| Microsoft Edge | Passed |

The main pages, navigation, search, filters, and resource loading were checked in both browsers.

No visible browser-specific issues were observed.

## 5. Keyboard Accessibility Testing

Keyboard-only navigation was tested to verify that users can interact with the application without relying on a mouse.

The following were checked:

- Moving between interactive elements using the Tab key.
- Activating navigation links using Enter.
- Accessing search and filter controls using the keyboard.
- Changing select options using the arrow keys.
- Activating buttons using Enter.
- Visibility of keyboard focus indicators.

All tested controls were reachable and operable using the keyboard.

## 6. Error Handling and Data Scenarios

The application was checked against different resource-loading scenarios.

## 6. Error Handling and Data Scenarios

The application was tested against different resource-loading scenarios:

- **Successful JSON request:** Resources are displayed successfully.  
  Status: Passed.

- **Empty resource data:** An appropriate empty state is displayed.  
  Status: Passed.

- **Missing resource information:** The application handles incomplete resource information without crashing.  
  Status: Passed.

- **Failed resource request:** An error message is displayed when the request fails.  
  Status: Passed.

- **Retry after failure:** The application triggers a new resource-loading attempt when the Retry button is clicked.  
  Status: Passed.

## 7. Code Quality and Production Build

The following commands were executed successfully:

**ESLint**

```bash
npm run lint
```

Result: Completed without lint errors.

**Production Build**

```bash
npm run build
```

Result: Production build completed successfully.

A bundle-size warning was reported because the generated JavaScript chunk exceeded 500 kB after minification. The build itself succeeded.

## 8. Summary

Week 5 testing confirmed that the main Elevate features function as expected across the tested screen sizes and browsers.

Functional behaviour, resource loading, error handling, retry functionality, keyboard navigation, and production build generation were checked successfully.

The application is ready for the next stage of review, with bundle-size optimisation remaining a potential improvement.