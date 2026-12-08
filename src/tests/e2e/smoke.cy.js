describe('Cypress Setup Verification', () => {
  it('should execute a basic test', () => {
    expect(true).to.equal(true)
  })

  it('should open the registration application', () => {
    cy.visit('/')

    cy.contains('Register your product')
      .should('be.visible')
  })
})