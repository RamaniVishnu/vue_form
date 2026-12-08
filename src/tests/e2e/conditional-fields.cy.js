describe('Conditional Store Name Field', () => {

  beforeEach(() => {
    cy.mockCategories()

    cy.visit('/')

    // Fill the first form
    cy.fillPersonalDetails()

    // Navigate to the second form
    cy.clickNext()

    

    // Verify navigation to Product Details
    cy.contains('h2', 'Product details')
      .should('be.visible')

    // Wait for categories API
    cy.wait('@getCategories')

    // Verify second form is rendered
    cy.get('#category').should('be.visible')
    cy.get('#modelNumber').should('be.visible')
  })

  it('should hide Store name initially', () => {
    cy.get('#category').should('be.visible')

    cy.get('#storeName').should('not.exist')
  })

  it('should hide Store name when Online is selected', () => {
    cy.get('input[name="boughtFrom"][value="online"]')
      .check()

    cy.get('#storeName').should('not.exist')
  })

  it('should display Store name when In-store is selected', () => {
    cy.get('input[name="boughtFrom"][value="inStore"]')
      .check()

    cy.get('#storeName')
      .should('be.visible')
      .and('have.attr', 'required')
  })

  it('should display validation error when Store name is empty', () => {
    cy.fillProductDetails()

    cy.get('#storeName').clear()

    cy.clickNext()

    cy.get('#storeName-error')
      .should('be.visible')
      .and('contain.text', 'Store name is required')

    cy.get('#storeName')
      .should('have.attr', 'aria-invalid', 'true')

    cy.contains('h2', 'Product details')
      .should('be.visible')
  })

  it('should remove Store name error when Online is selected', () => {
    cy.fillProductDetails()

    cy.get('#storeName').clear()

   cy.clickNext()

    cy.get('#storeName-error')
      .should('be.visible')

    cy.get('input[name="boughtFrom"][value="online"]')
      .check()

    cy.get('#storeName').should('not.exist')

    cy.get('#storeName-error').should('not.exist')

    cy.clickNext()

    cy.contains('h2', 'Review your registration')
      .should('be.visible')
  })

  it('should allow Online purchase without Store name', () => {
    cy.fillProductDetails({
      boughtFrom: 'online'
    })

    cy.clickNext()

    cy.contains('h2', 'Review your registration')
      .should('be.visible')
  })
})