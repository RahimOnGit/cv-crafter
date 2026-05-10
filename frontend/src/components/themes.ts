/**
 * Simple theme definitions for the CV templates.
 * In the future you can expand this to include colors, fonts, spacing, etc.
 */
export const themes = {
  // Colors and fonts can be referenced by templates via CSS variables or Tailwind classes
  // Example: primaryColor used for headings, accentColor for highlights

  template1: {
    name: 'Classic',
    primaryColor: '#1a202c', // dark gray
    accentColor: '#4299e1', // blue
    fontFamily: 'Helvetica, Arial, sans-serif'
  },
  template2: {
    name: 'Modern',
    primaryColor: '#2d3748', // slate
    accentColor: '#48bb78', // green
    fontFamily: 'Georgia, serif'
  },
  template3: {
    name: 'Text‑Focused 1',
    primaryColor: '#4a5568', // gray
    accentColor: '#ed64a6', // pink
    fontFamily: 'Times New Roman, serif'
  },
  template4: {
    name: 'Text‑Focused 2',
    primaryColor: '#2c5282', // blue
    accentColor: '#f6ad55', // orange
    fontFamily: 'Courier New, monospace'
  },
  template5: {
    name: 'Minimalist',
    primaryColor: '#2f855a', // teal
    accentColor: '#e53e3e', // red
    fontFamily: 'Arial, Helvetica, sans-serif'
  },
} as const;
