import type { FormSection } from "./config/client.form";
import CustomInput from "./CustomInput";
import CustomLabel from "./CustomLabel";

const gridColsMap: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-5",
  6: "sm:grid-cols-6",
};

const colSpanMap: Record<number, string> = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  5: "sm:col-span-5",
  6: "sm:col-span-6",
};

interface Props {
  sections: FormSection[];
}

export default function DynamicForm({ sections }: Props) {
  return (
    <div className="space-y-12">
      {sections.map((section, index) => (
        <div key={index} className="border-b border-gray-900/10 pb-12">
          {/* Header */}
          <h2 className="text-base/7 font-semibold text-gray-900">
            {section.title}
          </h2>

          <p className="mt-1 text-sm/6 text-gray-600">{section.description}</p>

          {/* Grid */}
          <div
            className={`
              mt-10 grid grid-cols-1
              gap-x-6 gap-y-8
              ${gridColsMap[section.gridCols ?? 1]}
            `}
          >
            {section.fields.map((field) => (
              <div
                key={field.id}
                className={`${colSpanMap[field.colSpan] ?? "sm:col-span-1"}`}
              >
                <CustomLabel forHtml={field.id} labelText={field.label} />

                {/* INPUT / SELECT */}
                {field.type === "select" ? (
                  <div className="mt-2 grid grid-cols-1">
                    <select
                      id={field.id}
                      name={field.name}
                      className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pl-3 pr-8 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <CustomInput
                    id={field.id}
                    name={field.name}
                    type={field.type}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
