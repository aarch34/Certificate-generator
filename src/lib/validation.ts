import { z } from 'zod';

// Tournament categories, in the order shown on the poster.
export const CATEGORIES = [
  { value: 'U-8', label: 'Under 8', certificateLabel: 'Under-8' },
  { value: 'U-10', label: 'Under 10', certificateLabel: 'Under-10' },
  { value: 'U-12', label: 'Under 12', certificateLabel: 'Under-12' },
  { value: 'U-14', label: 'Under 14', certificateLabel: 'Under-14' },
  { value: 'OPEN', label: 'Open', certificateLabel: 'Open' },
] as const;

export type CategoryValue = (typeof CATEGORIES)[number]['value'];

const categoryValues = CATEGORIES.map((c) => c.value) as [CategoryValue, ...CategoryValue[]];

export const getCategoryLabel = (value: CategoryValue) =>
  CATEGORIES.find((c) => c.value === value)?.certificateLabel ?? value;

export const participantSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .transform((val) => {
      // Trim ends and collapse multiple spaces inside into one.
      return val.trim().replace(/\s+/g, ' ');
    })
    .pipe(
      z
        .string()
        .min(3, 'Name must be at least 3 characters long')
        .max(40, 'Name must not exceed 40 characters')
        // Must contain at least one letter.
        .refine((val) => /[a-zA-Z]/.test(val), {
          message: 'Name must contain at least one letter',
        })
        // Must not be numbers-only (e.g. "123456")
        .refine((val) => !/^\d+$/.test(val), {
          message: 'Name cannot contain only numbers',
        })
    ),
  category: z.enum(categoryValues, {
    error: 'Please choose your category',
  }),
});

export type ParticipantFormInput = z.input<typeof participantSchema>;
export type ParticipantFormValues = z.output<typeof participantSchema>;
