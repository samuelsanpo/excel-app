import { MemberCSVDTO } from "@/types/member.dto";
import { Prisma } from "@prisma/client";

export const mapCSVToDatabase = (csv: MemberCSVDTO): Prisma.MemberCreateManyInput => {
  return {
    firstName: csv.First_name,
    lastName: csv.Second_name,
    email: csv.Email,
    address: csv.Address,
    dob: csv.DOB,
    ssn: csv.SSN,
    phoneNumber: csv.Phone_Number,
  };
};