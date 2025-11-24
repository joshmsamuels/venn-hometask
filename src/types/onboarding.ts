import { z } from 'zod';
import { PhoneNumberUtil } from 'google-libphonenumber';

const phoneUtil = PhoneNumberUtil.getInstance();
const CANADIAN_COUNTRY_CODE = 'CA';

export const onboardingSchema = z.object({
    firstName: z.string().trim().min(1, 'Enter your first name').max(50, 'First name cannot be more than 50 characters'),
    lastName: z.string().trim().min(1, 'Enter your last name').max(50, 'Last name cannot be more than 50 characters'),
    phone: z.string()
        .trim()
        .refine((val) => {
            return val.startsWith('+1') && phoneUtil.isValidNumberForRegion(phoneUtil.parse(val), CANADIAN_COUNTRY_CODE)
        }, {
            message: 'Enter a valid Canadian phone number (e.g. +15555555555)',
        }),
    corporationNumber: z.string()
        .trim()
        .refine((val) => val.length === 9, { message: 'Corporation number must be 9 characters' }),
});

export type OnboardingFormData = z.infer<typeof onboardingSchema>;
