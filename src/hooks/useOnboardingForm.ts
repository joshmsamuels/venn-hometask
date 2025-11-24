import { useState } from 'react';
import type { OnboardingFormData } from '../types/onboarding';
import { onboardingSchema } from '../types/onboarding';
import { onboardingApi } from '../api/onboardingApi';
import { z } from 'zod';

interface Errors {
    [key: string]: string;
}

export const useOnboardingForm = () => {
    const [formData, setFormData] = useState<OnboardingFormData>({
        firstName: '',
        lastName: '',
        phone: '',
        corporationNumber: '',
    });

    const [errors, setErrors] = useState<Errors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const validateFirstName = () => {
        try {
            onboardingSchema.shape.firstName.parse(formData.firstName);
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.firstName;
                return newErrors;
            });
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrors((prev) => ({
                    ...prev,
                    firstName: error.issues[0]?.message || 'Invalid first name',
                }));
            }
        }
    };

    const validateLastName = () => {
        try {
            onboardingSchema.shape.lastName.parse(formData.lastName);
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.lastName;
                return newErrors;
            });
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrors((prev) => ({
                    ...prev,
                    lastName: error.issues[0]?.message || 'Invalid last name',
                }));
            }
        }
    };

    const validatePhone = () => {
        try {
            onboardingSchema.shape.phone.parse(formData.phone);
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.phone;
                return newErrors;
            });
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrors((prev) => ({
                    ...prev,
                    phone: error.issues[0]?.message || 'Invalid phone number',
                }));
            }
        }
    };

    const validateCorporationNumber = async () => {
        try {
            onboardingSchema.shape.corporationNumber.parse(formData.corporationNumber);

            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors.corporationNumber;
                return newErrors;
            });

            const response = await onboardingApi.validateCorporationNumber(formData.corporationNumber);
            if (!response.valid) {
                setErrors((prev) => ({
                    ...prev,
                    corporationNumber: response.message || 'Invalid corporation number',
                }));
            }
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrors((prev) => ({
                    ...prev,
                    corporationNumber: error.issues[0]?.message || 'Invalid corporation number',
                }));
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clears submission error banner when a user interacts with the form
        if (submitError) setSubmitError(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        setSubmitError(null);
        setSubmitSuccess(false);

        const result = onboardingSchema.safeParse(formData);

        if (!result.success) {
            const newErrors: Errors = {};
            result.error.issues.forEach((err: z.core.$ZodIssue) => {
                if (err.path[0]) {
                    newErrors[err.path[0] as string] = err.message;
                }
            });
            setErrors(newErrors);
            setIsSubmitting(false);
            return;
        }

        try {
            await onboardingApi.submitOnboardingForm(formData);
            setSubmitSuccess(true);
        } catch (error) {
            if (error instanceof Error) {
                setSubmitError(error.message);
            } else {
                setSubmitError('We could not submit your onboarding form. Please try again later.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        errors,
        isSubmitting,
        submitError,
        submitSuccess,
        handleChange,
        validateFirstName,
        validateLastName,
        validatePhone,
        validateCorporationNumber,
        handleSubmit,
    };
};
