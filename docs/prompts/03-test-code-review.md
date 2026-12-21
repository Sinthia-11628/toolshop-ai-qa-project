# Test Code Review Prompt

Act as a senior Playwright automation engineer.

Review the provided JavaScript Playwright test code for the Toolshop application.

Check:
1. Locator reliability and stability.
2. Correct use of assertions.
3. Test isolation and independence.
4. Proper waiting strategies.
5. Reusability and Page Object Model design.
6. Missing positive and negative scenarios.
7. Hardcoded credentials or exposed secrets.
8. Flaky-test risks.

For every finding, provide:
- Finding ID
- File and location
- Description
- Severity
- Recommended correction

Do not modify the code automatically. Explain each suggested change and distinguish confirmed defects from potential risks.