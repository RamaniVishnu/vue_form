describe('Registration Navigation', () => {
  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

it('should disable Back on the first step', () => {
  cy.getBackButton().should('be.disabled')
})

  it('should block Next when personal details are empty', () => {
    cy.clickNext()

    cy.get('#firstName-error')
      .should('be.visible')

    cy.get('#email-error')
      .should('be.visible')

    cy.get('#firstName')
      .should('be.visible')

    cy.get('#category')
      .should('not.exist')
  })

  it('should block Next when product details are empty', () => {
    cy.goToProductDetails()

    cy.clickNext()

    cy.get('#category-error')
      .should('be.visible')

    cy.get('#modelNumber-error')
      .should('be.visible')

    cy.contains('h2', 'Product details')
      .should('be.visible')

    cy.contains('h2', 'Review your registration')
      .should('not.exist')
  })

  it('should allow navigation after correcting errors', () => {
    cy.clickNext()

    cy.get('#firstName-error')
      .should('be.visible')

    cy.fillPersonalDetails()

    cy.clickNext()

    cy.wait('@getCategories')

    cy.get('#category')
      .should('be.visible')
  })

  it('should preserve personal details when Back is clicked', () => {
    cy.goToProductDetails()

    cy.clickBack()

    cy.get('#firstName')
      .should('have.value', 'John')

    cy.get('#lastName')
      .should('have.value', 'Doe')

    cy.get('#email')
      .should('have.value', 'john@example.com')
  })

  it('should preserve product details when revisiting the step', () => {
    cy.goToProductDetails()

    cy.fillProductDetails()

    cy.clickBack()

    cy.clickNext()

    cy.get('#category')
      .should('have.value', 'Furniture')

    cy.get('#modelNumber')
      .should('have.value', 'AB1234/01')

    cy.get('#storeName')
      .should('have.value', 'ABC Store')
  })
})