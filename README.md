# QA Manual and Automation Testing for First-Rate Moving & Storage

---

## Project Overview

This project is a complete Manual and Automation QA testing project for **First-Rate Moving & Storage**, a web application used to get moving quotes in the New Jersey area. The main goal was to create a strong testing plan to find bugs early, check form fields, and make sure the application works perfectly for users on both computers and mobile phones.

**The Project Folder:** [https://drive.google.com/drive/folders/1tDqSGB1lDhu6SV1oP9xVLL85HIROQ-th?usp=drive_link]
**First Rate website** [https://firstratemove.com]


---

## Manual Testing

### Types of Testing Performed
* **UI & Visual Testing:** Checked layouts, and logos to make sure everything looks correct and matches the requirements.
* **Exploratory Testing:** Searched for bugs by trying unusual user actions, like clicking the back button during a form submission or checking form inputs after an interruption.
* **Accessibility Audits:** Tested form navigation using only the keyboard (Tab key) to ensure fields like Name, Email, and Phone follow a logical order.
* **Mobile Testing:** Tested the app directly on phone viewports to verify that mobile features work properly and layout.

### Tools Used
* **Google Docs:** Used to write and organize the Test Plan and Requirements documents and google sheets for Test Case documentation.
* **Bruno Client:** Used to manually test API endpoints and verify backend database responses.
* **Browser DevTools:** Used to inspect elements, check mobile screen sizes, and test keyboard navigation.

---

## Automation Testing

### Types of Testing Performed
* **Functional Automation:** Wrote automated scripts to test the main quote submission form from start to finish.
* **Data-Driven Testing (DDT):** Created a script that automatically tests the moving form with 50 different customer scenarios (local moves, long-distance moves, different cities, etc.) using data from a JSON file.
* **Regression Testing:** Ran automated tests in "headless" mode across multiple browsers (Chrome, Firefox, Edge) to make sure new updates don't break existing features.
* **Load & Stress Testing:** Simulated heavy traffic on the application to ensure the servers do not crash when many users submit forms at the exact same time.

### Tools & Frameworks Used
* **Playwright:** The core framework used to write and run automated browser tests.
* **JavaScript:** The programming language used to write all the test automation scripts.
* **Bruno:** Used to write automated tests that check backend API status codes and responses.
* **Apache JMeter:** Used to simulate 50 users at the same time to test application performance under heavy load.
* **VS Code:** The code editor used to write and manage all test scripts.
* **Git Bash & GitHub:** Used to track code changes, manage project history, and save the automation files online.
