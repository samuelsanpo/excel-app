"use client";

import { useState, useTransition } from "react";
import { clearAllMembers } from "@/actions/clear";

export default function ClearButton() {
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const handleClear = () => {
    startTransition(async () => {
      await clearAllMembers();
      setIsOpen(false); 
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        disabled={isPending}
        className={`text-sm font-medium px-4 py-2 rounded-md transition-colors border
          ${isPending 
            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed" 
            : "bg-red-50 text-red-600 hover:bg-red-100 border-red-200 shadow-sm"
          }`}
      >
        {isPending ? "Clearing..." : "Clear All Data"}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-sm w-full mx-4 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
            <p className="text-gray-600 mt-2">
              Are you sure you want to delete all records?
            </p>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                disabled={isPending}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:bg-red-400 transition-colors"
              >
                {isPending ? "Deleting..." : "Delete All"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}