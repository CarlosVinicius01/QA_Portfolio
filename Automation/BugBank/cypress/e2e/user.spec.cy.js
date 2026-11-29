describe('BugBank Tests', () => {

  // Register Tests

  it('Register - Success', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get('.button__child.ihdmxA').click()
    cy.get('.card__register').find('[name="email"]').type('user@email.com')
    cy.get('.card__register').find('[name="name"]').type('User Name')
    cy.get('.card__register').find('[name="password"]').type('123456')
    cy.get('.card__register').find('[name="passwordConfirmation"]').type('123456')
    cy.get('.card__register').find('.button__child').click()
    cy.get('.cSdWPv').should('contain', 'sucesso')
  })

  it('Register - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get('.button__child.ihdmxA').click()
    cy.get('.card__register').find('[name="email"]').type('user@email')
    cy.get('.card__register').find('[name="name"]').type('User Name')
    cy.get('.card__register').find('[name="password"]').type('123456')
    cy.get('.card__register').find('[name="passwordConfirmation"]').type('123456')
    cy.get('.card__register').find('.button__child').click()
    cy.get('.input__warging').should('be.visible')
  })

    it('Register - Fail - Empty Name ', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get('.button__child.ihdmxA').click()
    cy.get('.card__register').find('[name="email"]').type('user@email.com')
    cy.get('.card__register').find('[name="password"]').type('123456')
    cy.get('.card__register').find('[name="passwordConfirmation"]').type('123456')
    cy.get('.card__register').find('.button__child').click()
    cy.get('.cSdWPv').should('contain', 'Nome não pode ser vazio')
  })

  it('Register - Fail - Password Mismatch', () => {
    cy.visit('https://bugbank.netlify.app/')

    cy.get('.button__child.ihdmxA').click()
    cy.get('.card__register').find('[name="email"]').type('user@email.com')
    cy.get('.card__register').find('[name="name"]').type('User Name')
    cy.get('.card__register').find('[name="password"]').type('123456')
    cy.get('.card__register').find('[name="passwordConfirmation"]').type('654321')
    cy.get('.card__register').find('.button__child').click()
    cy.get('.cSdWPv').should('contain', 'As senhas não são iguais')
  })

  // Login Tests

  it('Login - Success', () => {
    cy.visit('https://bugbank.netlify.app/')
    
    cy.get('.card__login').find('[name="email"]').type('user@email.com')
    cy.get('.card__login').find('[name="password"]').type('123456')
    cy.get('.card__login').find('[type="submit"]').click()
    cy.get('.home__Text-sc-1auj767-9').should('contain', 'bem vindo ao BugBank')
  })

  it('Login - Fail - Invalid Email', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get('.card__login').find('[name="email"]').type('user@email')
    cy.get('.card__login').find('[name="password"]').type('123456')
    cy.get('.card__login').find('[type="submit"]').click()
    cy.get('.cSdWPv').should('contain', 'Usuário ou senha inválido.')
  })

  it('Login - Fail - Invalid Password', () => {
    cy.visit('https://bugbank.netlify.app/')
    cy.get('.card__login').find('[name="email"]').type('user@email.com')
    cy.get('.card__login').find('[name="password"]').type('654321')
    cy.get('.card__login').find('[type="submit"]').click()
    cy.get('.cSdWPv').should('contain', 'Usuário ou senha inválido.')
  })

})
