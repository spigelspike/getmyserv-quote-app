import request from "supertest";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import { app } from "../src/app";
import { prisma } from "../src/lib/prisma";

const createdRequestIds: number[] = [];

function trackRequest(id: number): number {
  createdRequestIds.push(id);
  return id;
}

afterEach(async () => {
  if (createdRequestIds.length > 0) {
    const idsToDelete = createdRequestIds.splice(0, createdRequestIds.length);
    await prisma.request.deleteMany({
      where: { id: { in: idsToDelete } },
    });
  }
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("GetMyServ Request a Quote API", () => {
  it("GET /api/health confirms PostgreSQL connectivity", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", database: "connected" });
  });

  it("POST /api/requests creates a valid request, auto-derives categoryGroup, and persists in PostgreSQL", async () => {
    const res = await request(app)
      .post("/api/requests")
      .send({
        title: "  Service split AC unit in bedroom  ",
        category: "Cooling & AC",
        budgetAed: 420,
        city: "Dubai",
        extraField: "should-be-stripped",
      });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      title: "Service split AC unit in bedroom",
      category: "Cooling & AC",
      categoryGroup: "Home & Living",
      budgetAed: 420,
      city: "Dubai",
      quoteCount: 0,
    });
    expect(typeof res.body.data.id).toBe("number");
    expect(typeof res.body.data.createdAt).toBe("string");
    expect(res.body.data).not.toHaveProperty("extraField");

    const id = trackRequest(res.body.data.id);

    const persisted = await prisma.request.findUnique({ where: { id } });
    expect(persisted).not.toBeNull();
    expect(persisted?.title).toBe("Service split AC unit in bedroom");
    expect(persisted?.categoryGroup).toBe("Home & Living");
    expect(persisted?.budgetAed).toBe(420);
  });

  it("POST /api/requests auto-derives Cars & Auto group for Car Wash & Detailing", async () => {
    const res = await request(app).post("/api/requests").send({
      title: "Premium ceramic interior car wash",
      category: "Car Wash & Detailing",
      budgetAed: 240,
      city: "Dubai",
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      category: "Car Wash & Detailing",
      categoryGroup: "Cars & Auto",
      budgetAed: 240,
      city: "Dubai",
      quoteCount: 0,
    });

    const id = trackRequest(res.body.data.id);
    const persisted = await prisma.request.findUnique({ where: { id } });
    expect(persisted?.categoryGroup).toBe("Cars & Auto");
  });

  it("POST /api/requests rejects invalid inputs with 400 and descriptive fieldErrors", async () => {
    const baseInvalid = await request(app)
      .post("/api/requests")
      .send({
        title: "   ",
        category: "InvalidCat",
        budgetAed: -50,
        city: "UnknownCity",
      });

    expect(baseInvalid.status).toBe(400);
    expect(baseInvalid.body.error).toBe("Validation failed");
    expect(baseInvalid.body.fieldErrors).toHaveProperty("title");
    expect(baseInvalid.body.fieldErrors).toHaveProperty("category");
    expect(baseInvalid.body.fieldErrors).toHaveProperty("budgetAed");
    expect(baseInvalid.body.fieldErrors).toHaveProperty("city");

    for (const badBudget of [150.5, "", 0, "abc", null, true]) {
      const res = await request(app).post("/api/requests").send({
        title: "Valid test service title",
        category: "Handyman",
        budgetAed: badBudget,
        city: "Dubai",
      });
      expect(res.status).toBe(400);
      expect(res.body.fieldErrors?.budgetAed).toMatch(
        /whole number between AED 1 and AED 1,000,000/i
      );
    }
  });

  it("POST /api/requests returns clean 400 JSON on malformed JSON payload", async () => {
    const res = await request(app)
      .post("/api/requests")
      .set("Content-Type", "application/json")
      .send('{"title": "Broken JSON"');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid JSON payload" });
  });

  it("GET /api/requests?category=Cooling+%26+AC filters accurately and returns exact quoteCount from quotes table", async () => {
    const coolingRes = await request(app).post("/api/requests").send({
      title: "Test cooling filter check request",
      category: "Cooling & AC",
      budgetAed: 550,
      city: "Dubai",
    });
    expect(coolingRes.status).toBe(201);
    const coolingId = trackRequest(coolingRes.body.data.id);

    const handymanRes = await request(app).post("/api/requests").send({
      title: "Test handyman filter exclusion request",
      category: "Handyman",
      budgetAed: 300,
      city: "Sharjah",
    });
    expect(handymanRes.status).toBe(201);
    const handymanId = trackRequest(handymanRes.body.data.id);

    await prisma.quote.createMany({
      data: [
        {
          requestId: coolingId,
          providerName: "Test Cool Pro 1",
          amountAed: 520,
          message: "Can inspect and service tomorrow morning.",
        },
        {
          requestId: coolingId,
          providerName: "Test Cool Pro 2",
          amountAed: 540,
          message: "Includes gas refill check and coil cleaning.",
        },
      ],
    });

    const filtered = await request(app).get("/api/requests?category=Cooling+%26+AC");
    expect(filtered.status).toBe(200);
    expect(Array.isArray(filtered.body.data)).toBe(true);

    const items = filtered.body.data as Array<{
      id: number;
      category: string;
      categoryGroup: string;
      quoteCount: number;
    }>;

    expect(items.length).toBeGreaterThanOrEqual(1);
    expect(items.every((item) => item.category === "Cooling & AC")).toBe(true);
    expect(items.some((item) => item.id === handymanId)).toBe(false);

    const createdItem = items.find((item) => item.id === coolingId);
    expect(createdItem).toBeDefined();
    expect(createdItem?.categoryGroup).toBe("Home & Living");
    expect(createdItem?.quoteCount).toBe(2);

    const allRes = await request(app).get("/api/requests?category=All");
    expect(allRes.status).toBe(200);
    expect(
      (allRes.body.data as Array<{ id: number }>).some(
        (item) => item.id === handymanId
      )
    ).toBe(true);
  });

  it("GET /api/requests?group=Cars+%26+Auto filters by group and rejects invalid group with 400", async () => {
    const carRes = await request(app).post("/api/requests").send({
      title: "Test SUV detailing wash request",
      category: "Car Wash & Detailing",
      budgetAed: 190,
      city: "Abu Dhabi",
    });
    expect(carRes.status).toBe(201);
    const carId = trackRequest(carRes.body.data.id);

    const homeRes = await request(app).post("/api/requests").send({
      title: "Test handyman shelf mount request",
      category: "Handyman",
      budgetAed: 180,
      city: "Dubai",
    });
    expect(homeRes.status).toBe(201);
    const homeId = trackRequest(homeRes.body.data.id);

    const filtered = await request(app).get("/api/requests?group=Cars+%26+Auto");
    expect(filtered.status).toBe(200);
    const items = filtered.body.data as Array<{
      id: number;
      categoryGroup: string;
    }>;
    expect(items.length).toBeGreaterThanOrEqual(1);
    expect(items.every((item) => item.categoryGroup === "Cars & Auto")).toBe(true);
    expect(items.some((item) => item.id === carId)).toBe(true);
    expect(items.some((item) => item.id === homeId)).toBe(false);

    const allGroup = await request(app).get("/api/requests?group=All");
    expect(allGroup.status).toBe(200);
    expect(
      (allGroup.body.data as Array<{ id: number }>).some((item) => item.id === homeId)
    ).toBe(true);

    const invalidGroup = await request(app).get("/api/requests?group=UnknownGroup");
    expect(invalidGroup.status).toBe(400);
    expect(invalidGroup.body.error).toBe("Invalid category group");
    expect(invalidGroup.body.fieldErrors?.group).toContain("UnknownGroup");
  });

  it("GET /api/requests?q=battery searches case-insensitively across title, category, group, and city", async () => {
    const batteryRes = await request(app).post("/api/requests").send({
      title: "Emergency dead BATTERY jumpstart test",
      category: "Tyres & Battery",
      budgetAed: 200,
      city: "Fujairah",
    });
    expect(batteryRes.status).toBe(201);
    const batteryId = trackRequest(batteryRes.body.data.id);

    const paintingRes = await request(app).post("/api/requests").send({
      title: "Repaint spare bedroom ceiling",
      category: "Painting",
      budgetAed: 750,
      city: "Ajman",
    });
    expect(paintingRes.status).toBe(201);
    const paintingId = trackRequest(paintingRes.body.data.id);

    const searchByTitle = await request(app).get("/api/requests?q=battery");
    expect(searchByTitle.status).toBe(200);
    const titleItems = searchByTitle.body.data as Array<{ id: number }>;
    expect(titleItems.some((item) => item.id === batteryId)).toBe(true);
    expect(titleItems.some((item) => item.id === paintingId)).toBe(false);

    const searchByCity = await request(app).get("/api/requests?q=fujairah");
    expect(searchByCity.status).toBe(200);
    const cityItems = searchByCity.body.data as Array<{ id: number }>;
    expect(cityItems.some((item) => item.id === batteryId)).toBe(true);
    expect(cityItems.some((item) => item.id === paintingId)).toBe(false);
  });

  it("GET /api/requests?category=UnknownCategory returns 400 with a clear error message", async () => {
    const res = await request(app).get("/api/requests?category=UnknownCategory");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Invalid category filter");
    expect(res.body.fieldErrors?.category).toContain("UnknownCategory");
  });

  it("POST /api/requests/:id/quotes creates a quote, increments quoteCount, and returns 404 for non-existent request ID", async () => {
    const createRes = await request(app).post("/api/requests").send({
      title: "Replace bathroom shower mixer",
      category: "Plumbing",
      budgetAed: 400,
      city: "Abu Dhabi",
    });
    expect(createRes.status).toBe(201);
    const requestId = trackRequest(createRes.body.data.id);

    const quoteRes = await request(app)
      .post(`/api/requests/${requestId}/quotes`)
      .send({
        providerName: "Emirates Flow Plumbing",
        amountAed: 380,
        message: "I can supply sealant and install the new mixer today.",
      });

    expect(quoteRes.status).toBe(201);
    expect(quoteRes.body.quoteCount).toBe(1);
    expect(quoteRes.body.data).toMatchObject({
      requestId,
      providerName: "Emirates Flow Plumbing",
      amountAed: 380,
      message: "I can supply sealant and install the new mixer today.",
    });

    const detailRes = await request(app).get(`/api/requests/${requestId}`);
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.data.categoryGroup).toBe("Home & Living");
    expect(detailRes.body.data.quoteCount).toBe(1);
    expect(detailRes.body.data.quotes).toHaveLength(1);

    const missingRes = await request(app)
      .post("/api/requests/999999999/quotes")
      .send({
        providerName: "Emirates Flow Plumbing",
        amountAed: 380,
        message: "Testing non-existent request ID handling.",
      });
    expect(missingRes.status).toBe(404);
    expect(missingRes.body.error).toBe("Request not found");

    const invalidIdRes = await request(app).get("/api/requests/not-a-number");
    expect(invalidIdRes.status).toBe(400);
    expect(invalidIdRes.body.error).toBe("Invalid request ID");
  });
});
