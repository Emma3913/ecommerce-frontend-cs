export type FieldType = "text" | "email" | "select";

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: FieldType;

  colSpan: number;

  options?: string[];
}

export interface FormSection {
  title: string;
  description: string;

  gridCols?: number;

  fields: FormField[];
}

export const clientFormConfig: FormSection[] = [
  {
    title: "Expediente del Cliente",
    description: "Información necesaria para registrar al cliente.",

    gridCols: 6,

    fields: [
      {
        id: "name",
        name: "name",
        label: "Nombre del Cliente",
        type: "text",
        colSpan: 6,
      },

      {
        id: "rfc",
        name: "rfc",
        label: "RFC",
        type: "text",
        colSpan: 2,
      },

      {
        id: "regimen",
        name: "regimen",
        label: "Régimen Fiscal",
        type: "text",
        colSpan: 2,
      },

      {
        id: "curp",
        name: "curp",
        label: "CURP",
        type: "text",
        colSpan: 2,
      },

      {
        id: "street",
        name: "street",
        label: "Calle",
        type: "text",
        colSpan: 6,
      },

      {
        id: "email",
        name: "email",
        label: "Email address",
        type: "email",
        colSpan: 4,
      },

      {
        id: "country",
        name: "country",
        label: "Country",
        type: "select",
        colSpan: 3,
        options: ["United States", "Canada", "Mexico"],
      },

      {
        id: "city",
        name: "city",
        label: "City",
        type: "text",
        colSpan: 2,
      },

      {
        id: "region",
        name: "region",
        label: "State / Province",
        type: "text",
        colSpan: 2,
      },

      {
        id: "zip",
        name: "zip",
        label: "ZIP / Postal code",
        type: "text",
        colSpan: 2,
      },
    ],
  },
];
