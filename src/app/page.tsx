import UploadForm from "@/components/UploadForm";
import Table from "@/components/Table";
import { Suspense } from "react";
import ClearButton from "@/components/ClearButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Book of Business</h1>
          <p className="mt-2 text-gray-600">Upload and manage your data.</p>
        </header>

        <UploadForm />

        <div className="flex flex-row justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Data</h2>
          <ClearButton />
        </div>

        <Suspense fallback={
          <div className="flex justify-center p-10">
            <p className="text-gray-500 animate-pulse">Loading data...</p>
          </div>
        }>
          <Table />
        </Suspense>
      </div>
    </main>
  );
}