import React from 'react';
import { CV } from 'cv-crafter-shared';
import ResumeRenderer from './ResumeRenderer';

/**
 * Wrapper that renders the selected CV template.
 */
const Preview: React.FC<{ data: CV }> = ({ data }) => {
  const templateId = (data as any).template || 'template1';
  return (
    <div className="overflow-auto" style={{ height: '100%' }}>
      <ResumeRenderer data={data} templateId={templateId as any} />
    </div>
  );
};

export default Preview;
