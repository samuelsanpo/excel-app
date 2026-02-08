"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { MemberCSVSchema, ActionResponse } from "@/types/member.dto";
import { mapCSVToDatabase } from "@/lib/mapper";
import Papa from "papaparse";

export async function uploadBookOfBusiness(formData: FormData): Promise<ActionResponse> {
  try {
    // Extract file from form data
    const file = formData.get("file") as File;
    if (!file) return { success: false, error: "No file provided" };

    // Parse CSV content to JSON objects
    const text = await file.text();
    const { data } = Papa.parse(text, { header: true, skipEmptyLines: true });

    // Validate structure via DTO/Zod and map to database schema
    const validatedData = data.map((row) => {
      const parsed = MemberCSVSchema.parse(row); 
      return mapCSVToDatabase(parsed);
    });

    await prisma.$transaction([
      prisma.member.deleteMany(),
      prisma.member.createMany({ data: validatedData }),
    ]);

    // Refresh the UI cache
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Upload Error:", error);
    return { success: false, error: "Failed to process the file correctly" };
  }
}