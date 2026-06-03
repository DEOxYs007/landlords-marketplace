# LandLords – Direct Owner-to-Buyer Property Marketplace

![LandLords Project Cover](assets/linkedin/02_LandLords_01_cover.png)

## Overview

**LandLords** is an in-progress frontend project for a Gujarat-focused land/property marketplace. The goal is to help landowners list land and help buyers connect directly with owners without heavy broker commission.

This repository is prepared as a **QA portfolio project**. It shows frontend UI work, user flow understanding, manual testing practice, bug reporting, responsive testing, and basic automation testing with Playwright.

> Status: Frontend/demo stage. Authentication, database, real listing management, and production backend are planned for future development.

## Main Pages

- `index.html` – Homepage with hero section, search card, trust line, how-it-works section, and marketplace overview
- `login.html` – User login/demo OTP flow
- `signup.html` – User signup/demo OTP flow
- `admin-login.html` – Admin login UI
- `admin-dashboard.html` – Admin dashboard UI
- `styles.css` – Homepage styling
- `auth.css` – Login/signup styling
- `admin.css` – Admin styling
- `auth.js` – Demo OTP interaction logic

## QA / Testing Work Demonstrated

- Tested buyer, owner/seller, and admin user flows.
- Checked signup, login, listing discovery, search, filters, forms, and admin screens.
- Prepared manual test cases for key pages and actions.
- Documented sample bug reports with severity, priority, reproduction steps, expected result, and actual result.
- Checked UI behavior, navigation, empty fields, invalid inputs, and demo OTP flow.
- Practiced responsive testing for desktop and mobile layouts.
- Added optional Playwright smoke tests for homepage, login, signup, and admin login screens.

## QA Evidence

### UI Testing Dashboard

![LandLords UI Testing Dashboard](assets/linkedin/02_LandLords_02_ui_testing_dashboard.png)

### Bug Report Sample

![LandLords Bug Report Sample](assets/linkedin/02_LandLords_03_bug_report_sample.png)

More QA documents are available inside the [`docs`](docs/) folder.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Responsive Web Design
- GitHub
- Playwright basics for optional UI smoke testing

## Folder Structure

```text
landlords-marketplace/
│
├── index.html
├── login.html
├── signup.html
├── admin-login.html
├── admin-dashboard.html
├── styles.css
├── auth.css
├── admin.css
├── auth.js
│
├── images/
│   └── gujarat-farmer-land.jpg
│
├── assets/
│   └── linkedin/
│       ├── 02_LandLords_01_cover.png
│       ├── 02_LandLords_02_ui_testing_dashboard.png
│       └── 02_LandLords_03_bug_report_sample.png
│
├── docs/
│   ├── test-plan.md
│   ├── test-cases.md
│   ├── bug-reports.md
│   ├── regression-checklist.md
│   ├── project-status.md
│   └── linkedin-project-description.md
│
└── tests/
    └── landlords-ui.spec.js
```

## How to Run Locally

Option 1: open directly:

```text
Open index.html in your browser.
```

Option 2: run a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Optional Playwright Test Run

Install dependencies:

```bash
npm install
npx playwright install
```

Run tests:

```bash
npm test
```

## Suggested GitHub Repository Details

**Repository name**

```text
landlords-marketplace
```

**Repository description**

```text
Gujarat-focused land/property marketplace frontend and QA testing portfolio project.
```

**Topics**

```text
qa-testing
manual-testing
frontend
html
css
javascript
playwright
responsive-design
bug-reporting
portfolio-project
```

## LinkedIn Project Description

A ready-to-paste LinkedIn project description is available here:

[`docs/linkedin-project-description.md`](docs/linkedin-project-description.md)

## Security / Privacy Note

This repository does not include real user data, real authentication keys, database credentials, or private environment files.
