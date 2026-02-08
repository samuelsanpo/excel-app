import { z } from "zod";

// Schema for validation
export const MemberCSVSchema = z.object({
  First_name: z.string().min(1),
  Second_name: z.string().min(1),
  Email: z.string().email(),
  Address: z.string().min(1),
  DOB: z.string().min(1),
  SSN: z.string().min(1),
  Phone_Number: z.string().min(1),
});

export type MemberCSVDTO = z.infer<typeof MemberCSVSchema>;

// Inteface for UI 
export interface Member {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  dob: string;
  ssn: string;
  phoneNumber: string;
  createdAt: Date;
}

export type ActionResponse = {
  success: boolean;
  error?: string;
};