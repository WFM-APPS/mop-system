import { getDB, saveDB } from "@/lib/db";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto";

export async function POST(req) {
  const token = req.headers.get("authorization")?.split(" ")[1];
  if (!token) return Response.json({ error: "Não autorizado" }, { status: 401 });

  let user;
  try {
    user = jwt.verify(token, SECRET);
  } catch {
    return Response.json({ error: "Token inválido" }, { status: 401 });
  }

  const { titulo, descricao, passos, empresaId } = await req.json();
  const db = getDB();

  const novoProcesso = {
    id: Date.now().toString(),
    titulo,
    descricao,
    passos,
    empresaId,
    criadoPor: user.id
  };

  db.processos.push(novoProcesso);
  saveDB(db);

  return Response.json(novoProcesso);
}

export async function GET(req) {
  const token = req.headers.get("authorization")?.split(" ")[1];
  if (!token) return Response.json({ error: "Não autorizado" }, { status: 401 });

  let user;
  try {
    user = jwt.verify(token, SECRET);
  } catch {
    return Response.json({ error: "Token inválido" }, { status: 401 });
  }

  const db = getDB();

  const processosPermitidos = db.processos.filter(p =>
    user.admin || user.empresas?.includes(p.empresaId)
  );

  return Response.json(processosPermitidos);
}
