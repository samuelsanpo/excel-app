import { prisma } from "@/lib/db";
import { Member } from "@/types/member.dto";

export default async function Table() {
  const members: Member[] = await prisma.member.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (members.length === 0) {
    return (
      <div className="text-center p-10 border-2 border-dashed border-gray-300 rounded-lg">
        <p className="text-gray-500">No data available. Please upload a CSV file.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {["Name", "Email", "Address", "DOB", "SSN", "Phone"].map((header) => (
              <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {members.map((member: Member) => (
            <tr key={member.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {member.firstName} {member.lastName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.address}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.dob}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.ssn}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{member.phoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}