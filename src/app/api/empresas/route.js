import { getDB } from "@/lib/db";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto";

export async function GET(req) {
  const token = req.cookies.get("token")?.value;
  if (!token) {
    return Response.json({ error: "Não autorizado" }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    const db = getDB();

    // Filtra só empresas que o usuário tem acesso
    const empresas = db.empresas.filter(e =>
      decoded.admin || decoded.editor
        ? decoded.admin
          ? true
          : decoded.editor && true
        : false
    );

    return Response.json(empresas);
  } catch {
    return Response.json({ error: "Token inválido" }, { status: 401 });
  }
}
