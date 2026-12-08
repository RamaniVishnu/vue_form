describe('Registration Form Stepper', () => {
  const CURRENT_CLASS = 'step-circle current'
  const COMPLETED_CLASS = 'step-circle completed'

  const getStep = (index) => {
    return cy.get('.step-circle').eq(index)
  }

  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

  it('should display three registration steps', () => {
    cy.get('.step').should('have.length', 3)
  })

  it('should display the correct initial stepper state', () => {
    getStep(0)
      .should('have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)

    getStep(1)
      .should('not.have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)

    getStep(2)
      .should('not.have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)
  })

  it('should update stepper when navigating to Product details', () => {
    cy.goToProductDetails()

    cy.get('#category').should('be.visible')

    getStep(0)
      .should('have.class', COMPLETED_CLASS)
      .and('not.have.class', CURRENT_CLASS)

    getStep(1)
      .should('have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)

    getStep(2)
      .should('not.have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)
  })

  it('should update stepper when navigating to Review', () => {
    cy.goToReview()

    getStep(0)
      .should('have.class', COMPLETED_CLASS)

    getStep(1)
      .should('have.class', COMPLETED_CLASS)

    getStep(2)
      .should('have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)
  })

  it('should restore stepper state when navigating Back', () => {
    cy.goToProductDetails()

    cy.clickBack()

    cy.get('#firstName').should('be.visible')

    getStep(0)
      .should('have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)

    getStep(1)
      .should('not.have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)

    getStep(2)
      .should('not.have.class', CURRENT_CLASS)
      .and('not.have.class', COMPLETED_CLASS)
  })

  it('should not navigate when an upcoming step is clicked', () => {
    cy.get('.step').eq(1).click()
    cy.get('.step').eq(2).click()

    cy.get('#firstName').should('be.visible')
    cy.get('#category').should('not.exist')

    getStep(0)
      .should('have.class', CURRENT_CLASS)
  })
})