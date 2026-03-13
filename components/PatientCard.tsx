import Image from "next/image";
import { FaLocationPin, FaPhone, FaVoicemail } from "react-icons/fa6";

type Contact = {
    address: string;
    number: string;
    email: string;
};

type Patient = {
    patient_id: number;
    patient_name: string;
    age: number;
    photo_url: string;
    contact: Contact[];
    medical_issue: string;
};

export default function PatientCard({ patient }: { patient: Patient }) {
    const contact = patient.contact[0];

    return (
        <div className="max-w-md w-full bg-gray-100 rounded-xl shadow-md border-2 border-blue-400 overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between bg-blue-100 p-4">

                <div className="flex items-center gap-3">
                    <Image
                        src={patient.photo_url || "https://gov.uk/lorem/quisque/ut/erat/curabitur/gravida.xml?iaculis=accumsan&congue=tortor&vivamus=quis&metus=turpis&arcu=sed&adipiscing=ante&molestie=vivamus&hendrerit=tortor&at=duis&vulputate=mattis&vitae=egestas&nisl=metus&aenean=aenean&lectus=fermentum&pellentesque=donec&eget=ut&nunc=mauris&donec=eget&quis=massa&orci=tempor&eget=convallis&orci=nulla&vehicula=neque&condimentum=libero&curabitur=convallis&in=eget&libero=eleifend&ut=luctus&massa=ultricies&volutpat=eu"}
                        alt={patient.patient_name}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover"
                    />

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