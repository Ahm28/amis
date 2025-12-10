
import { CreateUserAccountSchema } from "@/types/users/validation";
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export async function postCreateUser(data: CreateUserAccountSchema) {
    return axios.post(`${API_BASE_URL}/api/users`, data);
}

export async function getAllUsers() {
    return axios.get(`${API_BASE_URL}/api/users`);
}