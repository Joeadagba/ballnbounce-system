describe('Birthday Party Booking Flow', () => {
  
  beforeEach(() => {
    cy.visit('/')
  })

  it('should navigate to Birthday Party page', () => {
    cy.contains('Book Birthday Party').click()
    cy.url().should('include', '/birthday-party')
    cy.contains('Select Your Party Location').should('be.visible')
  })

  it('should select a location', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
  })

  it('should select an available date', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Selected Location: Beverly').should('be.visible')
    
    // Click on Select Date
    cy.contains('Select Date').click()
    cy.get('button, .calendar-day, [data-date]').contains('1').click()
  })

  it('should select a party package', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Select Date').click()
    cy.get('button, .calendar-day, [data-date]').contains('1').click()
    
    // Select package
    cy.contains('Basic').click()
    cy.contains('Continue').click()
  })

  it('should enter party details', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Select Date').click()
    cy.get('button, .calendar-day, [data-date]').contains('1').click()
    cy.contains('Basic').click()
    
    // Party details
    cy.get('input[name="childName"]').type('Jane Doe')
    cy.get('input[name="childAge"]').type('8')
    cy.get('input[name="guestCount"]').type('10')
    cy.contains('Continue').click()
  })

  it('should add food/cake options', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Select Date').click()
    cy.get('button, .calendar-day, [data-date]').contains('1').click()
    cy.contains('Basic').click()
    cy.get('input[name="childName"]').type('Jane Doe')
    cy.get('input[name="childAge"]').type('8')
    cy.get('input[name="guestCount"]').type('10')
    
    // Add-ons
    cy.contains('Add Cake').click()
    cy.contains('Continue').click()
  })

  it('should provide contact information and submit', () => {
    cy.contains('Book Birthday Party').click()
    cy.contains('Beverly').click()
    cy.contains('Select Date').click()
    cy.get('button, .calendar-day, [data-date]').contains('1').click()
    cy.contains('Basic').click()
    cy.get('input[name="childName"]').type('Jane Doe')
    cy.get('input[name="childAge"]').type('8')
    cy.get('input[name="guestCount"]').type('10')
    cy.contains('Add Cake').click()
    
    // Contact info
    cy.get('input[name="parentName"]').type('John Doe')
    cy.get('input[name="email"]').type('john@example.com')
    cy.get('input[name="phone"]').type('1234567890')
    cy.contains('Submit Booking').click()
    
    // Verify success
    cy.contains('Booking Confirmed').should('be.visible')
  })
})