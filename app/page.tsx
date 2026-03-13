"use client";

import { useEffect, useState } from "react";
import FilterBar from "@/components/FilterBar";
import PatientCard from "@/components/PatientCard";
import PatientTable from "@/components/PatientTable";

export default function Home() {
  const [patients, setPatients] = useState([]);
  const [view, setView] = useState<"table" | "card">("card");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  // async function fetchPatients() {
  //   const res = await fetch("/api/patients");
  //   const data = await res.json();
  //   setPatients(data.data);
  // }

  async function fetchPatients() {
    try {
      const res = await fetch("/api/data");
      console.log(res)

      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const data = await res.json();
      setPatients(data.data);
    } catch (error) {
      console.error("API Error:", error);
    }
  }
  useEffect(() => {
    fetchPatients();
  }, []);



  const filtered = patients
    .filter((p: any) =>
      p.patient_name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a: any, b: any) => {
      if (sort === "age") return a.age - b.age;
      return a.patient_name.localeCompare(b.patient_name);
    });

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">

      <FilterBar
        view={view}
        setView={setView}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
      />

      {view === "card" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((patient: any) => (
            <PatientCard key={patient.patient_id} patient={patient} />
          ))}
        </div>
      ) : (
        <PatientTable patients={filtered} />
      )}
    </div>
  );
}