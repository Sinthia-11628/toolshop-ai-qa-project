# Toolshop QA Project — Copilot Instructions

## 1. Project Overview
This repository contains an AI-assisted Quality Assurance project for the Toolshop web application.

Application: Toolshop  
Application URL: https://practicesoftwaretesting.com/  
API documentation: https://api.practicesoftwaretesting.com/docs/api-docs.json

The project focuses on requirements analysis, test planning, API and UI testing, Playwright automation, defect reporting, and traceability.

## 2. Technology Stack
- Programming language: JavaScript
- Test automation framework: Playwright
- Runtime: Node.js
- Version control: Git and GitHub
- Development environment: Visual Studio Code
- AI assistant: GitHub Copilot

## 3. QA Principles
- Follow a requirements-based testing approach.
- Maintain traceability between requirements, test scenarios, test cases, and automated tests.
- Cover positive, negative, boundary, and validation scenarios.
- Prioritize tests using P1, P2, and P3.
- Write clear, maintainable, and independent test cases.
- Use stable locators and reliable assertions.
- Avoid unnecessary fixed waits.
- Never weaken an assertion just to make a test pass.

## 4. Application and API Accuracy
- Use the actual Toolshop application and its official API documentation as sources.
- Never invent API endpoints, request fields, response fields, or application behavior.
- Verify uncertain behavior against the live application or API documentation.
- Clearly label assumptions and unverified information.
- Do not treat an AI-generated suggestion as a confirmed application feature or defect.

## 5. Automation Guidelines
- Use Playwright with JavaScript.
- Follow the Page Object Model (POM) where appropriate.
- Keep test data separate from test logic.
- Use meaningful test names and descriptive assertions.
- Ensure tests are independent and repeatable.
- Do not expose credentials, tokens, or other secrets in source code.

## 6. Documentation Guidelines
- Keep project documentation inside the docs/ directory.
- Maintain AI usage and AI review logs.
- Record important AI-generated suggestions and human decisions.
- Keep requirements, test cases, defects, and automated tests traceable.
- Update documentation whenever a task changes an existing deliverable.

## 7. Security
- Never commit real passwords, API tokens, access tokens, or private credentials.
- Store local secrets in environment variables.
- Keep .env files excluded through .gitignore.
- Use .env.example only for placeholder variable names and example values.

## 8. AI Usage
- Explain the reasoning behind recommendations.
- Identify uncertainties instead of making unsupported claims.
- Do not modify existing files or tests without explaining the proposed changes when a review is requested.
- Human verification is required before accepting AI-generated requirements, test cases, code, or findings.