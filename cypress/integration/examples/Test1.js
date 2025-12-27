//Cypress - Spec
describe('My First Test Suite', function () {
  it('My first test case', function () {
    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
    cy.get('.search-keyword').type('ca');
    cy.get('.product:visible').should('have.length', 4);

    //Parent Child chaining
    cy.get('.products').find('.product').should('have.length', 4);
    cy.get(':nth-child(4) > .product-action > button').click();
    cy.get('.products').find('.product').eq(2).contains('ADD TO CART').click();

    cy.get('.products')
      .find('.product')
      .each(($e1, index, $list) => {
        const textVeg = $e1.find('h4.product-name').text();

        if (textVeg.includes('Cashews')) {
          cy.wrap($e1).find('button').click();
        }
      });
  });
});
