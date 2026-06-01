import * as z from 'zod';

export const studentSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits').max(15, 'Phone number is too long'),
  course: z.string().min(2, 'Course name is required'),
  semester: z.number().int().min(1, 'Semester must be between 1 and 8').max(8, 'Semester must be between 1 and 8'),
});

export type StudentSchemaType = z.infer<typeof studentSchema>;
