describe('Registration Review', () => {
  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

  it('should display correctly formatted personal details', () => {
    cy.goToReview()

    cy.contains('.review-row', /^Name/)
      .find('.review-value')
      .should('have.text', 'John Doe')

    cy.contains('.review-row', 'Email')
      .find('.review-value')
      .should('have.text', 'john@example.com')

    cy.contains('.review-row', 'Phone')
      .find('.review-value')
      .should('have.text', '+919876543210')

    cy.contains('.review-row', 'Date of birth')
      .find('.review-value')
      .should('have.text', '15 May 2000')
  })

  it('should display correctly formatted product details', () => {
    cy.goToReview()

    cy.contains('.review-row', 'Category')
      .find('.review-value')
      .should('have.text', 'Furniture')

    cy.contains('.review-row', 'Model number')
      .find('.review-value')
      .should('have.text', 'AB1234/01')

    cy.contains('.review-row', 'Bought From')
      .find('.review-value')
      .should('have.text', 'In-store')

    cy.contains('.review-row', 'Store name')
      .find('.review-value')
      .should('have.text', 'ABC Store')

    cy.contains('.review-row', 'Product tips')
      .find('.review-value')
      .should('have.text', 'Yes')
  })

  it('should display purchase date in the correct format', () => {
    const today = new Date()

    const purchaseDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-')

    const expectedDate = today.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })

    cy.goToReview({ purchaseDate })

    cy.contains('.review-row', 'Purchase date')
      .find('.review-value')
      .should('have.text', expectedDate)
  })

  it('should hide Store name for Online purchases', () => {
    cy.goToReview({
      boughtFrom: 'online'
    })

    cy.contains('.review-row', 'Bought From')
      .find('.review-value')
      .should('have.text', 'Online')

    cy.contains('.review-row', 'Store name')
      .should('not.exist')
  })

  it('should display No when product tips are unchecked', () => {
    cy.goToReview({
      sendTips: false
    })

    cy.contains('.review-row', 'Product tips')
      .find('.review-value')
      .should('have.text', 'No')
  })
})