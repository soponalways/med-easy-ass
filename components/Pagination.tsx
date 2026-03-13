"use client";

import React from "react";

type Props = {
    currentPage: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
};

export default function Pagination({
    currentPage,
    total,
    limit,
    onPageChange,
}: Props) {
    const totalPages = Math.ceil(total / limit);

    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex items-center justify-center gap-2 mt-6">

            {/* Previous */}
            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
                ← Previous
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`px-3 py-2 rounded-md border text-sm
              ${currentPage === page
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        {page.toString().padStart(2, "0")}
                    </button>
                ))}
            </div>

            {/* Next */}
            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
                Next →
            </button>
        </div>
    );
}