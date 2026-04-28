describe('Debug Birthday Party', () => {
  
  it('should show what happens on Birthday Party page', () => {
    cy.visit('/')
    cy.contains('Book Birthday Party').click()
    
    // Wait for page to load
    cy.wait(3000)
    
    // Take screenshot
    cy.screenshot('birthday-page')
    
    // Log all text on page
    cy.get('body').then(($body) => {
      cy.log('Page text:', $body.text().substring(0, 1000))
    })
    
    // Check what elements exist
    cy.get('button, a, div[role="button"]').then(($els) => {
      cy.log(`Found ${$els.length} clickable elements`)
      $els.each((i, el) => {
        if (el.innerText && el.innerText.trim()) {
          cy.log(`Element ${i}: "${el.innerText.trim()}"`)
        }
      })
    })
    
    cy.pause()
  })
})