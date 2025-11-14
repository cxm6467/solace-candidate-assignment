import { NextRequest } from "next/server";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { Advocate } from "@/app/types/advocate";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

type CreateAdvocateInput = Omit<Advocate, "id" | "createdAt" | "phoneNumber"> & {
  phoneNumber: string;
};

/**
 * GET /api/advocates
 * Retrieves all advocates from the database
 * @returns JSON response with advocates data and cache headers
 */
export async function GET() {
  const data = await db.select().from(advocates);

  return Response.json(
    { data },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    }
  );
}

/**
 * POST /api/advocates
 * Creates a new advocate in the database
 * @param request - Next.js request object containing advocate data
 * @returns JSON response with created advocate or error
 */
export async function POST(request: NextRequest) {
  try {
    const body: CreateAdvocateInput = await request.json();

    if (!body.firstName || !body.lastName || !body.city || !body.degree) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!body.specialties || body.specialties.length === 0) {
      return Response.json(
        { error: "At least one specialty is required" },
        { status: 400 }
      );
    }

    if (!body.phoneNumber || typeof body.yearsOfExperience !== "number") {
      return Response.json(
        { error: "Invalid phone number or years of experience" },
        { status: 400 }
      );
    }

    const phoneNumberNumeric = parseInt(body.phoneNumber.replace(/\D/g, ""), 10);

    const [newAdvocate] = await db
      .insert(advocates)
      .values({
        firstName: body.firstName,
        lastName: body.lastName,
        city: body.city,
        degree: body.degree,
        specialties: body.specialties,
        yearsOfExperience: body.yearsOfExperience,
        phoneNumber: phoneNumberNumeric,
      })
      .returning();

    return Response.json(
      { data: newAdvocate },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating advocate:", error);
    return Response.json(
      { error: "Failed to create advocate" },
      { status: 500 }
    );
  }
}
