Cypress.Commands.add('mockCategories', () => {
  cy.intercept(
    'GET',
    'https://dummyjson.com/products/categories',
    {
      statusCode: 200,
      fixture: 'categories.json'
    }
  ).as('getCategories')
})

Cypress.Commands.add('clickBack', () => {
  cy.getBackButton()
    .should('be.visible')
    .and('not.be.disabled')
    .click()
})

Cypress.Commands.add('clickNext', () => {
  cy.getNextButton()
    .should('be.visible')
    .and('not.be.disabled')
    .click()
})

Cypress.Commands.add('getBackButton', () => {
  return cy.contains('button', /Back/i)
})

Cypress.Commands.add('getNextButton', () => {
  return cy.contains('button', /Next/i)
})


Cypress.Commands.add('fillPersonalDetails', (overrides = {}) => {
  cy.fixture('registration.json').then((fixture) => {
    const data = {
      ...fixture,
      ...overrides
    }

    cy.get('#firstName').clear()
    cy.get('#firstName').type(data.firstName)

    cy.get('#lastName').clear()
    cy.get('#lastName').type(data.lastName)

    cy.get('#email').clear()
    cy.get('#email').type(data.email)

    cy.get('#phone').clear()
    cy.get('#phone').type(data.phone)

    cy.get('#dateOfBirth').clear()
    cy.get('#dateOfBirth').type(data.dateOfBirth)

    // Verify entered values
    cy.get('#firstName')
      .should('have.value', data.firstName)

    cy.get('#lastName')
      .should('have.value', data.lastName)

    cy.get('#email')
      .should('have.value', data.email)

    cy.get('#phone')
      .should('have.value', data.phone)

    cy.get('#dateOfBirth')
      .should('have.value', data.dateOfBirth)
  })
})

Cypress.Commands.add('goToProductDetails', () => {
  cy.fillPersonalDetails()

  cy.clickNext()

  cy.get('#category').should('be.visible')

  cy.wait('@getCategories')

  cy.get('#category option[value="Furniture"]')
    .should('exist')
})

Cypress.Commands.add('fillProductDetails', (overrides = {}) => {
  cy.fixture('registration').then((fixture) => {
    const data = { ...fixture, ...overrides }

    // Generate a valid purchase date
    const today = new Date()

    const purchaseDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-')

    cy.get('#category').select(data.category)

    cy.get('#modelNumber')
      .clear()
      .type(data.modelNumber)

    cy.get('#purchaseDate')
      .clear()
      .type(data.purchaseDate || purchaseDate)

    cy.get(
      `input[name="boughtFrom"][value="${data.boughtFrom}"]`
    ).check()

    if (data.boughtFrom === 'inStore') {
      cy.get('#storeName')
        .clear()
        .type(data.storeName)
    }

    if (data.sendTips) {
      cy.get('#sendTips').check()
    } else {
      cy.get('#sendTips').uncheck()
    }
  })
})

Cypress.Commands.add('goToReview', (overrides = {}) => {
  cy.goToProductDetails()

  cy.fillProductDetails(overrides)

  cy.clickNext()

  cy.contains('h2', 'Review your registration')
    .should('be.visible')
})

Cypress.Commands.add('mockSuccessfulSubmission', (id = 101) => {
  cy.intercept(
    'POST',
    'https://jsonplaceholder.typicode.com/posts',
    (req) => {
      req.reply({
        statusCode: 201,
        body: {
          ...req.body,
          id
        }
      })
    }
  ).as('submitRegistration')
})