import bcrypt from "bcryptjs";
import { getDB, saveDB } from "../../../../lib/db";

export async function POST(req) {
  const { nome, email, senha, empresas, editor, admin } = await req.json();

  const db = getDB();

  const userExists = db.users.find(u => u.email === email);
  if (userExists) {
    return Response.json({ error: "Usuário já existe" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(senha, 10);

  db.users.push({
    id: Date.now().toString(),
    nome,
    email,
    senha: hashedPassword,
    empresas,
    editor,
    admin,
  });

  saveDB(db);

  return Response.json({ message: "Usuário criado com sucesso" });
}
