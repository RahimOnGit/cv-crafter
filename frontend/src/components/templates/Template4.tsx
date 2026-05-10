import React from 'react';
import { CV } from 'cv-crafter-shared';

type Props = { data: CV };

/**
 * Alternate text‑heavy layout – header then two columns for sections.
 */
const Template4: React.FC<Props> = ({ data }) => {
  const { personalInfo, education, experience, skills } = data;
  return (
    <div className="relative overflow-hidden" style={{ width: '794px', height: '1123px' }}>
      <div className="p-6">
        <header className="mb-4">
          <h1 className="text-3xl font-bold">{personalInfo?.name}</h1>
          <p>{personalInfo?.email}{personalInfo?.phone ? ` | ${personalInfo.phone}` : ''}</p>
        </header>
        <div className="grid grid-cols-2 gap-4">
          <section>
            <h2 className="font-semibold text-lg mb-2">Education</h2>
            <ul className="list-disc ml-5">
              {education?.map((e, i) => (
                <li key={i}>{e.degree} – {e.school} ({e.date})</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-semibold text-lg mb-2">Skills</h2>
            <ul className="list-disc ml-5">
              {skills?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </section>
        </div>
        <section className="mt-4">
          <h2 className="font-semibold text-lg mb-2">Experience</h2>
          <ul className="list-disc ml-5">
            {experience?.map((ex, i) => (
              <li key={i}>
                <strong>{ex.role}</strong> @ {ex.company} ({ex.date})
                <p className="ml-2">{ex.description}</p>
              </li>
            ))}
          </ul>
        </section>
        {personalInfo?.bio && (
          <section className="mt-4">
            <h2 className="font-semibold text-lg mb-2">Profile</h2>
            <p>{personalInfo.bio}</p>
          </section>
        )}
      </div>
    </div>
  );
};

export default Template4;
