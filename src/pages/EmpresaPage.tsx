import {
  PhotoIcon,
  TrashIcon,
  PencilIcon,
  ShoppingCartIcon,
  PlusIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useState, useEffect, useMemo } from "react";
import type { EmpresaAttributes, TierAttributes } from "my-types";
import { getAllEmpresas, deleteEmpresa } from "../api/empresaApi";
import { getAllCategories } from "../api/categoryApi";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import EmpresaDetailModal from "../components/EmpresaDetailModal";
import { useNavigate } from "react-router-dom";

const EmpresaPage: React.FC = () => {
  const [empresas, setEmpresas] = useState<EmpresaAttributes[]>([]);
  const [categories, setCategories] = useState<TierAttributes[]>([]);
  const navigate = useNavigate();
  const [titleQuery, setTitleQuery] = useState("");
  const [descriptionQuery, setDescriptionQuery] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const [empresaToView, setEmpresaToView] = useState<EmpresaAttributes | null>(null);
  const [empresaToDelete, setEmpresaToDelete] = useState<EmpresaAttributes | null>(null);

  useEffect(() => {
    getAllEmpresas().then(setEmpresas);
    getAllCategories().then(setCategories);
  }, []);

  const filteredEmpresas = useMemo(() => {
    const _title = titleQuery.trim().toLowerCase();
    const _description = descriptionQuery.trim().toLowerCase();

    return empresas.filter((e) => {
      const matchesTitle =
        _title.length === 0 || e.nombre_empresa.toLowerCase().includes(_title);

      const matchesDescription =
        _description.length === 0 ||
        (e.datos_generales?.toLowerCase() || "").includes(_description);

      const matchesCategory =
        categoryId === null || e.tier_id === categoryId;

      return matchesTitle && matchesDescription && matchesCategory;
    });
  }, [empresas, titleQuery, descriptionQuery, categoryId]);

  const handleDelete = async () => {
    if (!empresaToDelete) return;
    try {
      await deleteEmpresa(empresaToDelete.id_empresa);
      setEmpresas((prev) =>
        prev.filter((e) => e.id_empresa !== empresaToDelete.id_empresa)
      );
      setEmpresaToDelete(null);
    } catch (error) {
      console.error("Error eliminando empresa", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <nav className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Header con estilo azul suave */}
          <div className="border-b border-blue-100 bg-blue-50/50 px-6 py-4 flex items-center gap-3">
            <ShoppingCartIcon className="h-5 w-5 text-blue-700" />
            <h1 className="text-sm font-bold text-blue-900 uppercase tracking-wider">
              Gestión de Empresas
            </h1>
          </div>

          {/* Sección de Filtros */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
              <h2 className="text-sm font-bold text-gray-800">Filtros de búsqueda</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Nombre</label>
                <input
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                  type="text"
                  placeholder="Ej: Tech Solutions"
                  value={titleQuery}
                  onChange={(e) => setTitleQuery(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Descripción</label>
                <input
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                  type="text"
                  placeholder="Buscar en descripción..."
                  value={descriptionQuery}
                  onChange={(e) => setDescriptionQuery(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Categoría / Tier</label>
                <select
                  value={categoryId ?? ""}
                  onChange={(e) => setCategoryId(e.target.value === "" ? null : Number(e.target.value))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="">Todas las categorías</option>
                  {categories.map((c) => (
                    <option key={c.tier_id} value={c.tier_id}>
                      {c.nombre_tier}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Sección de Resultados */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-baseline gap-2">
                <h2 className="text-lg font-bold text-gray-900">Resultados</h2>
                <span className="text-xs font-medium text-gray-500">({filteredEmpresas.length} encontradas)</span>
              </div>
              
              <button 
                onClick={() => navigate("/empresas/new")} 
                className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md shadow-blue-100 transition-all active:scale-95 uppercase tracking-wide"
              >
                <PlusIcon className="h-4 w-4 stroke-[3px]" />
                Nueva Empresa
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">#</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase">Logo</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Nombre</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Correo</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase">Teléfono</th>
                    <th className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredEmpresas.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-gray-400 italic">
                        No se encontraron empresas con esos filtros.
                      </td>
                    </tr>
                  ) : (
                    filteredEmpresas.map((empresa, index) => (
                      <tr key={empresa.id_empresa} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="px-4 py-4 text-sm text-gray-500">{index + 1}</td>
                        <td className="px-4 py-4 text-center">
                          <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
                            <PhotoIcon className="h-4 w-4 text-gray-400" />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => setEmpresaToView(empresa)}
                            className="text-blue-600 hover:text-blue-800 font-bold text-sm transition-colors"
                          >
                            {empresa.nombre_empresa}
                          </button>
                          <p className="text-[10px] text-gray-400 truncate max-w-[150px]">
                            {empresa.datos_generales || "Sin descripción"}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{empresa.correo_electronico}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{empresa.telefono_contacto}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-3">
                              <td className="px-3 py-3 text-center">
                                <button
                                  onClick={() => navigate(`/empresas/${empresa.id_empresa}/edit`, { state: { empresa } })}
                                  className="text-blue-600 hover:text-blue-800"
                                >
                                  <PencilIcon className="h-4 w-4" />
                                </button>
                              </td>
                            <button
                              onClick={() => setEmpresaToDelete(empresa)}
                              className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                              title="Eliminar"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </nav>

        {/* Modales */}
        <DeleteConfirmModal
          empresa={empresaToDelete}
          onClose={() => setEmpresaToDelete(null)}
          onConfirm={handleDelete}
        />
        <EmpresaDetailModal
          empresa={empresaToView}
          onClose={() => setEmpresaToView(null)}
          onEdit={() => {
            navigate(`/empresas/${empresaToView?.id_empresa}/edit`, { state: { empresa: empresaToView } });
            setEmpresaToView(null);
          }}
        />
      </div>
    </div>
  );
};

export default EmpresaPage;