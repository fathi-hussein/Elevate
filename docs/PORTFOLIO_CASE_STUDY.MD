# Elevate: Building a Better Starting Point for Technology Learners

## The Problem

When I first started learning web development, finding the right learning resources was one of my biggest challenges. I started with a course that was around 15 years old, much of whose content was outdated. Finding relevant, up-to-date courses and knowing which resources were worth my time was difficult.

That experience inspired me to build Elevate: a learning resource discovery platform designed to make finding educational opportunities easier, particularly for beginners and students in Kenya.

My goal was to create something I would have genuinely benefited from when I was starting out.

## My Approach

I built Elevate using React, JavaScript, and Vite. Resource information is stored in a JSON dataset and retrieved using the Fetch API.

I organised resources into technology categories and expanded the catalogue to include courses, bootcamps, internships, and scholarships. I implemented keyword search and combined filters for category, difficulty, pricing, and opportunity type, allowing learners to narrow down resources based on their needs.

I also introduced a My Learning workspace where users can save resources, track their progress, write personal study notes, and monitor weekly study goals. I used localStorage to preserve their information between sessions without requiring a backend.

Another addition was dark mode, with saved theme preferences and system preference fallback.

## Challenges and Problem-Solving

One of my biggest challenges was testing error handling. It was my first time implementing it, and because the application was already functioning, I had to deliberately break things to test whether it could recover.

I renamed the JSON data file, removed information from individual resource entries, and experimented with setTimeout to slow down responses and observe loading states. This helped me test failed requests, missing information, and retry behaviour rather than assuming everything would always work.

I also struggled with responsive header layouts and dark mode. At one point, the theme toggle button worked, but the rest of the interface did not respond correctly to the theme change. Resolving these issues taught me to look beyond whether an individual control works and consider how changes affect the entire application.

## Results and Evidence

Elevate now combines resource discovery with personal learning organisation. I tested its functionality, responsive layouts at 360px, 768px, and 1440px, and browser compatibility in Chrome and Edge. I also performed manual keyboard accessibility checks.

ESLint completed without errors, and the production build succeeded.

## A Bigger Student Ecosystem

Elevate is also part of a wider collection of companion applications built around a student's learning journey:

- **Pathfinder:** Helps learners explore technology careers, understand different paths, and discover the skills they need.
- **Elevate:** Helps them find relevant courses and educational opportunities.
- **Study Buddy:** Provides AI-assisted question-and-answer support when they get stuck.
- **Focus Board:** Helps them organise tasks and remain consistent.

The idea is to connect four stages of a student's journey: deciding what to pursue, finding where to learn, getting help when stuck, and staying consistent.

I would have appreciated having this collection when I started. I hope it can make that journey easier and more affordable for other learners, particularly fellow Kenyans.

## What I Learned

This project strengthened my understanding of React, data fetching, error handling, browser storage, responsive design, and testing. It also taught me that a working application is not necessarily a reliable application.

I used AI tools to assist with problem-solving, exploring implementation approaches, and refining parts of the documentation. I reviewed, adapted, and tested the resulting work, and I remain responsible for understanding and explaining the code in my project.

Most importantly, I built something that solves a problem I personally experienced and would actually use myself.