import { useEffect, useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from "recharts";
import { PresentationChartBarIcon } from "@heroicons/react/24/outline";
import type { EmpresaAttributes } from "my-types";
import { getAllEmpresas } from "../api/empresaApi";

const COLORS = [
  "#3b82f6", "#10b981", "#f59e0b", "#ef4444",
  "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16",
];

const DashboardPage: React.FC = () => {
  const [empresas, setEmpresas] = useState<EmpresaAttributes[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // 🔹 FETCH SEGURO
  useEffect(() => {
    getAllEmpresas()
      .then((data) => {
        setEmpresas(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error(err);
        setEmpresas([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔹 HOOKS SIEMPRE ARRIBA

  const categories = useMemo(() => {
    return [
      ...new Set(
        empresas.map(e => e?.tier?.nombre_tier || "Sin categoría")
      ),
    ];
  }, [empresas]);

  const filtered = useMemo(() => {
    return empresas.filter(e => {
      const cat = e?.tier?.nombre_tier || "Sin categoría";
      return selectedCategory === "all" || cat === selectedCategory;
    });
  }, [empresas, selectedCategory]);

  const totalEmpresas = filtered.length;

  const uniqueCategories = new Set(
    filtered.map(e => e?.tier?.nombre_tier || "Sin categoría")
  ).size;

  const empresasUltimos7Dias = filtered.filter(e => {
    if (!e?.createdAt) return false;

    const fecha = new Date(e.createdAt);
    if (isNaN(fecha.getTime())) return false;

    const hoy = new Date();
    const diff = (hoy.getTime() - fecha.getTime()) / (1000 * 60 * 60 * 24);

    return diff <= 7;
  }).length;

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};

    filtered.forEach(e => {
      const cat = e?.tier?.nombre_tier || "Sin categoría";
      map[cat] = (map[cat] || 0) + 1;
    });

    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [filtered]);

  const empresasPorFecha = useMemo(() => {
    const map: Record<string, number> = {};

    filtered.forEach(e => {
      if (!e?.createdAt) return;

      const fechaObj = new Date(e.createdAt);
      if (isNaN(fechaObj.getTime())) return;

      const fecha = fechaObj.toLocaleDateString();
      map[fecha] = (map[fecha] || 0) + 1;
    });

    return Object.entries(map).map(([fecha, count]) => ({
      fecha,
      count,
    }));
  }, [filtered]);

  // ── UI ─────────────────

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-blue-50 border border-blue-200 p-3 rounded flex items-center gap-2">
        <PresentationChartBarIcon className="h-4 w-4 text-blue-700" />
        <p className="font-semibold text-blue-900">Dashboard</p>
      </div>

      {/* LOADING */}
      {loading && <div className="p-4">Cargando...</div>}

      {/* CONTENIDO */}
      {!loading && (
        <>
          {/* FILTRO */}
          <div className="bg-white border p-4 rounded shadow-sm">
            <label className="text-sm font-medium">Categoría</label>
            <select
              className="ml-3 border rounded px-2 py-1"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">Todas</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <p>Total Empresas</p>
              <p className="text-xl font-bold">{totalEmpresas}</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p>Categorías</p>
              <p className="text-xl font-bold">{uniqueCategories}</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <p>Últimos 7 días</p>
              <p className="text-xl font-bold">{empresasUltimos7Dias}</p>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

            {/* BAR */}
            <div className="bg-white p-4 rounded shadow">
              <p className="mb-2">Empresas por categoría</p>

              {countByCategory.length > 0 ? (
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={countByCategory}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p>No hay datos</p>
              )}
            </div>

            {/* PIE */}
            <div className="bg-white p-4 rounded shadow">
              <p className="mb-2">Distribución</p>

              {countByCategory.length > 0 ? (
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={countByCategory} dataKey="count" nameKey="name">
                        {countByCategory.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p>No hay datos</p>
              )}
            </div>

            {/* LINE */}
            <div className="bg-white p-4 rounded shadow">
              <p className="mb-2">Empresas por fecha</p>

              {empresasPorFecha.length > 0 ? (
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={empresasPorFecha}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="fecha" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="count" stroke="#3b82f6" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p>No hay datos</p>
              )}
            </div>

          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;