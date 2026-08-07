describe("Pruebas Automatizadas E2E - Catálogo LobitosGames", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000");
  });

  it("Debe cargar la página principal y mostrar el catálogo", () => {
    cy.get("h1").should("contain.text", "LobitosGames");
    cy.get(".game-card").should("have.length.greaterThan", 0);
  });

  it("Debe realizar una búsqueda dinámica de juegos y filtrar los resultados", () => {
    cy.get('input[placeholder*="Buscar"]').type("Zelda");
    cy.wait(500); // Espera el tiempo de debounce
    cy.get(".game-card").first().should("contain.text", "Zelda");
  });
});
