import { Patient } from "@/lib/types";
import { FaLocationPin, FaPhone, FaVoicemail } from "react-icons/fa6";


export default function PatientCard({ patient }: { patient: Patient }) {
    const contact = patient.contact[0];


    return (
        <div className="max-w-md w-full bg-gray-100 rounded-xl shadow-md hover:shadow-2xl overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between bg-blue-100 p-4">

                <div className="flex items-center gap-3">
                    <div className="w-12 bg-gray-400 h-12 rounded-full flex text-center items-center">
                        <p className="text-2xl text-center mx-auto">{patient.patient_name[0]}</p>
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-800">
                            {patient.patient_name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            ID-{patient.patient_id.toString().padStart(4, "0")}
                        </p>
                    </div>
                </div>

                <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full">
                    Age: {patient.age}
                </span>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">

                <span className="inline-block text-red-600 border border-red-400 px-2 py-1 text-sm rounded">
                    {patient.medical_issue}
                </span>

                <div className="flex items-center gap-2 text-gray-700 text-sm">
                    <FaLocationPin /> <span>{contact.address}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700 text-sm">
                    <FaPhone /> <span>{contact.number}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700 text-sm">
                    <FaVoicemail /> <span>{contact.email}</span>
                </div>

            </div>
        </div>
    );
}