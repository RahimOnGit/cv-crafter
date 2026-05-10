import React from 'react';
import { CV } from 'cv-crafter-shared';
import TemplateEngine from './TemplateEngine';
import { themes } from './themes';

type Props = {
  data: CV;
  /**
   * Identifier of the selected theme/template.
   * Defaults to 'template1'.
   */
  templateId?: keyof typeof themes;
};

/**
 * Central renderer for the CV. It currently delegates to `TemplateEngine` but
 * abstracts the theme handling so new layouts can be added by extending the
 * `themes` object without touching this component.
 */
const ResumeRenderer: React.FC<Props> = ({ data, templateId }) => {
  const selected = templateId || ((data as any).template as keyof typeof themes) || 'template1';
  const theme = themes[selected];
  const style = {
    '--primary-color': theme.primaryColor,
    '--accent-color': theme.accentColor,
    '--font-family': theme.fontFamily,
  } as React.CSSProperties;
  return (
    <div style={style} className="font-sans" >
      <TemplateEngine data={data} templateId={selected} />
    </div>
  );
};

export default ResumeRenderer;
