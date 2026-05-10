import React from 'react';
import { CV } from 'cv-crafter-shared';
import Template1 from './templates/Template1';
import Template2 from './templates/Template2';
import Template3 from './templates/Template3';
import Template4 from './templates/Template4';
import Template5 from './templates/Template5';

type Props = {
  data: CV;
  templateId: string;
};

/**
 * Renders one of five CV layouts. Each layout is sized to approximate an A4 page
 * (794 × 1123 px – 96 dpi ≈ 210 mm × 297 mm). This ensures the PDF export will match
 * the on‑screen preview dimensions.
 */
const TemplateEngine: React.FC<Props> = ({ data, templateId }) => {
  const commonProps = { data };
  switch (templateId) {
    case 'template1':
      return <Template1 {...commonProps} />;
    case 'template2':
      return <Template2 {...commonProps} />;
    case 'template3':
      return <Template3 {...commonProps} />;
    case 'template4':
      return <Template4 {...commonProps} />;
    case 'template5':
      return <Template5 {...commonProps} />;
    default:
      return <Template1 {...commonProps} />; // fallback
  }
};

export default TemplateEngine;
