const BASE_URL = 'https://booking.ballnbounce.com';
const ADMIN_EMAIL = 'maksym@skorubski.com';
const ADMIN_PASSWORD = 'VivaLasVegas';

const newCustomer = {
  firstName: 'Joe',
  lastName: 'Tester',
  email: 'josephoadagba@mailinator.com',
  phone: '07074261439',
  address: 'SALAMI CRESCENT',
  city: 'MAGBORO',
  state: 'Alabama',
  zipCode: '12110',
};

describe('Ball N Bounce Website - Homepage Navigation', () => {
  
  beforeEach(() => {
    cy.visit('/')
  })

  it('should load homepage with all key elements', () => {
    cy.title().should('include', 'Ball N Bounce')
    cy.contains('Welcome to Ball N Bounce').should('be.visible')
    cy.contains('Indoor playground management system').should('be.visible')
    cy.url().should('eq', 'https://ballnbounce.vercel.app/')
  })

  it('should display all four navigation buttons', () => {
    cy.contains('Day Pass & Membership Purchase').should('be.visible')
    cy.contains('Book Birthday Party').should('be.visible')
    cy.contains('Admin Login').should('be.visible')
    cy.contains('Employee Login').should('be.visible')
  })

  it('should navigate to Day Pass page', () => {
    cy.contains('Day Pass & Membership Purchase').click()
    cy.url().should('include', '/tickets')
    cy.contains('Book Your Visit').should('be.visible')
  })

  it('should navigate to Birthday Party page', () => {
    cy.contains('Book Birthday Party').click()
    cy.url().should('include', '/birthday-party')
    cy.contains('Select Your Party Location').should('be.visible')
  })

  it('should navigate to Admin Login page', () => {
    cy.contains('Admin Login').click()
    cy.url().should('include', '/login')
    cy.contains('Admin Login').should('be.visible')
  })

  it('should navigate to Employee Login page', () => {
    cy.contains('Employee Login').click()
    cy.url().should('include', '/employee-login')
    cy.contains('Employee Login').should('be.visible')
  })
})

// =============================================================================
// SUITE 2 – Admin Login Flow
// =============================================================================
describe('2. Admin Login Flow', () => {
  beforeEach(() => {
    cy.visit(BASE_URL)
  })

  it('should navigate to Admin Login page', () => {
    cy.contains('Admin Login').click()
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
  })

  it('should login as admin successfully', () => {
  cy.contains('Admin Login').click()
  cy.get('input[type="email"]').type(ADMIN_EMAIL)
  cy.get('input[type="password"]').type(ADMIN_PASSWORD)
  cy.get('button[type="submit"]').click()

  // Wait for redirect to dashboard
  cy.url({ timeout: 10000 }).should('include', 'dashboard')
  cy.contains('Overview', { timeout: 10000 }).scrollIntoView().should('be.visible')
  })

  it('should show error on invalid credentials', () => {
    cy.contains('Admin Login').click()
    cy.get('input[type="email"]').type('wrong@email.com')
    cy.get('input[type="password"]').type('wrongpassword')
    cy.get('button[type="submit"]').click()
    cy.get('input[type="email"]').should('be.visible')
    // Wait for redirect to dashboard
  cy.url({ timeout: 10000 }).should('include', 'dashboard')
  
  })
})
