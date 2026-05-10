import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';

const ExperienceStep: React.FC = () => {
  const { control, register } = useFormContext<CV>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'experience',
  });

  return (
    <div className="card bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-slate-800">Experience</h2>
      {fields.map((field, index) => (
        <div key={field.id} className="border p-4 rounded-lg bg-white/60 shadow-sm space-y-2">
          <input {...register(`experience.${index}.company` as const)} placeholder="Company" className="input input-bordered w-full" />
          <input {...register(`experience.${index}.role` as const)} placeholder="Role" className="input input-bordered w-full" />
          <textarea {...register(`experience.${index}.description` as const)} placeholder="Description" className="textarea textarea-bordered w-full" rows={2} />
          <input {...register(`experience.${index}.date` as const)} placeholder="Date" className="input input-bordered w-full" />
          <button type="button" onClick={() => remove(index)} className="btn btn-error btn-sm">Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => append({ company: '', role: '', description: '', date: '' })} className="btn btn-primary">
        Add Experience
      </button>
    </div>
  );
};

export default ExperienceStep;
