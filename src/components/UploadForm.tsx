"use client";

import { useState, useTransition, ChangeEvent, useRef } from "react";
import { uploadBookOfBusiness } from "@/actions/upload";

export default function UploadForm() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [fileSelected, setFileSelected] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileSelected(!!file);
  };

  const handleSubmit = async (formData: FormData) => {
    setMessage(null);
    
    startTransition(async () => {
      const result = await uploadBookOfBusiness(formData);
      
      if (result.success) {
        setMessage("File uploaded and processed successfully!");
        setFileSelected(false);
        
        formRef.current?.reset();
      } else {
        setMessage(result.error || "Something went wrong.");
      }
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Upload Book of Business</h2>
      
      <form 
        ref={formRef}
        action={handleSubmit} 
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <input
          type="file"
          name="file"
          accept=".csv"
          required
          onChange={handleFileChange}
          suppressHydrationWarning
          className="block w-full text-sm text-gray-500 
            file:mr-4 file:py-2 file:px-4 
            file:rounded-full file:border-0 
            file:text-sm file:font-semibold 
            file:bg-blue-50 file:text-blue-700 
            hover:file:bg-blue-100"
        />
        
        <button
          type="submit"
          disabled={isPending || !fileSelected}
          className={`whitespace-nowrap px-6 py-2 rounded-md text-white font-medium transition-all
            ${isPending || !fileSelected 
              ? "bg-gray-300 cursor-not-allowed" 
              : "bg-blue-600 hover:bg-blue-700 shadow-sm active:scale-95"
            }`}
        >
          {isPending ? "Uploading..." : "Upload File"}
        </button>
      </form>

      {message && (
        <p className={`mt-4 text-sm font-medium animate-pulse ${
          message.includes("successfully") ? "text-green-600" : "text-red-600"
        }`}>
          {message}
        </p>
      )}
    </div>
  );
}