CV Crafter – Project Overview
CV Crafter is a client‑server web application that lets users create professional CVs through a step‑by‑step wizard, see a live preview, choose a template, and export the result as a PDF. It uses a modern stack with React + Vite on the frontend and Express + Puppeteer on the backend.

Tech Stack & Architecture
Frontend (folder cv-crafter-frontend)
Runtime: Node.js with type: "module" (ESM)

Framework: React 18 + TypeScript

Build tool: Vite 5

Styling: Tailwind CSS 3 + DaisyUI 4 (custom theme mytheme with electric‑indigo as primary)

Form handling: React Hook Form + Zod resolver (cv-crafter-shared schema)

State: Local state in <App> (no router or global store)

Structure:

src/main.tsx – entry point

src/App.tsx – main layout, holds cvData state, handlers for export/save/load

src/Wizard.tsx – multi‑step form using RHF + Zod

src/Preview.tsx – shows live CV preview

src/ResumeRenderer.tsx – selects a theme & renders TemplateEngine

src/TemplateEngine.tsx – switch between 5 templates

src/templates/Template[1-5].tsx – pure layout components (A4 fixed dimensions)

src/themes.ts – colour/font definitions per template

src/steps/ – Personal, Education, Experience, Skills, Template steps

Backend (folder cv-crafter-backend)
Runtime: Node.js, TypeScript compiled with ts-node/esm for dev

Server: Express.js, CORS enabled

Database: SQLite (via sqlite + sqlite3) – stores CV drafts

File upload: Multer (for profile picture, though current PDF generator only uses base64)

PDF generation: Puppeteer (headless Chromium) – generates A4 PDF from an HTML string

Shared dependency
Both frontend and backend import from cv-crafter-shared (likely an unpublished npm package) – it provides the CV type definition and the Zod validation schema (cvSchema).

How It Works – User Flow
Form Wizard (left pane)

Five steps: Personal → Education → Experience → Skills → Template.

Each step is a component wrapped in FormProvider from React Hook Form.

Data is validated against the shared cvSchema (Zod).

Every change is watched and immediately forwarded to the parent App via onDataChange.

Live Preview (right pane)

App stores the current cvData in state and passes it to <Preview>.

Preview reads the selected template (cvData.template or default template1) and renders the corresponding template component inside an A4‑sized container (794×1123 px).

Five templates are available: Classic (photo left), Modern (photo top), Text‑Focused (no photo, two‑column), Text‑Heavy (header + two‑column sections), Minimalist (centered).

Export & Persistence

Download PDF: Sends POST /api/export-pdf with JSON body → backend calls Puppeteer to create a PDF. Currently the backend’s PDF rendering is a stub – it builds a trivial HTML string and doesn’t yet use the React templates.

Save Draft: Sends POST /api/save-draft → backend inserts into SQLite drafts table (id = timestamp).

Load Draft: Fetches GET /api/draft/:id → populates the entire wizard via setCvData.

Key Details by File
File	Purpose
index.html	Vite entry, loads src/main.tsx
package.json (frontend)	Dependencies: React 18, RHF, Zod, Vite, Tailwind, DaisyUI
tailwind.config.js	Configures custom theme mytheme with primary color #FF6F61, slate gray, etc.
index.css	Tailwind directives + a custom .glass-card utility
App.tsx	State management, export/save/load logic, layout with glass cards
Wizard.tsx	Step navigation, wraps form with RHF FormProvider and Zod resolver, watches all fields
PersonalStep.tsx	Name, email, phone, LinkedIn, bio, photo upload (base64)
EducationStep.tsx	Dynamic field array for schools, degrees, dates
ExperienceStep.tsx	Dynamic field array for companies, roles, descriptions, dates
SkillsStep.tsx	Dynamic field array for simple skill strings
TemplateStep.tsx	Radio group for template selection (only 3 choices, though 5 templates exist)
Preview.tsx	Simply renders ResumeRenderer with the current data & template ID
ResumeRenderer.tsx	Reads theme from themes object, sets CSS variables, delegates to TemplateEngine
TemplateEngine.tsx	Switch statement that returns Template1‑5
templates/Template1.tsx	Classic: left column (photo + basic details), right column (bio, education, experience, skills)
templates/Template2.tsx	Modern: top‑centered photo, body below
templates/Template3.tsx	Text‑Focused: no photo, simple heading + lists
templates/Template4.tsx	Text‑Heavy: header, two columns for education/skills, then experience
templates/Template5.tsx	Minimalist: centered, light headings
themes.ts	Defines primary/accent colors and font families per template
backend/index.ts	Express server, CORS, DB initialization (SQLite), routes for /api/save-draft, /api/draft/:id, /api/export-pdf, /api/generate-pdf
backend/pdfGenerator.ts	Puppeteer launcher, creates a minimal HTML page and returns PDF buffer – this is a mock and must be replaced with actual React + Tailwind rendering for production
shared/cv-crafter-shared (not included)	Presumed to export the CV type and cvSchema Zod schema.
Project Status & Gaps
PDF Generation is Incomplete
The pdfGenerator.ts only inserts a <h1> with the person’s name. To use the beautiful templates, the backend should:

Spin up Puppeteer.

Load a built HTML file that includes the React components (or server‑side render them).

Handle the profile picture (base64 is already embedded in the data so no file path needed).

Use the same A4 dimensions (794×1123 px) to guarantee the output matches the preview.

TemplateStep lists only 3 templates
It defines templates array with only template1, template2, template3, but TemplateEngine supports 5. The user cannot select templates 4 or 5 from the wizard. This should be updated.

Security & Robustness

No authentication – anyone can save/load drafts by ID.

Draft IDs are timestamps (predictable). Consider using UUIDs.

Input validation is done on the frontend with Zod, but the backend does not re‑validate incoming JSON; it should use the same schema.

The drafts.sqlite file path is relative to the backend directory and is created automatically.

Styling

DaisyUI provides pre‑styled components (buttons, inputs, cards). The custom mytheme theme makes the UI cohesive.

Glassmorphism effect on the two main panes.

Development Experience

Frontend: npm run dev (Vite dev server)

Backend: npm run dev (runs node --loader ts-node/esm src/index.ts)

The backend listens on port 4001 by default, frontend calls http://localhost:4000 in a few places (potential port mismatch – the backend code shows process.env.PORT || 4001 but the frontend hardcodes 4000; adjust accordingly).

How to Run (Summary)
Install dependencies in both cv-crafter-frontend and cv-crafter-backend.

Start the backend: npm run dev (runs on port 4001).

Start the frontend: npm run dev (usually port 5173).

Access the app → fill the wizard → see live preview → download PDF or save/load drafts.