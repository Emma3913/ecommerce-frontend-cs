type CustomLabelProps = {
  labelText: string;
  forHtml: string;
};

const CustomLabel = ({ labelText, forHtml }: CustomLabelProps) => {
  return (
    <label
      htmlFor={forHtml}
      className="block text-sm/6 font-medium text-gray-900"
    >
      {labelText}
    </label>
  );
};

export default CustomLabel;
