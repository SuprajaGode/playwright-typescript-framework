# Playwright Test Automation Framework

A professional test automation framework built with **Playwright** and **TypeScript**, demonstrating modern testing practices including Page Object Model, API testing, and combined API + UI workflows.

## 🚀 Author
**Supraja Gode**  
QA Engineer | 6+ years experience in Manual & Automation Testing

## 📋 Framework Features

- ✅ **TypeScript** - Type-safe test automation
- ✅ **Page Object Model (POM)** - Maintainable and reusable page objects
- ✅ **API Testing** - REST API validation using Playwright's request context
- ✅ **UI Testing** - Browser automation with best practices
- ✅ **Combined Tests** - API setup + UI validation workflows
- ✅ **Test Data Management** - Centralized JSON test data
- ✅ **Utility Functions** - Reusable helper methods
- ✅ **Cross-Browser** - Tests run on Chromium, Firefox, and WebKit
- ✅ **Professional Reporting** - HTML reports with screenshots and videos

## 🏗️ Project Structure
```
playwright-framework/
├── pages/               # Page Object Models
│   ├── FormPage.ts
│   └── WikipediaPage.ts
├── tests/
│   ├── api/            # API test suites
│   │   └── users-api.spec.ts
│   ├── ui/             # UI test suites
│   │   └── form-ui.spec.ts
│   └── combined/       # Combined API + UI tests
│       └── api-plus-ui.spec.ts
├── test-data/          # Test data in JSON format
│   └── users.json
├── utils/              # Helper utilities
│   └── test-helpers.ts
├── playwright.config.ts # Playwright configuration
├── package.json
└── README.md
```

## 🛠️ Tech Stack

- **Playwright** - v1.48+
- **TypeScript** - v5.0+
- **Node.js** - v18+

## 📦 Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd playwright-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## ▶️ Running Tests
```bash
# Run all tests
npx playwright test

# Run specific test suite
npx playwright test tests/api
npx playwright test tests/ui
npx playwright test tests/combined

# Run tests in headed mode (visible browser)
npx playwright test --headed

# Run tests on specific browser
npx playwright test --project=chromium

# Run with UI mode (interactive)
npx playwright test --ui
```

## 📊 View Test Reports
```bash
# Open HTML report
npx playwright show-report
```

## 🧪 Test Categories

### API Tests (`tests/api/`)
- GET requests - Fetch users
- POST requests - Create users
- PUT requests - Update users
- DELETE requests - Remove users
- Schema validation
- Response validation

### UI Tests (`tests/ui/`)
- Form interactions
- Dropdown selection
- Checkbox validation
- Input field validation
- Navigation verification

### Combined Tests (`tests/combined/`)
- API data setup → UI validation
- Multi-step workflows
- End-to-end scenarios

## 🎯 Key Concepts Demonstrated

### 1. Page Object Model
```typescript
const formPage = new FormPage(page);
await formPage.goto();
await formPage.fillBasicForm('name', 'password');
await formPage.submit();
```

### 2. API Testing
```typescript
const response = await request.get('/users');
expect(response.status()).toBe(200);
const users = await response.json();
```

### 3. Combined Approach
```typescript
// Fast setup via API
const user = await request.post('/users', { data: newUser });

// Validate in UI
await page.goto('/users/' + user.id);
await expect(page.getByText(newUser.name)).toBeVisible();
```

## 📈 Test Execution Metrics

- **Speed**: API tests run in <1 second each
- **Reliability**: Auto-waiting and retry logic built-in
- **Coverage**: Cross-browser testing on 3 engines
- **Maintainability**: POM pattern for easy updates

## 🔧 Configuration Highlights

- **Parallel execution** - Tests run concurrently for speed
- **Automatic retries** - Reduces flaky test failures
- **Screenshots on failure** - Easy debugging
- **Video recording** - Captures test execution
- **Trace files** - Step-by-step test replay

## 📝 Best Practices Implemented

✅ TypeScript for type safety  
✅ Page Object Model for maintainability  
✅ Centralized test data  
✅ Reusable utility functions  
✅ Proper test organization  
✅ Comprehensive assertions  
✅ Error handling  
✅ Clear test naming conventions  

## 🎓 Learning Resources

This framework was built while learning:
- Playwright official documentation
- TypeScript fundamentals
- Test automation design patterns
- API testing best practices

## 📧 Contact

**Supraja Gode**  
Email: godesupraja20@gmail.com
LinkedIn: https://www.linkedin.com/in/supraja-gode/ 
Location: Dallas, TX

---

**Note**: This is a learning project demonstrating automation skills with Playwright and TypeScript. Open to feedback and improvement suggestions!