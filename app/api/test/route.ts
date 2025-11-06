import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    return NextResponse.json({
      message: "Database Connected!",
      result: rows,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "DB Connection Error", error },
      { status: 500 }
    );
  }
}
