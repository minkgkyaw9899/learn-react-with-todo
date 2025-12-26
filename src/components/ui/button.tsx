import React, { type MouseEvent } from "react";

type Props = {
  title: string;
  onClicK: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
};

const Button = ({ title, onClicK, disabled = false }: Props) => {
  return (
    <button
      onClick={onClicK}
      disabled={disabled}
      className="bg-yellow-400 text-center font-medium py-2 rounded-xl hover:bg-yellow-500 disabled:bg-slate-100"
    >
      <span>{title}</span>
    </button>
  );
};

export default Button;
