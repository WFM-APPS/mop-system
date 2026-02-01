export async function POST() {
  const response = Response.json({ message: "Logout feito" });

  response.cookies.set("token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });

  return response;
}

