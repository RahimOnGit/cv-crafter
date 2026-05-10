import React from 'react';
import { CV } from 'cv-crafter-shared';

type Props = { data: CV };

/**
 * Text‑focused layout – no picture, simple two‑column list.
 */
const Template3: React.FC<Props> = ({ data }) => {
  const { personalInfo, education, experience, skills } = data;
  return (
    <div className="relative overflow-hidden" style={{ width: '794px', height: '1123px' }}>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-2">{personalInfo?.name}</h1>
        <p className="mb-1">{personalInfo?.email}</p>
        {personalInfo?.phone && <p className="mb-1">{personalInfo.phone}</p>}
        {personalInfo?.bio && <p className="mt-4 mb-2">{personalInfo.bio}</p>}
        <section className="mt-4">
          <h2 className="font-semibold text-xl mb-2">Education</h2>
          <ul className="list-disc ml-5">
            {education?.map((e, i) => (
              <li key={i}>{e.degree} – {e.school} ({e.date})</li>
            ))}
          </ul>
        </section>
        <section className="mt-4">
          <h2 className="font-semibold text-xl mb-2">Experience</h2>
          <ul className="list-disc ml-5">
            {experience?.map((ex, i) => (
              <li key={i}>
                <strong>{ex.role}</strong> @ {ex.company} ({ex.date})
                <p className="ml-2">{ex.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-4">
          <h2 className="font-semibold text-xl mb-2">Skills</h2>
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

export default Template3;
