import type { ChangeEvent } from "react";

type Props = {
  label: string;
  htmlFor: string;
  type?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  value: string;
};

const Field = ({ label, htmlFor, type, onChange, value }: Props) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium" htmlFor={htmlFor}>
        {label}
      </label>
      <input
        className="border rounded-md py-2 px-2 bg-slate-50 ring-0 outline-0 min-w-80"
        id={htmlFor}
        type={type ? type : "text"}
        placeholder={label}
        onChange={onChange}
        value={value}
      />
    </div>
  );
};

export default Field;
