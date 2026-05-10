import React from 'react';
import { CV } from 'cv-crafter-shared';

type Props = { data: CV };

/**
 * Classic layout with profile picture on the left.
 * Container sized to A4 (794 × 1123 px).
 */
const Template1: React.FC<Props> = ({ data }) => {
  const { personalInfo, education, experience, skills } = data;
  return (
    <div className="relative overflow-hidden" style={{ width: '794px', height: '1123px' }}>
      <div className="grid grid-cols-3 h-full">
        {/* Left column – photo + basics */}
        <div className="col-span-1 bg-gray-100 p-4 flex flex-col items-center">
          {personalInfo?.photoBase64 && (
            <img src={personalInfo.photoBase64} alt="photo" className="w-32 h-32 object-cover rounded-full mb-4" />
          )}
          <h1 className="text-xl font-bold text-center">{personalInfo?.name}</h1>
          <p className="text-sm text-center mt-2">{personalInfo?.email}</p>
          {personalInfo?.phone && <p className="text-sm">{personalInfo.phone}</p>}
        </div>
        {/* Right column – details */}
        <div className="col-span-2 p-4 overflow-auto">
          {/* Bio */}
          {personalInfo?.bio && <p className="mb-4">{personalInfo.bio}</p>}
          {/* Education */}
          <section className="mb-4">
            <h2 className="font-semibold text-lg mb-2">Education</h2>
            <ul className="list-disc ml-5">
              {education?.map((e, i) => (
                <li key={i}>{e.degree} – {e.school} ({e.date})</li>
              ))}
            </ul>
          </section>
          {/* Experience */}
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
          {/* Skills */}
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

export default Template1;
