import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const port = process.env.PORT || 8080;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server is running!");
});

interface UserPayload {
  name: string;
  email: string;
}

app.post("/users", (req: Request<{}, {}, UserPayload>, res: Response) => {
  const { name, email } = req.body;
  res.status(201).json({ message: `Created user ${name} (${email})` });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
