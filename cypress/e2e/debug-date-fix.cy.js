describe('Debug Date Selection', () => {
  
  it('should show date picker', () => {
    cy.visit('/')
    cy.contains('Day Pass & Membership Purchase').click()
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
    
    // Look for date elements
    cy.get('body').then(($body) => {
      cy.log('Page contains "Select Date":', $body.text().includes('Select Date'))
    })
    
    // Try to find any clickable date
    cy.get('button').contains('1').click()
    
    cy.pause()
  })
})