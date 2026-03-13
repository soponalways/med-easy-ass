"use client";

import { useCallback, useEffect, useState } from "react";
import FilterBar from "@/components/FilterBar";
import PatientCard from "@/components/PatientCard";
import PatientTable from "@/components/PatientTable";
import { ApiResponse, Patient } from "@/lib/types";
import Pagination from "@/components/Pagination";
import Image from "next/image";

export default function Home() {

  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State for filters and pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBy, setFilterBy] = useState("medical_issue");
  const [filterValue, setFilterValue] = useState("");
  const [sortBy, setSortBy] = useState("patient_id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(8);
  const [view, setView] = useState<"table" | "card">("table");

  // Fetch patients from API
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: itemsPerPage.toString(),
        search: searchTerm,
        sortBy,
        sortOrder,
        filterBy,
        filterValue,
      });

      const response = await fetch(`/api/data?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch patients");
      }

      const data: ApiResponse = await response.json();
      setPatients(data.patients);
      setTotalPages(Math.ceil(data.total / itemsPerPage));
      setTotalItems(data.total);
      setCurrentPage(data.page);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    itemsPerPage,
    searchTerm,
    sortBy,
    sortOrder,
    filterBy,
    filterValue,
  ]);

  // Effect to fetch patients when filters change
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Reset page to 1 when filters change (except pagination)
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterBy, filterValue, sortBy, sortOrder]);

  // Handlers for user interactions
  const handleSearch = (search: string) => {
    setSearchTerm(search);
  };

  const handleSort = (sortBy: string, sortOrder: "asc" | "desc") => {
    setSortBy(sortBy);
    setSortOrder(sortOrder);
  };

  const handleFilter = (filterBy: string, filterValue: string) => {
    setFilterBy(filterBy);
    setFilterValue(filterValue);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };


  const getActiveFiltersCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (filterValue) count++;
    return count;
  };

  return (
    <div className="page-background">
      {/* Header Section */}
      <div className="relative medical-header bg-blue-400 py-4 md:py-5 lg:py-6 ">
        <div className="absolute right-4"><Image width={400} height={40} alt="" src={'/header.png'}></Image></div>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-white">Patient Directory</h1>
              <p className="text-xl opacity-90 text-white">
                {totalItems} Patient{totalItems !== 1 ? "s" : ""} Found
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle Section */}
      <div className="view-toggle-container flex items-center justify-between">
        <div className="max-w-7xl w-full">
          <FilterBar
            view={view}
            setView={setView}
            search={searchTerm}
            setSearch={handleSearch}
            sort={sortBy}
            setSort={setSortBy}
            filter={getActiveFiltersCount()}
            handleSort={handleSort}
            handleFilter={handleFilter}
          />
        </div>
      </div>

      {/* Patient Cards Grid */}
      <div className="max-w-7xl mx-auto">
        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">Error: {error}</p>
            <button
              onClick={fetchPatients}
              className="mt-2 text-red-600 hover:text-red-800 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 animate-spin mx-auto text-blue-500 mb-4" />
              <p className="text-gray-600">Loading patients...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Patient Grid */}
            {patients?.length > 0 ? (
              view === "card" ? (
                <div className="mx-5 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {patients.map((patient: any) => (
                    <PatientCard key={patient.patient_id} patient={patient} />
                  ))}
                </div>
              ) : (
                <PatientTable patients={patients} />
              )
            ) : (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <p className="text-gray-500 text-lg">
                  No patients found matching your criteria.
                </p>
                <p className="text-gray-400 mt-2">
                  Try adjusting your search or filters.
                </p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                total={totalPages}
                limit={10}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}