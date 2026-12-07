import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import db from "../../../../../lib/db";
import * as jwt from "jsonwebtoken";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    const query = `SELECT id, name, email, password FROM USERS WHERE email = ?`;
    const [user] = await db.query(query, [email]);
    const [userData] = user;

    if (!userData) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const {
      id: dbuserId,
      name: dbUserName,
      email: dbUserEmail,
      password: dbpassword,
    } = userData;

    const isPasswordValid = await bcrypt.compare(password, dbpassword);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return NextResponse.json(
        { message: "Server configuration error" },
        { status: 500 }
      );
    }

    const token = jwt.sign(
      { id: dbuserId, email: dbUserEmail, name: dbUserName },
      secret,
      { expiresIn: "1h" }
    );

    return NextResponse.json({
      message: "Logged in successfully.",
      user: { id: dbuserId, name: dbUserName, email: dbUserEmail },
      token,
    });
  } catch {
    return NextResponse.json(
      { message: "Authentication error" },
      { status: 500 }
    );
  }
}
