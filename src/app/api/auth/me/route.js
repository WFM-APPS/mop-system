import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto";

export async function GET(req) {
  try {
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Token ausente" }, { status: 401 });
    }

    const decoded = jwt.verify(token, SECRET);

    return NextResponse.json({ user: decoded });
  } catch {
    return NextResponse.json({ error: "Token inválido" }, { status: 401 });
  }
}
