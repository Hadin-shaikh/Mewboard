import { Hono } from "hono";
import { cors } from "@hono/cors";
import { db } from "./db/db";
import { tasks } from "./db/schema";
import { eq } from "drizzle-orm";

const app = new Hono();

// Enable CORS for frontend access
app.use("/*", cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
}));

// Health check endpoint
app.get("/", (c) => {
  return c.json({ message: "ECHO Tasks API - Running" });
});

// GET all tasks
app.get("/api/tasks", async (c) => {
  try {
    const allTasks = await db.select().from(tasks);

    // Transform to match frontend Task interface
    const formattedTasks = allTasks.map(task => ({
      id: task.taskId,
      type: task.type,
      title: task.title,
      description: task.description,
      schedule: task.schedule,
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
    }));

    return c.json(formattedTasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return c.json({ error: "Failed to fetch tasks" }, 500);
  }
});

// GET single task by ID
app.get("/api/tasks/:id", async (c) => {
  try {
    const taskId = c.req.param("id");
    const task = await db
      .select()
      .from(tasks)
      .where(eq(tasks.taskId, taskId))
      .limit(1);

    if (task.length === 0) {
      return c.json({ error: "Task not found" }, 404);
    }

    const formattedTask = {
      id: task[0].taskId,
      type: task[0].type,
      title: task[0].title,
      description: task[0].description,
      schedule: task[0].schedule,
      completed: task[0].completed,
      createdAt: task[0].createdAt.toISOString(),
    };

    return c.json(formattedTask);
  } catch (error) {
    console.error("Error fetching task:", error);
    return c.json({ error: "Failed to fetch task" }, 500);
  }
});

// POST create new task
app.post("/api/tasks", async (c) => {
  try {
    const body = await c.req.json();

    // Validate required fields
    if (!body.title || !body.type) {
      return c.json({ error: "Title and type are required" }, 400);
    }

    // Validate task type
    if (!["routine", "medicine", "cognitive"].includes(body.type)) {
      return c.json({ error: "Invalid task type" }, 400);
    }

    // Generate unique task ID
    const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const newTask = await db
      .insert(tasks)
      .values({
        taskId,
        type: body.type,
        title: body.title,
        description: body.description || null,
        schedule: body.schedule || null,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    const formattedTask = {
      id: newTask[0].taskId,
      type: newTask[0].type,
      title: newTask[0].title,
      description: newTask[0].description,
      schedule: newTask[0].schedule,
      completed: newTask[0].completed,
      createdAt: newTask[0].createdAt.toISOString(),
    };

    return c.json(formattedTask, 201);
  } catch (error) {
    console.error("Error creating task:", error);
    return c.json({ error: "Failed to create task" }, 500);
  }
});

// PUT update task
app.put("/api/tasks/:id", async (c) => {
  try {
    const taskId = c.req.param("id");
    const body = await c.req.json();

    // Check if task exists
    const existingTask = await db
      .select()
      .from(tasks)
      .where(eq(tasks.taskId, taskId))
      .limit(1);

    if (existingTask.length === 0) {
      return c.json({ error: "Task not found" }, 404);
    }

    // Validate task type if provided
    if (body.type && !["routine", "medicine", "cognitive"].includes(body.type)) {
      return c.json({ error: "Invalid task type" }, 400);
    }

    const updatedTask = await db
      .update(tasks)
      .set({
        ...(body.type && { type: body.type }),
        ...(body.title && { title: body.title }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.schedule !== undefined && { schedule: body.schedule }),
        ...(body.completed !== undefined && { completed: body.completed }),
        updatedAt: new Date(),
      })
      .where(eq(tasks.taskId, taskId))
      .returning();

    const formattedTask = {
      id: updatedTask[0].taskId,
      type: updatedTask[0].type,
      title: updatedTask[0].title,
      description: updatedTask[0].description,
      schedule: updatedTask[0].schedule,
      completed: updatedTask[0].completed,
      createdAt: updatedTask[0].createdAt.toISOString(),
    };

    return c.json(formattedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    return c.json({ error: "Failed to update task" }, 500);
  }
});

// PATCH toggle task completion
app.patch("/api/tasks/:id/complete", async (c) => {
  try {
    const taskId = c.req.param("id");

    // Check if task exists
    const existingTask = await db
      .select()
      .from(tasks)
      .where(eq(tasks.taskId, taskId))
      .limit(1);

    if (existingTask.length === 0) {
      return c.json({ error: "Task not found" }, 404);
    }

    // Toggle completion status
    const updatedTask = await db
      .update(tasks)
      .set({
        completed: !existingTask[0].completed,
        updatedAt: new Date(),
      })
      .where(eq(tasks.taskId, taskId))
      .returning();

    const formattedTask = {
      id: updatedTask[0].taskId,
      type: updatedTask[0].type,
      title: updatedTask[0].title,
      description: updatedTask[0].description,
      schedule: updatedTask[0].schedule,
      completed: updatedTask[0].completed,
      createdAt: updatedTask[0].createdAt.toISOString(),
    };

    return c.json(formattedTask);
  } catch (error) {
    console.error("Error toggling task completion:", error);
    return c.json({ error: "Failed to toggle task completion" }, 500);
  }
});

// DELETE task
app.delete("/api/tasks/:id", async (c) => {
  try {
    const taskId = c.req.param("id");

    // Check if task exists
    const existingTask = await db
      .select()
      .from(tasks)
      .where(eq(tasks.taskId, taskId))
      .limit(1);

    if (existingTask.length === 0) {
      return c.json({ error: "Task not found" }, 404);
    }

    await db.delete(tasks).where(eq(tasks.taskId, taskId));

    return c.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    return c.json({ error: "Failed to delete task" }, 500);
  }
});

export default app;

