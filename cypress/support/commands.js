// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

//untuk test api
Cypress.Commands.add('logResponse', (response) => {
  cy.log(`Status: ${response.status}`);
 cy.log(`Body: ${JSON.stringify(response.body, null, 2)}`);
  

  console.log('=== API Response ===');
  console.log('Status:', response.status);
  console.log('Body:', response.body);
  console.log('Duration:', response.duration, 'ms');
  console.log('Headers:', response.headers);
});