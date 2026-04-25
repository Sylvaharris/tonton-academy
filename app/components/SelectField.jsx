import React from "react";

const SelectField = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-slate-300">Course</label>

      <select
        value={value}
        onChange={onChange}
        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-sky-400"
      >
        <option value="">Select Course</option>
        <option value="Web Development">Web Development</option>
        <option value="Data Science">Data Science</option>
        <option value="UI/UX">UI/UX</option>
      </select>
    </div>
  );
};

export default SelectField;
