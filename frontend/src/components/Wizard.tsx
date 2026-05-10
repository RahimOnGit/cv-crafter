import React, { useState } from 'react';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import { CV } from 'cv-crafter-shared';
import PersonalStep from './steps/PersonalStep';
import EducationStep from './steps/EducationStep';
import ExperienceStep from './steps/ExperienceStep';
import SkillsStep from './steps/SkillsStep';
import TemplateStep from './steps/TemplateStep';
import { zodResolver } from '@hookform/resolvers/zod';
import { cvSchema } from 'cv-crafter-shared';

const steps = [
  { id: 'personal', label: 'Personal' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'template', label: 'Template' },
];

type StepKey = typeof steps[number]['id'];

const Wizard: React.FC<{ onDataChange: (data: CV) => void }> = ({ onDataChange }) => {
  const [currentStep, setCurrentStep] = useState<StepKey>('personal');
  const methods = useForm<CV>({
    resolver: zodResolver(cvSchema),
    mode: 'onChange',
    defaultValues: {
      personalInfo: { name: '', email: '' },
      education: [],
      experience: [],
      skills: [],
    },
  });

  const { handleSubmit, watch } = methods;
  const watchAll = watch();

  // Notify parent (App) on any data change for live preview
  React.useEffect(() => {
    onDataChange(watchAll as CV);
  }, [watchAll]);

  const onSubmit: SubmitHandler<CV> = data => {
    console.log('Final CV data', data);
    // TODO: send to backend for PDF generation
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'personal':
        return <PersonalStep />;
      case 'education':
        return <EducationStep />;
      case 'experience':
        return <ExperienceStep />;
      case 'skills':
        return <SkillsStep />;
      case 'template':
        return <TemplateStep />;
      default:
        return null;
    }
  };

  const next = () => {
    const idx = steps.findIndex(s => s.id === currentStep);
    if (idx < steps.length - 1) setCurrentStep(steps[idx + 1].id as StepKey);
  };
  const back = () => {
    const idx = steps.findIndex(s => s.id === currentStep);
    if (idx > 0) setCurrentStep(steps[idx - 1].id as StepKey);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {renderStep()}
        <div className="flex justify-between mt-4">
          {currentStep !== 'personal' && (
            <button type="button" onClick={back} className="px-4 py-2 bg-gray-300 rounded">
              Back
            </button>
          )}
          {currentStep !== 'template' ? (
            <button type="button" onClick={next} className="px-4 py-2 bg-blue-600 text-white rounded ml-auto">
              Next
            </button>
          ) : (
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded ml-auto">
              Submit
            </button>
          )}
        </div>
      </form>
    </FormProvider>
  );
};

export default Wizard;
