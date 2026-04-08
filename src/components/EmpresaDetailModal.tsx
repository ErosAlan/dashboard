import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { XMarkIcon, PencilIcon, PhotoIcon } from "@heroicons/react/24/outline";
import type { EmpresaAttributes } from "my-types";

interface Props {
  empresa: EmpresaAttributes | null;
  onClose: () => void;
  onEdit: () => void;
}

interface FieldProps {
  label: string;
  value: string;
}

const Field: React.FC<FieldProps> = ({ label, value }) => (
  <div>
    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
    <p className="mt-1 text-sm text-gray-900">{value || "—"}</p>
  </div>
);

const EmpresaDetailModal: React.FC<Props> = ({ empresa, onClose, onEdit }) => {
  return (
    <Dialog open={empresa !== null} onClose={onClose} className="relative z-50">
      {/* Overlay oscuro */}
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />

      {/* Contenedor centrador */}
      <div className="fixed inset-0 flex items-center justify-center p-6">
        <DialogPanel className="w-full max-w-2xl rounded-xl bg-white shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Empresa Details
            </DialogTitle>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5 space-y-6">
            
            {/* Info principal */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-lg bg-gray-100 border border-gray-200">
                <PhotoIcon className="h-8 w-8 text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Nombre</p>
                <p className="text-xl font-semibold text-gray-900">{empresa?.nombre_empresa}</p>
                {empresa?.tier?.nombre_tier && (
                  <span className="mt-1 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {empresa.tier.nombre_tier}
                  </span>
                )}
              </div>
            </div>

            {/* Descripción */}
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Descripción</p>
              <p className="mt-1 text-sm text-gray-900 leading-relaxed">{empresa?.datos_generales || "—"}</p>
            </div>

            {/* Datos en grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-gray-100 pt-4">
              <Field label="Correo Electrónico" value={empresa?.correo_electronico || ""} />
              <Field label="Teléfono Contacto" value={empresa?.telefono_contacto || ""} />
              <Field label="Nombre Contacto" value={empresa?.nombre_contacto || ""} />
              <Field label="Tier ID" value={`${empresa?.tier_id || ""}`} />
              <Field label="Nombre Tier" value={empresa?.tier?.nombre_tier || ""} />
            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
            <button
              onClick={onClose}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Close
            </button>
            <button
              onClick={onEdit}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <PencilIcon className="h-4 w-4" />
              Edit
            </button>
          </div>

        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default EmpresaDetailModal;