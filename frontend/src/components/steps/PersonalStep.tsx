import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';

const PersonalStep: React.FC = () => {
  const { register, setValue } = useFormContext<CV>();
  const [previewImg, setPreviewImg] = useState<string>('');

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPreviewImg(base64);
      setValue('personalInfo.photoBase64', base64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="card bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 space-y-4">
      <h2 className="text-2xl font-semibold text-slate-800">Personal Information</h2>
      <input {...register('personalInfo.name')} placeholder="Full Name" className="input input-bordered w-full" />
      <input {...register('personalInfo.email')} type="email" placeholder="Email" className="input input-bordered w-full" />
      <input {...register('personalInfo.phone')} placeholder="Phone (optional)" className="input input-bordered w-full" />
      <input {...register('personalInfo.linkedin')} placeholder="LinkedIn URL (optional)" className="input input-bordered w-full" />
      <textarea {...register('personalInfo.bio')} placeholder="Bio (optional)" className="textarea textarea-bordered w-full" rows={3} />
      <div>
        <label className="block mb-1 font-medium text-slate-700">Profile Photo (optional)</label>
        <input type="file" accept="image/*" onChange={handleImage} className="file-input file-input-bordered w-full" />
        {previewImg && (
          <div className="mt-2 h-24 w-24 rounded-full overflow-hidden border-2 border-slate-200">
            <img src={previewImg} alt="preview" className="h-full w-full object-cover" />
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalStep;
