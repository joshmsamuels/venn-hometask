import type { OnboardingFormData } from '../types/onboarding';

const BASE_URL = 'https://fe-hometask-api.qa.vault.tryvault.com';

export interface CorporationValidationResponse {
    corporationNumber?: string;
    valid: boolean;
    message?: string;
}
const validateCorporationNumber = async (corporationNumber: string): Promise<CorporationValidationResponse> => {
    try {
        const response = await fetch(`${BASE_URL}/corporation-number/${corporationNumber}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error validating corporation number:', error);
        return { valid: false, message: 'Network error validating corporation number' };
    }
};

export interface SubmissionResponse {
    message?: string;
}
const submitOnboardingForm = async (data: OnboardingFormData): Promise<void> => {
    const response = await fetch(`${BASE_URL}/profile-details`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const errorData: SubmissionResponse = await response.json();
        throw new Error(errorData.message || 'Failed to submit form');
    }
};

export const onboardingApi = {
    validateCorporationNumber,
    submitOnboardingForm,
};
