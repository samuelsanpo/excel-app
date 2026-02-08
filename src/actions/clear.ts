"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { ActionResponse } from "@/types/member.dto";

export async function clearAllMembers(): Promise<ActionResponse> {
  try {
    // Delete all records from the member table
    await prisma.member.deleteMany();
    
    // Purge the Next.js data cache for the home page to reflect changes
    revalidatePath("/"); 
    return { success: true };
  } catch (error) {
    console.error("Clear Data Error:", error);
    return { success: false, error: "Failed to clear the database" };
  }
}