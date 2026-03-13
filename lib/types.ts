export interface ApiParams {
    page?: string;
    limit?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    filterBy?: string;
    filterValue?: string;
}

export interface ApiResponse {
    patients: Patient[];
    total: number;
    page: number;
    limit: number;
}


export type Contact = {
    address: string;
    number: string;
    email: string;
};

export type Patient = {
    patient_id: number;
    patient_name: string;
    age: number;
    photo_url: string;
    contact: Contact[];
    medical_issue: string;
};