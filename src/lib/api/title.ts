import axios from "axios";
import apiFetch from "./client";
import { CreateTitleSchema } from "@/types/AccessManagement/validation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export const getAllTitle = () => apiFetch('/api/title', { method: 'GET' });

export const postCreateTitle = (data: CreateTitleSchema) => {
    return axios.post(`${API_BASE_URL}/api/title`, data);
}