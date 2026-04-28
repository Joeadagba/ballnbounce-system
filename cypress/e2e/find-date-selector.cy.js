describe('Find Date Selector', () => {
  
  it('should identify the date element', () => {
    cy.visit('/')
    cy.contains('Day Pass & Membership Purchase').click()
    cy.contains('Beverly').click()
    
    // Wait for calendar to load
    cy.wait(3000)
    
    // Log all elements that contain numbers
    cy.get('*').then(($els) => {
      $els.each((i, el) => {
        const text = el.innerText
        if (text && text.trim() === '1') {
          cy.log(`Found "1" in: ${el.tagName} class: ${el.className} id: ${el.id}`)
          cy.log(`HTML: ${el.outerHTML}`)
        }
      })
    })
    
    cy.pause()
  })
})
