const request = require("supertest");
const app = require("../src/index");
const { tasks } = require("../src/store/tasks");

describe("Tasks API", () => {
  // Clear the tasks array before each test to ensure test isolation
  beforeEach(() => {
    tasks.length = 0;
  });

  it("should create a new task", async () => {
    const res = await request(app).post("/tasks").send({ title: "Test Task" });
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe("Test Task");
    expect(res.body.data.completed).toBe(false);
  });

  it("should retrieve tasks", async () => {
    tasks.push({ id: "123", title: "Existing", completed: false, createdAt: new Date().toISOString() });
    const res = await request(app).get("/tasks");
    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].title).toBe("Existing");
  });

  it("should update a task", async () => {
    tasks.push({ id: "123", title: "Existing", completed: false, createdAt: new Date().toISOString() });
    const res = await request(app).patch("/tasks/123").send({ completed: true });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.completed).toBe(true);
  });

  it("should delete a task", async () => {
    tasks.push({ id: "123", title: "To Delete", completed: false, createdAt: new Date().toISOString() });
    const res = await request(app).delete("/tasks/123");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(tasks.length).toBe(0);
  });
});
