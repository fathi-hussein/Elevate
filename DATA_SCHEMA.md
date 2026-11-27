# Data Schema — Elevate

## Overview

Elevate stores its learning resource data in:

`public/data/resources.json`

The file contains an array of resource objects. Each object represents one learning opportunity or educational resource.

## Data Structure

Each resource follows this structure:

```json
{
  "id": 1,
  "name": "Example Resource",
  "description": "A short description of the learning resource.",
  "category": "Web Development",
  "difficulty": "Beginner",
  "pricing": "Free",
  "type": "Course",
  "link": "https://example.com"
}
```

## Field Descriptions

- `id` — Number used as a unique identifier for each resource.
- `name` — String containing the resource name.
- `description` — String providing a short explanation of the resource.
- `category` — String identifying the learning category.
- `difficulty` — String indicating the difficulty level.
- `pricing` — String indicating whether the resource is free or paid.
- `type` — String identifying the resource format, such as a course, tutorial, documentation, or bootcamp.
- `link` — String containing the URL where users can find the resource.

## Data Requirements

- Every resource should have a unique ID.
- Names, descriptions, categories, difficulty levels, pricing, and types should use strings.
- Each resource should have a valid link.
- Category, difficulty, pricing, and type values should use consistent naming.
- The application should handle missing information safely rather than assuming every field is present.

## Data Sources and Credits

The resource entries reference the following learning platforms and providers:

1. React — https://react.dev
2. MDN Web Docs — https://developer.mozilla.org
3. Coursera — https://www.coursera.org
4. TryHackMe — https://tryhackme.com
5. fast.ai — https://www.fast.ai
6. DeepLearning.AI — https://www.deeplearning.ai
7. Kaggle — https://www.kaggle.com
8. Google Data Analytics — https://grow.google/data-analytics
9. Refactoring UI — https://refactoringui.com
10. GitHub — https://github.com

The descriptions are concise summaries included in the project's resource records. The URLs serve as destination links for users to explore the resources.

## Data Handling

The application retrieves the JSON file using the Fetch API and processes the response before displaying the resources.

It also handles empty data, failed requests, and missing fields to reduce the risk of runtime errors.