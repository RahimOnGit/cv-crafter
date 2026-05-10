import React from 'react';
import { CV } from 'cv-crafter-shared';

type Props = { data: CV };

/**
 * Modern layout with profile picture centered at the top.
 */
const Template2: React.FC<Props> = ({ data }) => {
  const { personalInfo, education, experience, skills } = data;
  return (
    <div className="relative overflow-hidden" style={{ width: '794px', height: '1123px' }}>
      <div className="flex flex-col h-full">
        {/* Header with photo */}
        <div className="bg-gray-200 p-4 flex flex-col items-center">
          {personalInfo?.photoBase64 && (
            <img src={personalInfo.photoBase64} alt="photo" className="w-32 h-32 object-cover rounded-full mb-2" />
          )}
          <h1 className="text-2xl font-bold">{personalInfo?.name}</h1>
          <p className="text-sm">{personalInfo?.email}</p>
          {personalInfo?.phone && <p className="text-sm">{personalInfo?.phone}</p>}
        </div>
        {/* Body */}
        <div className="flex-1 p-4 overflow-auto">
          {personalInfo?.bio && <p className="mb-4">{personalInfo.bio}</p>}
          {/* Sections */}
          <section className="mb-4">
            <h2 className="font-semibold text-lg mb-2">Education</h2>
            <ul className="list-disc ml-5">
              {education?.map((e, i) => (
                <li key={i}>{e.degree} – {e.school} ({e.date})</li>
              ))}
            </ul>
          </section>
          <section className="mb-4">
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
          <section>
            <h2 className="font-semibold text-lg mb-2">Skills</h2>
            <ul className="list-disc ml-5">
              {skills?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Template2;
