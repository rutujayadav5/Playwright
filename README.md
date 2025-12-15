# 🎭 Playwright Automation Portfolio

A **professional Playwright automation portfolio** showcasing hands-on experience with **end-to-end testing, automation best practices, and modern QA workflows**. This repository is designed for **learning, demonstration, and GitHub portfolio review**.

---

## 🚀 Tech Stack

* **Playwright** (End-to-End Automation)
* **TypeScript**
* **Node.js**

---

## 📌 What This Project Demonstrates

* Writing **reliable end-to-end tests** using Playwright
* Using **best-practice locators** (`getByRole`, `getByLabel`)
* Handling **navigation, waits, and assertions**
* Executing tests in **headless and headed modes**
* Generating **HTML reports, screenshots, and traces**
* Following **clean, maintainable test structure**

---

## 📁 Project Structure

```
.
├── tests/                 # Playwright test cases (*.spec.ts)
├── playwright.config.ts   # Playwright configuration
├── package.json
└── README.md
```

---

## ✅ Prerequisites

* Node.js (v18+ recommended)
* npm

---

## ⚙️ Setup Instructions

Clone the repository:

```bash
git clone <your-repo-url>
cd playwright-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## ▶️ Running Tests

Run all tests (headless – default):

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/wikipedia-search.spec.ts
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

---

## 📊 Test Reports

After test execution, open the HTML report:

```bash
npx playwright show-report
```

The report includes:

* Pass/Fail status
* Execution time
* Screenshots on failure
* Trace viewer for debugging

---

## 📸 Screenshots & Traces

* Screenshots are captured **automatically on test failure**
* Traces can be enabled using:

```bash
npx playwright test --trace on
```

---

## 🧪 Sample Test Scenarios

* Page load validation (Example.com)
* Wikipedia search and navigation tests
* End-to-end search result verification

---

## 🧠 Best Practices Followed

* Auto-waiting using Playwright locators
* Stable, accessibility-based selectors
* Clean and readable test code
* Portfolio-ready documentation

---

## 👩‍💻 Author

**Rutuja Yadav**
Senior QA / Automation Engineer

---

⭐ *If you find this project useful, feel free to star the repository!*
