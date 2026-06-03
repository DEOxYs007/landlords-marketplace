# LandLords QA Test Plan

## Objective

Validate the LandLords frontend demo from a QA fresher perspective and document key user flows, UI behavior, responsive design, and error-handling scenarios.

## Scope

### In Scope

- Homepage UI and navigation
- Login demo OTP flow
- Signup demo OTP flow
- Admin login screen
- Admin dashboard layout
- Form validation behavior
- Responsive layout checks
- Basic Playwright smoke testing

### Out of Scope

- Real OTP delivery
- Real database validation
- Real payment flow
- Production admin authentication
- Backend API validation

## Test Types

- Functional testing
- UI testing
- Smoke testing
- Regression testing
- Negative testing
- Responsive testing
- Exploratory testing
- Basic automation smoke testing

## Browsers / Devices Considered

- Chrome desktop
- Edge desktop
- Mobile responsive view using Chrome DevTools
- Optional Playwright Chromium run

## Test Data

| Field | Sample Data |
|---|---|
| Name | Test User |
| Email | test@example.com |
| Mobile | 9876543210 |
| OTP | 123456 |
| Admin Email | admin@landlords.in |

## Risks / Notes

- The current project is frontend/demo stage.
- OTP and authentication are demo-only.
- Real API, database, user roles, and listing moderation will need deeper testing after backend integration.
