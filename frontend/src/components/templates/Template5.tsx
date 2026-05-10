import React from 'react';
import { CV } from 'cv-crafter-shared';

type Props = { data: CV };

/**
 * Clean, minimalist layout – no picture, centered headings.
 */
const Template5: React.FC<Props> = ({ data }) => {
  const { personalInfo, education, experience, skills } = data;
  return (
    <div className="relative overflow-hidden" style={{ width: '794px', height: '1123px' }}>
      <div className="flex flex-col items-center p-6">
        <h1 className="text-4xl font-light mb-1">{personalInfo?.name}</h1>
        <p className="text-sm mb-4">{personalInfo?.email}{personalInfo?.phone ? ` | ${personalInfo.phone}` : ''}</p>
        {personalInfo?.bio && <p className="mb-6 text-center max-w-xl">{personalInfo.bio}</p>}
        <section className="w-full mb-4">
          <h2 className="text-2xl font-medium border-b pb-1 mb-2">Education</h2>
          <ul className="list-disc ml-5">
            {education?.map((e, i) => (
              <li key={i}>{e.degree} – {e.school} ({e.date})</li>
            ))}
          </ul>
        </section>
        <section className="w-full mb-4">
          <h2 className="text-2xl font-medium border-b pb-1 mb-2">Experience</h2>
          <ul className="list-disc ml-5">
            {experience?.map((ex, i) => (
              <li key={i}>
                <strong>{ex.role}</strong> @ {ex.company} ({ex.date})
                <p className="ml-2">{ex.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="w-full">
          <h2 className="text-2xl font-medium border-b pb-1 mb-2">Skills</h2>
          <ul className="list-disc ml-5">
            {skills?.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default Template5;
