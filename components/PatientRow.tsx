import Image from 'next/image';
import React from 'react';
import { Patient } from './PatientTable';
type Props = {
    p: Patient
}
const PatientRow = ({ p }: Props) => {
    const contact = p.contact?.[0] || {};
    return (
        <tr
            key={p.patient_id}
            className="border-b hover:bg-gray-50 transition"
        >
            {/* ID */}
            <td className="py-4 px-2 text-gray-600">
                ID-{p.patient_id.toString().padStart(4, "0")}
            </td>

            {/* Name + Avatar */}
            <td className="py-4 px-2">
                <div className="flex items-center gap-3">
                    <Image
                        src={p.photo_url || "https://gov.uk/lorem/quisque/ut/erat/curabitur/gravida.xml?iaculis=accumsan&congue=tortor&vivamus=quis&metus=turpis&arcu=sed&adipiscing=ante&molestie=vivamus&hendrerit=tortor&at=duis&vulputate=mattis&vitae=egestas&nisl=metus&aenean=aenean&lectus=fermentum&pellentesque=donec&eget=ut&nunc=mauris&donec=eget&quis=massa&orci=tempor&eget=convallis&orci=nulla&vehicula=neque&condimentum=libero&curabitur=convallis&in=eget&libero=eleifend&ut=luctus&massa=ultricies&volutpat=eu"}
                        alt={p.patient_name}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-800">
                        {p.patient_name}
                    </span>
                </div>
            </td>

            {/* Age */}
            <td className="py-4 px-2 text-gray-700">{p.age}</td>

            {/* Medical Issue */}
            <td className="py-4 px-2">
                <IssueBadge issue={p.medical_issue} />
            </td>

            {/* Address */}
            <td className="py-4 px-2 text-gray-700">
                {contact.address || "N/A"}
            </td>

            {/* Phone */}
            <td
                className={`py-4 px-2 ${!contact.number ? "text-red-500" : ""
                    }`}
            >
                {contact.number || "N/A"}
            </td>

            {/* Email */}
            <td
                className={`py-4 px-2 ${!contact.email ? "text-red-500" : ""
                    }`}
            >
                {contact.email || "N/A"}
            </td>

            {/* Arrow */}
            <td className="py-4 px-2 text-right text-gray-500">
                ➜
            </td>
        </tr>
    );
};


export default PatientRow;

function IssueBadge({ issue }: { issue: string }) {
    const colors: Record<string, string> = {
        fever: "bg-red-100 text-red-600 border-red-300",
        headache: "bg-orange-100 text-orange-600 border-orange-300",
        "sore throat": "bg-yellow-100 text-yellow-700 border-yellow-300",
        "sprained ankle": "bg-green-100 text-green-700 border-green-300",
        rash: "bg-pink-100 text-pink-600 border-pink-300",
    };

    const style =
        colors[issue.toLowerCase()] ||
        "bg-gray-100 text-gray-600 border-gray-300";

    return (
        <span
            className={`px-2 py-1 text-xs rounded border capitalize ${style}`}
        >
            {issue}
        </span>
    );
}