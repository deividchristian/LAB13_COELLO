import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { users } from "../../../../lib/db";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (users.find(u => u.email === email)) {
      return NextResponse.json({ message: "El usuario ya existe" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    users.push({
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json({ message: "Usuario registrado" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error al registrar" }, { status: 500 });
  }
}