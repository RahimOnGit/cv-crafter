import React from 'react';
import { useFormContext } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';

const templates = [
  { id: 'template1', name: 'Classic' },
  { id: 'template2', name: 'Modern' },
  { id: 'template3', name: 'Creative' },
];

const TemplateStep: React.FC = () => {
  const { register, watch } = useFormContext<CV>();
  const selected = watch('template') as string;

  // Extend CV type via declaration merging elsewhere if needed; for now store in a generic field
  return (
    <div className="card bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-slate-800">Select Template</h2>
      <div className="grid grid-cols-1 gap-2">
        {templates.map(t => (
          <label key={t.id} className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" value={t.id} {...register('template' as any)} className="radio radio-primary" defaultChecked={selected === t.id} />
            <span className="text-slate-700">{t.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default TemplateStep;
