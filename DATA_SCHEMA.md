# Data Schema — Elevate

## Overview

Elevate stores its learning resource data in a JSON file located at:

`public/data/resources.json`

The file contains an array of learning resource objects. Each object represents one learning opportunity or educational resource.

## Data Structure

Each resource follows this structure:

```json
{
  "id": 1,
  "name": "Example Resource",
  "description": "A short description of the learning resource.",
  "category": "Web Development",
  "difficulty": "Beginner",
  "pricing": "Free"
}
```

## Field Descriptions

| Field | Data Type | Description |
|---|---|---|
| `id` | Number | Unique identifier for each resource. |
| `name` | String | Name of the learning resource. |
| `description` | String | Brief explanation of the resource. |
| `category` | String | Learning category the resource belongs to. |
| `difficulty` | String | Indicates the resource's difficulty level. |
| `pricing` | String | Indicates whether the resource is free or paid. |

## Data Requirements

- Every resource should have a unique ID.
- Resource names should be provided as strings.
- Categories should use consistent naming.
- Difficulty values should match the levels supported by the application.
- Pricing values should match the application's filtering options.
- Missing optional information should be handled safely by the application.

## Data Source

The records are stored locally in `public/data/resources.json`.

**Source credits:** [Add the original sources used to obtain the resource information.]

## Data Handling

The application retrieves the JSON file using the Fetch API and processes the response before displaying the resources.

It also handles empty responses, failed requests, and missing fields to reduce the risk of runtime errors.