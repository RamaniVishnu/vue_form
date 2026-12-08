describe('Personal Details Validation', () => {
  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

  it('should display errors when names are empty', () => {
    cy.clickNext()

    cy.get('#firstName-error')
      .should('be.visible')
      .and('contain.text', 'First name is required')

    cy.get('#lastName-error')
      .should('be.visible')
      .and('contain.text', 'Last name is required')

    cy.get('#firstName')
      .should('have.attr', 'aria-invalid', 'true')

    cy.get('#lastName')
      .should('have.attr', 'aria-invalid', 'true')
  })

  it('should reject whitespace-only names', () => {
    cy.get('#firstName').type('   ')
    cy.get('#lastName').type('   ')

    cy.clickNext()

    cy.get('#firstName-error')
      .should('contain.text', 'First name is required')

    cy.get('#lastName-error')
      .should('contain.text', 'Last name is required')
  })

  it('should reject an invalid email address', () => {
    cy.fillPersonalDetails({
      email: 'invalid-email'
    })

    cy.clickNext()

    cy.get('#email-error')
      .should('be.visible')
      .and('contain.text', 'Please enter a valid email address')

    cy.get('#email')
      .should('have.attr', 'aria-invalid', 'true')
  })

  it('should reject a user younger than 16', () => {
    const year = new Date().getFullYear() - 15

    cy.fillPersonalDetails({
      dateOfBirth: `${year}-01-01`
    })

    cy.clickNext()

    cy.get('#dateOfBirth-error')
      .should('be.visible')
      .and('contain.text', 'You must be at least 16 years old')

    cy.get('#dateOfBirth')
      .should('have.attr', 'aria-invalid', 'true')

    cy.get('#category').should('not.exist')
  })

  it('should accept a user exactly 16 years old', () => {
    const birthday = new Date()

    birthday.setFullYear(birthday.getFullYear() - 16)

    const dateOfBirth = [
      birthday.getFullYear(),
      String(birthday.getMonth() + 1).padStart(2, '0'),
      String(birthday.getDate()).padStart(2, '0')
    ].join('-')

    cy.fillPersonalDetails({
      dateOfBirth
    })

    cy.clickNext()

    cy.wait('@getCategories')

    cy.get('#category').should('be.visible')
  })

  it('should remove email error after correcting the value', () => {
    cy.get('#email').type('invalid-email')

    cy.clickNext()

    cy.get('#email-error').should('be.visible')

    cy.get('#email')
      .clear()
      .type('john@example.com')

    cy.get('#email-error').should('not.exist')

    cy.get('#email')
      .should('not.have.attr', 'aria-invalid', 'true')
  })

  it('should navigate to Product Details for valid inputs', () => {
    cy.goToProductDetails()

    cy.contains('h2', 'Product details')
      .should('be.visible')
  })
})