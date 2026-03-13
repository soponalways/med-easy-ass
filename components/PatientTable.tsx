import PatientRow from "./PatientRow";

export type Patient = {
    patient_id: number;
    patient_name: string;
    age: number;
    photo_url: string;
    medical_issue: string;
    contact: {
        address?: string;
        number?: string;
        email?: string;
    }[];
};

export default function PatientTable({ patients }: { patients: Patient[] }) {
    return (
        <div className="w-full max-w-svw mx-5 border border-blue-400 drop-shadow-2xl rounded-2xl">
            <table className="w-full overflow-auto text-sm border-collapse">
                <thead>
                    <tr className="text-blue-600 text-left border-b">
                        <th className="py-3 px-2">ID</th>
                        <th className="py-3 px-2">Name</th>
                        <th className="py-3 px-2">Age</th>
                        <th className="py-3 px-2">Medical Issue</th>
                        <th className="py-3 px-2">Address</th>
                        <th className="py-3 px-2">Phone Number</th>
                        <th className="py-3 px-2">Email ID</th>
                    </tr>
                </thead>

                <tbody>
                    {patients.map((p) => {
                        return <PatientRow key={p.patient_id} p={p}></PatientRow>
                    })}
                </tbody>
            </table>
        </div>
    );
}