describe('Debug Date Picker', () => {
  
  it('should show what happens after location selection', () => {
    cy.visit('/')
    cy.contains('Day Pass & Membership Purchase').click()
    
    // Wait for page to stabilize
    cy.wait(2000)
    
    // Click on Beverly
    cy.contains('Beverly').click()
    
    // Wait and then take screenshot manually
    cy.wait(5000)
    
    // Log everything on the page
    cy.document().then((doc) => {
      cy.log('Page title:', doc.title)
      cy.log('Page URL:', doc.URL)
    })
    
    // Check if any date-related text exists
    cy.get('body').then(($body) => {
      const text = $body.text()
      cy.log('Page contains "Date":', text.includes('Date'))
      cy.log('Page contains "Calendar":', text.includes('Calendar'))
      cy.log('Page contains "Loading":', text.includes('Loading'))
      cy.log('Full page text (first 500 chars):', text.substring(0, 500))
    })
    
    // Pause for manual inspection
    cy.pause()
  })
})