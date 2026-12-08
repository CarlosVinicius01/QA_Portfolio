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

  // Register Tests

  it('Register - Success', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type('user@email.com')
    cy.get(selectorsList.userName).type('User Name')
    cy.get(selectorsList.userPassword).type('123456')
    cy.get(selectorsList.userPasswordConfirmation).type('123456')
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  it('Register - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type('user@email')
    cy.get(selectorsList.userName).type('User Name')
    cy.get(selectorsList.userPassword).type('123456')
    cy.get(selectorsList.userPasswordConfirmation).type('123456')
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.input__warging').should('be.visible')
  })

    it('Register - Fail - Empty Name ', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type('user@email.com')
    cy.get(selectorsList.userPassword).type('123456')
    cy.get(selectorsList.userPasswordConfirmation).type('123456')
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  it('Register - Fail - Password Mismatch', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.userEmail).type('user@email.com')
    cy.get(selectorsList.userName).type('User Name')
    cy.get(selectorsList.userPassword).type('123456')
    cy.get(selectorsList.userPasswordConfirmation).type('654321')
    cy.get(selectorsList.cadastroButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

  // Login Tests

  it('Login - Success', () => {
    cy.visit('https://bugbank.netlify.app/')
    
    cy.get(selectorsList.loginEmail).type('user@email.com')
    cy.get(selectorsList.loginPassword).type('123456')
    cy.get(selectorsList.loginButton).click()
    cy.get('.home__Text-sc-1auj767-9').should('be.visible')
  })

  it('Login - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get(selectorsList.loginEmail).type('user@email')
    cy.get(selectorsList.loginPassword).type('123456')
   cy.get(selectorsList.loginButton).click()
    cy.get('.input__warging').should('be.visible')
  })

  it('Login - Fail - Invalid Password', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get(selectorsList.loginEmail).type('user@email.com')
    cy.get(selectorsList.loginPassword).type('654321')
    cy.get(selectorsList.loginButton).click()
    cy.get('.cSdWPv').should('be.visible')
  })

})
