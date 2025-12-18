import { CreateMillsSchemaType } from "@/types/Database/validation";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export async function postCreateMills(data: CreateMillsSchemaType) {
    return axios.post(`${API_BASE_URL}/api/database/mills`, data);
}

export async function putUpdateMills(data: CreateMillsSchemaType, id: string) {
    return axios.post(`${API_BASE_URL}/api/database/mills/${id}`, data);
}

export async function getAllMills() {
    return axios.get(`${API_BASE_URL}/api/database/mills`);
}

export async function getDetailMills(id: string) {
    return axios.get(`${API_BASE_URL}/api/database/mills/${id}`);
}

export async function deleteMills (id: string) {
    return axios.delete(`${API_BASE_URL}/api/database/mills/${id}`);
}