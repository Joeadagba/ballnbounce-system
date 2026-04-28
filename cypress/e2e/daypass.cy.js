describe('Day Pass Purchase Flow', () => {
  
  beforeEach(() => {
    cy.visit('/')
    cy.contains('Day Pass & Membership Purchase').click()
    cy.url().should('include', '/tickets')
  })

  it('should select a location', () => {
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
  })

  it('should select a date and time slot', () => {
    // Select location
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
    
    // Select date - click on the number 1 (April 1)
    cy.contains('1').click()
    cy.contains('Selected Date: Wednesday, April 1, 2026').should('be.visible')
    
    // Time slots appear automatically - select first time slot
    cy.contains('9:00 AM - 9:30 AM').click()
    cy.contains('Selected Time: 9:00 AM - 9:30 AM').should('be.visible')
    
    // Verify Children info page appears
    cy.contains('Children').should('be.visible')
  })

  it('should add children information', () => {
    // Navigate through steps
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
    cy.contains('1').click()
    cy.contains('9:00 AM - 9:30 AM').click()
    
    // Add child
    cy.contains('Add Child').click()
    cy.get('input[name="childName"]').type('Jane Doe')
    cy.get('select[name="childAge"]').select('8')
    cy.contains('Continue').click()
    
    cy.contains('Waiver').should('be.visible')
  })

  it('should accept waiver and proceed to payment', () => {
    // Navigate through all steps
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
    cy.contains('1').click()
    cy.contains('9:00 AM - 9:30 AM').click()
    cy.contains('Add Child').click()
    cy.get('input[name="childName"]').type('Jane Doe')
    cy.get('select[name="childAge"]').select('8')
    cy.contains('Continue').click()
    
    // Accept waiver
    cy.contains('I agree to the waiver').click()
    cy.contains('Continue').click()
    
    cy.contains('Payment').should('be.visible')
  })
})