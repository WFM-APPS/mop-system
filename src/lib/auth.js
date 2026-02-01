import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "segredo_super_secreto";

export function gerarToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      empresas: JSON.parse(user.empresas),
      editor: user.editor,
      admin: user.admin,
    },
    SECRET,
    { expiresIn: "8h" }
  );
}

export function verificarToken(token) {
  return jwt.verify(token, SECRET);
}
