describe('BugBank Tests', () => {

  const selectorsList = {
    userName : '.card__register [name="name"]',
    userEmail : '.card__register [name="email"]',
    userPassword : '.card__register [name="password"]',
    userPasswordConfirmation : '.card__register [name="passwordConfirmation"]',
    registerButton : '.card__login .ihdmxA',
    cadastroButton : '.card__register .button__child',
    loginEmail : '.card__login [name="email"]',
    loginPassword : '.card__login [name="password"]',
    loginButton : '.card__login [type="submit"]'
  }

  const userData = {
    userSuccess: {
      name: 'User Name',
      email: 'user@email.com',
      password: '123456',
    },
    userFailure: {
      name: 'User Name',
      email: 'user@email',
      password: '654321',
    },
  }

  // Register Tests

  it('Register - Success', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type(userData.userSuccess.email)
    cy.get(selectorsList.userName).type(userData.userSuccess.name)
    cy.get(selectorsList.userPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.userPasswordConfirmation).type(userData.userSuccess.password)
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  it('Register - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type(userData.userFailure.email)
    cy.get(selectorsList.userName).type(userData.userSuccess.name)
    cy.get(selectorsList.userPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.userPasswordConfirmation).type(userData.userSuccess.password)
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.input__warging').should('be.visible')
  })

    it('Register - Fail - Empty Name ', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type(userData.userSuccess.email)
    cy.get(selectorsList.userPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.userPasswordConfirmation).type(userData.userSuccess.password)
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  it('Register - Fail - Password Mismatch', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type(userData.userSuccess.email)
    cy.get(selectorsList.userName).type(userData.userSuccess.name)
    cy.get(selectorsList.userPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.userPasswordConfirmation).type(userData.userFailure.password)
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  // Login Tests

  it('Login - Success', () => {
    cy.visit('https://bugbank.netlify.app/')
    
    cy.get(selectorsList.loginEmail).type(userData.userSuccess.email)
    cy.get(selectorsList.loginPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.loginButton).click()
    cy.get('.home__Text-sc-1auj767-9').should('be.visible')
  })

  it('Login - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get(selectorsList.loginEmail).type(userData.userFailure.email)
    cy.get(selectorsList.loginPassword).type(userData.userSuccess.password)
    cy.get(selectorsList.loginButton).click()
    cy.get('.input__warging').should('be.visible')
  })

  it('Login - Fail - Invalid Password', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get(selectorsList.loginEmail).type(userData.userSuccess.email)
    cy.get(selectorsList.loginPassword).type(userData.userFailure.password)
    cy.get(selectorsList.loginButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

})
