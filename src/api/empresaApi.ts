import api from ".";
import { AxiosError } from "axios";
import type { EmpresaAttributes } from "my-types";
import type { newEmpresaInput } from "my-types";

// Define la forma de la respuesta del backend
interface ApiResponse<T> {
  payload: T;
}

export const getAllEmpresas = async (): Promise<EmpresaAttributes[]> => {
  try {
    const res = await api.get<ApiResponse<EmpresaAttributes[]>>("/empresa");
    console.log(res.data)
    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;

    console.error("Error fetching products:", err.message);

    // Puedes lanzar el error para manejarlo en UI
    throw err;
  }
};

export const createEmpresa = async (data: newEmpresaInput): Promise<EmpresaAttributes> => {
  try {
    const res = await api.post<ApiResponse<EmpresaAttributes>>("/empresa", data);

    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;

    console.error("Error al crear la empresa: ", err.message);

    throw err;
  }
};


export const updateEmpresa = async (id: number, data: newEmpresaInput): Promise<EmpresaAttributes> => {
  try {
    const res = await api.patch<ApiResponse<EmpresaAttributes>>(`/empresa/${id}`, data);

    return res.data.payload;
  } catch (error) {
    const err = error as AxiosError;

    console.error("Error al actualizar la empresa:", err.message);

    throw err;
  }
};


export const deleteEmpresa = async (id: number): Promise<void> => {
  try {
    await api.delete(`/empresa/${id}`);
  } catch (error) {
    const err = error as AxiosError;
    console.error("Error al borrar la empresa:", err.message);
    throw err;
  }
};



