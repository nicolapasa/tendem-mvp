import { NextResponse } from "next/server";
import { features } from "../../../data/Features";

export async function GET() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      success: true,
      data: features,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to load features",
      },
      { status: 500 }
    );
  }
}