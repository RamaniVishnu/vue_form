describe('Vuex Registration Store', () => {
  const submitUrl =
    'https://jsonplaceholder.typicode.com/posts'

  beforeEach(() => {
    cy.mockCategories()
    cy.visit('/')
  })

  it('should initialize the registration store correctly', () => {
    cy.window().its('__APP_STORE__').then((store) => {
      const state = store.state.registration

      expect(state.currentStep).to.equal(0)

      expect(state.values.firstName).to.equal('')
      expect(state.values.lastName).to.equal('')
      expect(state.values.email).to.equal('')
      expect(state.values.sendTips).to.equal(false)

      expect(state.isSubmitting).to.equal(false)
      expect(state.submissionError).to.equal(null)
      expect(state.submissionResponse).to.equal(null)
    })
  })

  it('should update field values through SET_FIELD mutation', () => {
    cy.window().its('__APP_STORE__').then((store) => {
      store.commit('registration/SET_FIELD', {
        name: 'firstName',
        value: 'John'
      })

      expect(store.state.registration.values.firstName)
        .to.equal('John')

      expect(store.getters['registration/formValues'].firstName)
        .to.equal('John')
    })

    cy.get('#firstName')
      .should('have.value', 'John')
  })

  it('should update Vuex when user enters input', () => {
    cy.get('#firstName').type('John')

    cy.window().its('__APP_STORE__').then((store) => {
      expect(store.state.registration.values.firstName)
        .to.equal('John')
    })
  })

  it('should update current step using SET_STEP mutation', () => {
    cy.window().its('__APP_STORE__').then((store) => {
      store.commit('registration/SET_STEP', 1)

      expect(store.state.registration.currentStep)
        .to.equal(1)

      expect(store.getters['registration/currentPage'].id)
        .to.equal('productDetails')
    })

    cy.wait('@getCategories')

    cy.get('#category')
      .should('be.visible')
  })

  it('should reject invalid step indexes', () => {
    cy.window().its('__APP_STORE__').then((store) => {
      store.commit('registration/SET_STEP', -1)

      expect(store.state.registration.currentStep)
        .to.equal(0)

      store.commit('registration/SET_STEP', 100)

      expect(store.state.registration.currentStep)
        .to.equal(0)
    })
  })

  it('should reset form values using RESET_FORM mutation', () => {
    cy.window().its('__APP_STORE__').then((store) => {
      store.commit('registration/SET_FIELD', {
        name: 'firstName',
        value: 'John'
      })

      store.commit('registration/SET_FIELD', {
        name: 'sendTips',
        value: true
      })

      store.commit('registration/RESET_FORM')

      const state = store.state.registration

      expect(state.values.firstName).to.equal('')
      expect(state.values.sendTips).to.equal(false)
      expect(state.currentStep).to.equal(0)
      expect(state.submissionResponse).to.equal(null)
      expect(state.submissionError).to.equal(null)
    })
  })

  it('should fetch categories and update products store', () => {
    cy.goToProductDetails()

    cy.get('#category option[value="Furniture"]')
      .should('exist')

    cy.window().its('__APP_STORE__').then((store) => {
      const state = store.state.products

      expect(state.categories).to.have.length(3)
      expect(state.loading).to.equal(false)
      expect(state.isFetched).to.equal(true)
      expect(state.error).to.equal(null)

      expect(store.getters['products/categoryOptions'])
        .to.deep.include({
          label: 'Furniture',
          value: 'Furniture'
        })
    })
  })

  it('should avoid repeated category API calls', () => {
    cy.goToProductDetails()

    cy.clickBack()
    cy.clickNext()

    cy.get('#category')
      .should('be.visible')

    cy.window().its('__APP_STORE__').then((store) => {
      return store.dispatch('products/fetchCategories')
    })

    cy.get('@getCategories.all')
      .should('have.length', 1)
  })

  it('should update store after successful submission', () => {
    cy.mockSuccessfulSubmission()

    cy.goToReview()

    cy.window().its('__APP_STORE__').then((store) => {
      return store.dispatch('registration/submitRegistration')
    })

    cy.wait('@submitRegistration')

    cy.window().its('__APP_STORE__').then((store) => {
      const state = store.state.registration

      expect(state.isSubmitting).to.equal(false)
      expect(state.submissionError).to.equal(null)
      expect(state.submissionResponse.id).to.equal(101)

      expect(store.getters['registration/isSubmitted'])
        .to.equal(true)

      expect(store.getters['registration/registrationId'])
        .to.equal(101)
    })
  })

  it('should retain store values when submission fails', () => {
    cy.intercept('POST', submitUrl, {
      statusCode: 500,
      body: {
        message: 'Registration failed'
      }
    }).as('failedSubmission')

    cy.goToReview()

    cy.window().its('__APP_STORE__').then((store) => {
      const previousValues = {
        ...store.state.registration.values
      }

      return store.dispatch('registration/submitRegistration')
        .then(() => {
          const state = store.state.registration

          expect(state.values)
            .to.deep.equal(previousValues)

          expect(state.isSubmitting).to.equal(false)

          expect(state.submissionError)
            .to.equal('Registration failed')

          expect(state.submissionResponse)
            .to.equal(null)

          expect(store.getters['registration/isSubmitted'])
            .to.equal(false)
        })
    })

    cy.wait('@failedSubmission')
  })

  it('should prevent concurrent duplicate submissions', () => {
    cy.intercept('POST', submitUrl, (req) => {
      req.reply({
        delay: 1000,
        statusCode: 201,
        body: {
          ...req.body,
          id: 101
        }
      })
    }).as('submitRegistration')

    cy.goToReview()

    cy.window().its('__APP_STORE__').then((store) => {
      return Promise.all([
        store.dispatch('registration/submitRegistration'),
        store.dispatch('registration/submitRegistration')
      ])
    })

    cy.wait('@submitRegistration')

    cy.get('@submitRegistration.all')
      .should('have.length', 1)

    cy.window().its('__APP_STORE__').then((store) => {
      expect(store.getters['registration/isSubmitted'])
        .to.equal(true)
    })
  })
})