import { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeftIcon, PlusIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { getAllCategories } from "../api/categoryApi";
import { createEmpresa, updateEmpresa } from "../api/empresaApi";
import type { EmpresaAttributes, TierAttributes, newEmpresaInput } from "my-types";

// Clases reutilizables para mantener consistencia
const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all";

const labelClass = "block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider";

const emptyForm: newEmpresaInput = {
    nombre_empresa: "",
    datos_generales: "",
    correo_electronico: "",
    telefono_contacto: "",
    nombre_contacto: "",
    tier_id: 0
};

const NewEmpresaPage: React.FC = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState<TierAttributes[]>([]);
    const [form, setForm] = useState<newEmpresaInput>(emptyForm);    
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const isEditing = id !== undefined;


    useEffect(() => {
    getAllCategories().then(setCategories);

    if (isEditing && location.state?.empresa) {
        const empresa = location.state.empresa as EmpresaAttributes;
        setForm({
        nombre_empresa: empresa.nombre_empresa,
        datos_generales: empresa.datos_generales,
        correo_electronico: empresa.correo_electronico,
        telefono_contacto: empresa.telefono_contacto,
        nombre_contacto: empresa.nombre_contacto,
        tier_id: empresa.tier_id
        });
    }
    }, []);

    const handleChange = (field: keyof newEmpresaInput, value: string | number) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };
        
    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
        updateEmpresa(Number(id), form).then(() => navigate("/empresas"));
    } else {
        createEmpresa(form).then(() => navigate("/empresas"));
    }
    };

    
    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
            <form onSubmit={handleSubmit} className="w-full max-w-4xl">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

                    {/* Header: Azul claro con borde inferior */}
                    <div className="border-b border-blue-100 bg-blue-50/50 px-6 py-4 flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/empresas")}
                            className="p-1.5 rounded-full hover:bg-blue-100 text-blue-600 transition-colors"
                        >
                            <ArrowLeftIcon className="h-5 w-5" />
                        </button>
                        <div className="flex items-center gap-2">
                        {isEditing
                        ? <PencilSquareIcon className="h-4 w-4 text-blue-700" />
                        : <PlusIcon className="h-4 w-4 text-blue-700" />
                        }
                        <p className="text-sm font-semibold text-blue-900">
                        {isEditing ? "Edit Product" : "New Product"}
                        </p>
                        </div>
                    </div>

                    {/* Form body: Padding amplio y Grid de 2 columnas */}
                    <div className="p-8 space-y-6">
                        
                        {/* Title - Full width */}
                        <div>
                            <label className={labelClass}>Nombre de la Empresa</label>
                            <input
                                type="text"
                                required
                                className={inputClass}
                                placeholder="Titulo de la empresa"
                                value={form.nombre_empresa}
                                onChange={(e) => handleChange("nombre_empresa", e.target.value)}
                            />
                        </div>

                        {/* Datos Generales (Description) - Full width */}
                        <div>
                            <label className={labelClass}>Descripción de la empresa</label>
                            <textarea
                                className={`${inputClass} min-h-[100px]`}
                                placeholder="Descripción general de la empresa..."
                                value={form.datos_generales}
                                onChange={(e) => handleChange("datos_generales", e.target.value)}
                            />
                        </div>

                        {/* Grid de 2 columnas para campos numéricos/contacto */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className={labelClass}>Email</label>
                                <input
                                    type="email"
                                    className={inputClass}
                                    placeholder="example@mail.com"
                                    value={form.correo_electronico}
                                    onChange={(e) => handleChange("correo_electronico", e.target.value)}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Teléfono</label>
                                <input
                                    type="text"
                                    className={inputClass}
                                    placeholder="+52 234..."
                                    value={form.telefono_contacto}
                                    onChange={(e) => handleChange("telefono_contacto", e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Category (Tier) - Full width */}
                        <div>
                            <label className={labelClass}>Tier</label>
                            <select
                                required
                                className={inputClass}
                                value={form.tier_id || ""}
                                onChange={(e) => handleChange("tier_id", parseInt(e.target.value) || 0)}
                            >
                                <option value="">Selecciona un Tier</option>
                                {categories.map((cat) => (
                                    <option key={cat.tier_id} value={cat.tier_id}>
                                        {cat.nombre_tier}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Footer: Botones alineados a la derecha */}
                    <div className="flex justify-end items-center gap-3 border-t border-gray-100 bg-gray-50/30 px-8 py-5">
                        <button 
                            type="button" 
                            onClick={() => navigate("/empresas")}
                            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md shadow-blue-200 transition-all active:scale-95"
                        >
                        {isEditing
                        ? <><PencilSquareIcon className="h-4 w-4" /> Save Changes</>
                        : <><PlusIcon className="h-4 w-4" /> Save Product</>
                        }
                        </button>
                    </div>

                </div>
            </form>
        </div>
    );
};

export default NewEmpresaPage;


