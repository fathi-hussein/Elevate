# Week 5 — Defect Log

## 1. Overview

This document records defects and issues identified during the Week 5 testing and quality assurance process for Elevate.

Issues were reviewed based on their potential impact on application functionality, usability, and reliability.

## 2. Defect Summary

No confirmed application-breaking defects were recorded during the completed Week 5 manual checks.

The following improvement was implemented during the testing process:



### Issue: Missing Retry Functionality

- **Description:** Users encountering a failed resource request had no direct way to retry loading resources.
- **Resolution:** Added a Retry button and updated the resource-loading logic.
- **Status:** Fixed.

## 3. Build Warning

**Issue:** Large JavaScript bundle.

**Observation:** The production build reported that the generated JavaScript chunk exceeded the recommended 500 kB size after minification.

**Impact:** A larger JavaScript bundle may affect initial loading performance, particularly on slower connections.

**Current status:** Build succeeds, but bundle-size optimisation remains a potential improvement.

**Recommended action:** Review opportunities for code splitting and lazy loading.

## 4. Testing Observations

The following checks were completed without observed failures:

- Resource loading.
- Search and filtering.
- Empty and error states.
- Retry functionality.
- Responsive layouts.
- Chrome and Edge compatibility.
- Keyboard navigation.
- ESLint validation.
- Production build generation.

## 5. Outstanding Validation

Real-user testing has not yet been completed. The simulated persona evaluations are documented separately in `week-5-user-testing.md`.

Additional feedback from real users may reveal usability issues that were not identified during the current testing process.

## 6. Conclusion

The issues identified during Week 5 were reviewed and documented.

The retry functionality was implemented successfully. The production build warning remains an optimisation opportunity rather than a build failure.

Further usability validation and performance optimisation can be considered in subsequent development work.