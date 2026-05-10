import { z } from "zod";

export const personalInfoSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  bio: z.string().optional(),
  // optional base64 image; if present it must be a data URL for jpg or png
  photoBase64: z.string().optional().refine(val => {
    if (!val) return true; // allow empty
    // simple check: starts with data:image/jpeg;base64, or data:image/png;base64,
    return /^data:image\/(jpeg|png);base64,/.test(val);
  }, { message: 'Photo must be a base64 JPEG or PNG data URL' }),
  // LinkedIn URL – optional but must match linkedin.com pattern if provided
  linkedin: z.string().optional().refine(val => {
    if (!val) return true;
    return /^(https?:\/\/)?(www\.)?linkedin\.com\/.*$/i.test(val);
  }, { message: 'Invalid LinkedIn URL' }),
});

export const educationSchema = z.object({
  school: z.string().min(1),
  degree: z.string().min(1),
  date: z.string(), // ISO date string or free-form
});

export const experienceSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  date: z.string(), // ISO date string or free-form
});

export const skillSchema = z.string();

export const cvSchema = z.object({
  personalInfo: personalInfoSchema,
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  skills: z.array(skillSchema),
});

export type CV = z.infer<typeof cvSchema>;
