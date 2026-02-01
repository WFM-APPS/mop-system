export const runtime = "nodejs";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { getDB } from "../../../../lib/db";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto";

export async function POST(req) {
  try {
    const body = await req.json();
    const email = body.email;
    const senha = body.senha || body.password; // aceita ambos
    const db = getDB();

    const user = db.users.find(u => u.email === email);
    if (!user) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    const valid = await bcrypt.compare(senha, user.senha);
    if (!valid) {
      return NextResponse.json({ error: "Senha inválida" }, { status: 401 });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, admin: user.admin },
      SECRET,
      { expiresIn: "1d" }
    );

    // cria resposta
    const response = NextResponse.json({ token });

    // 👉 se quiser usar cookie também (opcional)
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: false, // true em produção com HTTPS
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (err) {
    console.error("ERRO LOGIN:", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
