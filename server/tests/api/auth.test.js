const request = require("supertest");
const app = require("../../server/app");

describe("Pruebas Automatizadas de Autenticación - API LobitosGames", () => {
  it("Debe autenticar al usuario y retornar un token JWT", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "usuario.prueba@example.com",
      password: "Password123!",
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("token");
    expect(typeof response.body.token).toBe("string");
  });

  it("Debe denegar el acceso a un endpoint protegido si no lleva token", async () => {
    const response = await request(app).get("/api/users/profile");

    expect(response.statusCode).toBe(401);
  });
});
