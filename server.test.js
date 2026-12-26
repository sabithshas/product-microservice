const request = require("supertest");
const app = require("./server");

describe("Product API Tests", () => {

  test("GET all products should return 200", async () => {
    const response = await request(app).get("/products");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("GET product by ID should return 200", async () => {
    const response = await request(app).get("/products/101");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Wireless Headphones");
  });

  test("GET missing product should return 404", async () => {
    const response = await request(app).get("/products/999");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Product not found");
  });

  test("POST valid product should return 201", async () => {
    const response = await request(app)
      .post("/products")
      .send({
        name: "Laptop",
        price: 899.99,
        category: "Electronics",
        availability: true,
        region: "US-East"
      });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("Laptop");
  });

  test("POST invalid product should return 400", async () => {
    const response = await request(app)
      .post("/products")
      .send({
        name: "",
        price: -10
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid product data");
  });

});