# Product Registration Form

A configuration-driven, multi-step product registration application built with Vue 3, Vite, Vuex and SCSS. 

## Features

- Three-step registration: Your details → Product details → Review.
- Reusable, configuration-driven form controls and page definitions.
- Required-field, email, phone, model number, minimum-age (16 years) and purchase-date validation (within five years, not in the future).
- Conditional store-name field for in-store purchases.
- Product categories fetched from an external API and cached in Vuex for the current application session.
- Review of entered details, formatted dates and editable sections.
- Submission loading state, duplicate-submission protection, recoverable API errors and registration success screen.
- Responsive SCSS styling, semantic controls, associated labels and ARIA error descriptions.
- Selective lazy loading of review and success components, with a reusable loading indicator.
- Centralized fallback UI for unexpected application errors.
- Cypress regression coverage with deterministic API mocks and reusable test commands.

## Technology stack

| Technology | Responsibility |
| --- | --- |
| Vue 3 / Composition API | Reactive UI, reusable components and composables |
| Vite | Development server and optimized production build |
| Vuex 4 | Shared registration state, navigation and API lifecycle |
| Axios | HTTP clients and service integration |
| SCSS | Shared design tokens, mixins and responsive styling |
| Cypress | End-to-end and Vuex integration testing |
| Vercel | Target static hosting platform |

## Getting started

Install a Node.js version supported by the project's Vite version, npm, and Google Chrome for the configured Cypress commands.

```bash
npm ci
npm run dev
```

Open `http://localhost:5173` (or the URL printed by Vite). Use `npm install` instead if a lockfile is not available.

```bash
npm run build     # Generate production assets in dist/
npm run preview   # Preview the production build locally
```

## Architecture

The application uses a layered, component-based architecture with configuration-driven rendering. UI components are separated from workflow orchestration, validation, shared state and HTTP communication.

### Project structure

Key files and responsibilities (the tree is intentionally selective):

```text
src/
├── assets/styles/           # SCSS variables and mixins
├── components/
│   ├── common/              # ComponentLoader, GlobalErrorPage
│   └── forms/               # Base controls, layout, dynamic renderer,
│                            # stepper, review and success components
├── composables/             # Registration workflow, validation,
│                            # category loading and global error state
├── config/registration/     # Your details, Product details, Review
├── services/                # Axios clients, product and registration APIs
├── store/modules/           # Registration and products Vuex modules
├── utils/                   # Validation rules, payload mapping, error handling
├── views/EmployeeForm.vue   # Feature-level composition
├── App.vue                  # Application shell and fallback UI
└── main.js                  # Application initialization

tests/
├── e2e/                     # Feature and store regression specs
├── fixtures/                # Mock categories and registration data
└── support/                 # Shared commands and support entry point
```

### Why this architecture?

| Decision | Rationale | Trade-off |
| --- | --- | --- |
| Configuration-driven forms | Field definitions, validation rules, visibility and layout metadata are separated from rendering. New fields using existing controls require fewer template changes. | Complex custom interactions may still need dedicated components. |
| BaseForm + DynamicForm + FormField | Layout, schema rendering and label/error presentation have distinct responsibilities. Base controls remain reusable outside this wizard. | Additional component boundaries require clear props and events. |
| Composition API composables | Extract workflow and validation logic from the view; keep related reactive behavior together. | Avoid extracting trivial logic merely to increase abstraction. |
| Namespaced Vuex modules | Preserve form values across steps and isolate registration state from category-fetching state. | More structure than local state; Pinia or local state would also be valid for a new small application. |
| Service layer and payload mapper | Keep endpoint details and backend contracts out of UI components and store field definitions. | A small amount of mapping and service boilerplate. |
| Selective async components | Defer review and success code until needed while keeping initial controls and fallback UI available. | Additional chunk requests; benefit must be measured. |
| Vuex-based step navigation | A single wizard does not require URL routing for every step. | No deep links to individual steps; a router may be appropriate for future independent features. |

The design favors separation of concerns and practical reuse over adding patterns for their own sake. It is not a universal form engine: specialized fields, cross-field validation or more complex workflows may require extensions.

## Data flow and state management

1. Page configuration supplies field metadata to the dynamic renderer.
2. Base controls emit value updates; the feature commits changes to the registration store.
3. Validation checks the active, visible fields before advancing. Back navigation preserves entered values.
4. Product categories are requested when entering the product step and reused after a successful fetch.
5. Review reads the same shared values rather than maintaining a duplicate form model.
6. Final submission revalidates the form, maps values into the API contract and dispatches the registration action.
7. Success displays the returned registration ID; failure retains the user's values and allows retry. Restart resets registration state.

