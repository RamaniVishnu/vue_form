describe('Registration Submission', () => {
  const submitUrl =
    'https://jsonplaceholder.typicode.com/posts'

  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

  it('should submit the correct registration payload', () => {
    cy.mockSuccessfulSubmission()

    const today = new Date()

    const purchaseDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-')

    cy.goToReview({ purchaseDate })

    cy.get('button[type="submit"]').click()

    cy.wait('@submitRegistration').then(({ request, response }) => {
      expect(request.body).to.deep.equal({
        personal: {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phone: '+919876543210',
          dateOfBirth: '2000-05-15'
        },

        product: {
          category: 'Furniture',
          modelNumber: 'AB1234/01',
          purchaseDate,
          boughtFrom: 'in-store',
          storeName: 'ABC Store',
          receiveTips: true
        },

        confirmed: true
      })

      expect(response.statusCode).to.equal(201)
      expect(response.body.id).to.equal(101)
    })

    cy.contains('Registration complete')
      .should('be.visible')

    cy.contains('#101')
      .should('be.visible')

    cy.contains('john@example.com')
      .should('be.visible')
  })

  it('should exclude Store name from Online purchase payload', () => {
    cy.mockSuccessfulSubmission()

    cy.goToProductDetails()

    // Enter Store name first
    cy.fillProductDetails()

    // Change purchase type to Online
    cy.get('input[name="boughtFrom"][value="online"]')
      .check()

    cy.clickNext()

    cy.get('button[type="submit"]').click()

    cy.wait('@submitRegistration').then(({ request }) => {
      expect(request.body.product.boughtFrom)
        .to.equal('online')

      expect(request.body.product)
        .not.to.have.property('storeName')
    })

    cy.contains('Registration complete')
      .should('be.visible')
  })

  it('should preserve form data when submission fails', () => {
    cy.intercept('POST', submitUrl, {
      statusCode: 500,
      body: {
        message: 'Registration failed'
      }
    }).as('failedSubmission')

    cy.goToReview()

    cy.get('button[type="submit"]').click()

    cy.wait('@failedSubmission')

    cy.contains('[role="alert"]', 'Registration failed')
      .should('be.visible')

    cy.contains('h2', 'Review your registration')
      .should('be.visible')

    cy.contains('.review-row', /^Name/)
      .find('.review-value')
      .should('have.text', 'John Doe')

    cy.contains('.review-row', 'Email')
      .find('.review-value')
      .should('have.text', 'john@example.com')

    cy.contains('.review-row', 'Store name')
      .find('.review-value')
      .should('have.text', 'ABC Store')

    cy.get('button[type="submit"]')
      .should('not.be.disabled')

    cy.contains('Registration complete')
      .should('not.exist')
  })

  it('should allow retry after a failed submission', () => {
    cy.intercept('POST', submitUrl, {
      statusCode: 500,
      body: {
        message: 'Registration failed'
      }
    }).as('failedSubmission')

    cy.goToReview()

    cy.get('button[type="submit"]').click()

    cy.wait('@failedSubmission')

    cy.contains('[role="alert"]', 'Registration failed')
      .should('be.visible')

    // Replace failed API response with success response
    cy.mockSuccessfulSubmission(102)

    cy.get('button[type="submit"]').click()

    cy.wait('@submitRegistration').then(({ request }) => {
      expect(request.body.personal.firstName)
        .to.equal('John')

      expect(request.body.product.storeName)
        .to.equal('ABC Store')
    })

    cy.contains('Registration complete')
      .should('be.visible')

    cy.contains('#102')
      .should('be.visible')
  })

  it('should disable Submit while API request is pending', () => {
    cy.intercept('POST', submitUrl, (req) => {
      req.reply({
        delay: 2000,
        statusCode: 201,
        body: {
          ...req.body,
          id: 101
        }
      })
    }).as('submitRegistration')

    cy.goToReview()

    cy.get('button[type="submit"]').click()

    cy.get('button[type="submit"]')
      .should('be.disabled')
      .and('contain.text', 'Submitting...')

    cy.wait('@submitRegistration')

    cy.contains('Registration complete')
      .should('be.visible')
  })

  it('should reset the form for another registration', () => {
  cy.mockSuccessfulSubmission()

  cy.goToReview()

  cy.get('button[type="submit"]').click()

  cy.wait('@submitRegistration')

  cy.contains('Registration complete')
    .should('be.visible')

  // Verify all steps are completed
  cy.get('.step-circle.completed')
    .should('have.length', 3)

  cy.get('.step-circle.current')
    .should('not.exist')

  // Start another registration
  cy.contains('button', /Register another project/i)
    .click()

  cy.get('#firstName')
    .should('be.visible')
    .and('have.value', '')

  cy.get('#lastName')
    .should('have.value', '')

  cy.get('#email')
    .should('have.value', '')

  cy.contains('Registration complete')
    .should('not.exist')

  // Verify stepper reset
  cy.get('.step-circle.current')
    .should('have.length', 1)

  cy.get('.step-circle.completed')
    .should('not.exist')

  cy.get('.step-circle').eq(0)
    .should('have.class', 'current')
})
})