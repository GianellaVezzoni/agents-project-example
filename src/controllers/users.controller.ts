import { Request, Response } from "express";
import { getUsers } from "../services/users.service.js";

export function getUsersController(req: Request, res: Response): void {
  try {
    const users = getUsers();
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