Vuex mutations perform synchronous state updates, actions coordinate asynchronous requests, and getters expose derived state. Local UI concerns remain in components or composables rather than placing every reactive value in the store.

## Validation and conditional rendering

Rules are declared alongside field configuration and executed by a reusable validation layer. Optional empty fields are allowed; hidden conditional fields do not block progression. Required store-name validation applies only to in-store purchases. The payload mapper excludes store name for online purchases, even if an earlier in-store selection left a value in state.

Client-side validation improves feedback and prevents avoidable requests. A real backend must independently validate all submitted data.

## API integration

| Operation | Endpoint |
| --- | --- |
| Fetch categories | `GET https://dummyjson.com/products/categories` |
| Submit registration | `POST https://jsonplaceholder.typicode.com/posts` |

Separate Axios clients encapsulate the two base URLs. API actions manage loading, success and failure states; the UI consumes those states without embedding HTTP calls in base controls.

Illustrative submission payload (fictional data):

```json
{
  "personal": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "",
    "dateOfBirth": "2000-05-15"
  },
  "product": {
    "category": "Furniture",
    "modelNumber": "AB1234/01",
    "purchaseDate": "2026-12-01",
    "boughtFrom": "in-store",
    "storeName": "Example Store",
    "receiveTips": true
  },
  "confirmed": true
}
```

Expected API failures are handled locally with actionable feedback. Unexpected Vue errors, uncaught browser errors and unhandled promise rejections can reach the centralized error handler. A global fallback is a last resort, not a substitute for local recovery. Browser-wide errors may be recoverable and should be classified more carefully in a larger production application.

## Performance and accessibility

- Lazy-load review and success components using `defineAsyncComponent` and dynamic imports. Keep small base controls and the global fallback eagerly available.
- Reuse fetched categories rather than issuing a request on every step revisit.
- Use computed values for derived state and avoid duplicating the form model.
- Share SCSS design tokens and mixins; use responsive layouts for desktop and mobile.
- Associate labels with native controls, expose invalid state and error descriptions, and use status announcements for loading feedback. Respect reduced-motion preferences in the spinner.

These are design choices, not benchmark results. Verify chunk sizes with `npm run build`, inspect requests in the production preview, and measure loading performance before claiming improvements. Accessibility attributes are not proof of WCAG compliance; keyboard, focus and screen-reader testing remain important.

## Automated testing

The Cypress suite uses native commands, stable input IDs, semantic attributes and CSS classes. Shared commands centralize navigation, data entry and API interception. Fixtures make test inputs repeatable, and mocked responses cover both success and failure without relying on live services.

| Suite | Coverage |
| --- | --- |
| Validation | Required fields, invalid email, age boundary and correction |
| Conditional fields | Store-name visibility and conditional validation |
| Stepper | Current, completed and upcoming step states |
| Navigation | Validation gates, Back behavior and value preservation |
| Review | Formatting, conditional values and editing |
| Submission | Payload contract, success, failure, retry, pending state and reset |
| Store | Vuex mutations, getters, category caching and submission actions |

Store specs use a development-only Cypress hook to inspect Vuex; these are integration checks rather than purely black-box E2E tests. The hook must not be exposed in production.

```bash
npm run test:e2e       # Start Vite and run tests in visible Chrome
npm run test:e2e:open  # Start Vite and open interactive Cypress
npm run test:e2e:ci    # Start Vite and run headless tests
```

Alternatively, start `npm run dev` in one terminal and use `npm run cy:open`, `npm run cy:headed` or `npm run cy:run` in another. Run a single suite with:

```bash
npm run cy:headed -- --spec "tests/e2e/submission.cy.js"
```

The seven original suites were reported passing during development. Re-run the complete suite after subsequent loader, styling or deployment changes; this README does not certify a fresh test run.

## Deployment to Vercel

Import the Git repository into Vercel and select the Vite framework preset.

| Setting | Value |
| --- | --- |
| Root directory | Repository root, if package.json is located there |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |


## Engineering trade-offs and future improvements

- **Scalability:** Add independent form configurations and reuse existing controls; introduce feature-specific modules or route-level lazy loading when additional workflows justify them.
- **Reliability:** Add unit tests for validation and payload mapping, plus targeted tests for async chunk failures and global fallback recovery.
- **Accessibility:** Improve focus management on step changes and validation failures; audit keyboard and screen-reader behavior.
- **Delivery:** Run build and Cypress checks in CI before merging changes; protect the production branch.
- **Production readiness:** Replace mock endpoints with a real backend, server-side validation, appropriate privacy controls and secure observability. Avoid logging personal data. Consider server-side idempotency for duplicate requests; client-side submission guards alone are insufficient.
- **Performance:** Establish baseline bundle sizes and Core Web Vitals, then retain optimizations that show measurable value.
