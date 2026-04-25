import React from "react";

const InputField = ({ label, type, value, onChange, placeholder }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-slate-300">{label}</label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-sky-400 transition"
      />
    </div>
  );
};

export default InputField;
