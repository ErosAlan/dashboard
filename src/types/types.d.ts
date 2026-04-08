declare module "my-types" { 
  export interface EmpresaAttributes {
    id_empresa: number;
    nombre_empresa: string;
    datos_generales?: string;
    correo_electronico: string;
    telefono_contacto: string;
    nombre_contacto: string;
    tier_id: number;
    createdAt: string;
    updatedAt: string;

    tier?: {
      nombre_tier: string;
    };
  }

  export interface TierAttributes {
    tier_id: number;
    nombre_tier: string;
  }
  
  export interface Category {
  id: number;
  name: string;
}

  export type newEmpresaInput = {
    nombre_empresa: string;
    datos_generales?: string;
    correo_electronico: string;
    telefono_contacto: string;
    nombre_contacto: string;
    tier_id: number;
  };

} 

