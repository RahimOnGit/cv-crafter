import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';

const SkillsStep: React.FC = () => {
  const { control, register } = useFormContext<CV>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills',
  });

  return (
    <div className="card bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-slate-800">Skills</h2>
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center space-x-2">
          <input {...register(`skills.${index}` as const)} placeholder="Skill" className="input input-bordered w-full" />
          <button type="button" onClick={() => remove(index)} className="btn btn-error btn-sm">✕</button>
        </div>
      ))}
      <button type="button" onClick={() => append('')} className="btn btn-primary">
        Add Skill
      </button>
    </div>
  );
};

export default SkillsStep;
