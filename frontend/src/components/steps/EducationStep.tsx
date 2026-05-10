import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';

const EducationStep: React.FC = () => {
  const { control, register } = useFormContext<CV>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'education',
  });

  return (
    <div className="card bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-slate-800">Education</h2>
      {fields.map((field, index) => (
        <div key={field.id} className="border p-4 rounded-lg bg-white/60 shadow-sm space-y-2">
          <input {...register(`education.${index}.school` as const)} placeholder="School" className="input input-bordered w-full" />
          <input {...register(`education.${index}.degree` as const)} placeholder="Degree" className="input input-bordered w-full" />
          <input {...register(`education.${index}.date` as const)} placeholder="Date" className="input input-bordered w-full" />
          <button type="button" onClick={() => remove(index)} className="btn btn-error btn-sm">Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => append({ school: '', degree: '', date: '' })} className="btn btn-primary">
        Add Education
      </button>
    </div>
  );
};

export default EducationStep;
