# End-to-End Tests with Playwright

This directory contains end-to-end tests for the Spanish Flashcards application.

## Test Files

- `home-page.spec.ts` - Tests for the home page navigation
- `category-selection.spec.ts` - Tests for category selection functionality
- `study-mode.spec.ts` - Tests for flashcard study mode (flip, buttons, navigation)
- `study-all-categories.spec.ts` - Tests for completing study sessions across all categories

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run a specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

### Run tests in a specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Coverage

The e2e tests cover:

1. **Home Page**
   - Welcome message display
   - Navigation buttons (Study Mode, Quiz Mode, Stats Page)
   - Navigation to each section

2. **Category Selection**
   - Display of all three categories (Animals, Food, Verbs)
   - Category selection and navigation
   - Back button functionality

3. **Study Mode**
   - Flashcard display (Spanish word initially)
   - Card flip functionality
   - Right/Wrong buttons appearance after flip
   - Navigation through cards
   - Progress bar updates
   - Study session completion
   - Wrong card tracking

4. **All Categories**
   - Complete study sessions for each category
   - Verification of correct card counts

## Configuration

Tests are configured in `playwright.config.ts`. The configuration:
- Automatically starts the dev server before tests
- Uses `http://localhost:5173` as the base URL
- Runs tests in Chromium, Firefox, and WebKit browsers
- Generates HTML reports

## Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```
