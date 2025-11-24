import { test, expect, describe, beforeEach, mock } from 'bun:test';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { OnboardingForm } from './OnboardingForm';
import type { CorporationValidationResponse } from '../../api/onboardingApi';

const mockValidateCorporationNumber = mock((): Promise<CorporationValidationResponse> => Promise.resolve({ valid: true }));
const mockSubmitOnboardingForm = mock(() => Promise.resolve());

mock.module('../../api/onboardingApi', () => ({
    onboardingApi: {
        validateCorporationNumber: mockValidateCorporationNumber,
        submitOnboardingForm: mockSubmitOnboardingForm,
    },
}));

const fillForm = (
    firstName = 'John',
    lastName = 'Doe',
    phone = '+16474567890',
    corporationNumber = '826417395'
) => {
    fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: firstName } });
    fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: lastName } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: phone } });
    fireEvent.change(screen.getByLabelText(/Corporation Number/i), { target: { value: corporationNumber } });
};

describe('OnboardingForm Tests', () => {
    beforeEach(() => {
        mockValidateCorporationNumber.mockClear();
        mockSubmitOnboardingForm.mockClear();

        mockValidateCorporationNumber.mockResolvedValue({ valid: true });
        mockSubmitOnboardingForm.mockResolvedValue(undefined);
    });

    describe('Component Validation', () => {
        describe('First Name Validation', () => {
            let firstNameInput: HTMLInputElement;

            beforeEach(() => {
                render(<OnboardingForm />);
                firstNameInput = screen.getByLabelText(/First Name/i);
            });

            test('should accept a first name with 1 character', async () => {
                fireEvent.change(firstNameInput, { target: { value: 'A' } });
                fireEvent.blur(firstNameInput);

                await waitFor(() => {
                    expect(screen.queryByText('Enter your first name')).toBeFalsy();
                });
            });

            test('should accept a first name with 50 characters', async () => {
                fireEvent.change(firstNameInput, { target: { value: 'A'.repeat(50) } });
                fireEvent.blur(firstNameInput);

                await waitFor(() => {
                    expect(screen.queryByText('Enter your first name')).toBeFalsy();
                });
            });

            test('should reject a first name with 0 characters', async () => {
                fireEvent.change(firstNameInput, { target: { value: '' } });
                fireEvent.blur(firstNameInput);

                await waitFor(() => {
                    expect(screen.getByText('Enter your first name')).toBeTruthy();
                });
            });

            test('should reject a first name with 51 characters', async () => {
                fireEvent.change(firstNameInput, { target: { value: 'A'.repeat(51) } });
                fireEvent.blur(firstNameInput);

                await waitFor(() => {
                    expect(screen.getByText('First name cannot be more than 50 characters')).toBeTruthy();
                });
            });
        });

        describe('Last Name Validation', () => {
            let lastNameInput: HTMLInputElement;

            beforeEach(async () => {
                render(<OnboardingForm />);
                lastNameInput = screen.getByLabelText(/Last Name/i);
            });

            test('should accept a last name with 1 character', async () => {
                fireEvent.change(lastNameInput, { target: { value: 'A' } });
                fireEvent.blur(lastNameInput);

                await waitFor(() => {
                    expect(screen.queryByText('Enter your last name')).toBeFalsy();
                });
            });

            test('should accept a last name with 50 characters', async () => {
                fireEvent.change(lastNameInput, { target: { value: 'A'.repeat(50) } });
                fireEvent.blur(lastNameInput);

                await waitFor(() => {
                    expect(screen.queryByText('Enter your last name')).toBeFalsy();
                });
            });

            test('should reject a last name with 0 characters', async () => {
                fireEvent.change(lastNameInput, { target: { value: '' } });
                fireEvent.blur(lastNameInput);

                await waitFor(() => {
                    expect(screen.getByText('Enter your last name')).toBeTruthy();
                });
            });

            test('should reject a last name with 51 characters', async () => {
                fireEvent.change(lastNameInput, { target: { value: 'A'.repeat(51) } });
                fireEvent.blur(lastNameInput);

                await waitFor(() => {
                    expect(screen.getByText('Last name cannot be more than 50 characters')).toBeTruthy();
                });
            });
        });

        describe('Phone Number Validation', () => {
            let phoneInput: HTMLInputElement;

            beforeEach(async () => {
                render(<OnboardingForm />);
                phoneInput = screen.getByLabelText(/Phone Number/i);
            });

            test('should accept a valid Canadian phone number', async () => {
                fireEvent.change(phoneInput, { target: { value: '+16474567890' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.queryByText(/Enter a valid Canadian phone number/i)).toBeFalsy();
                });
            });

            test('should reject a number that does not start with +1 and show an error message', async () => {
                fireEvent.change(phoneInput, { target: { value: '1234567890' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.getByText(/Enter a valid Canadian phone number/i)).toBeTruthy();
                });
            });

            test('should reject a number that is too short and show an error message', async () => {
                fireEvent.change(phoneInput, { target: { value: '+164745' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.getByText(/Enter a valid Canadian phone number/i)).toBeTruthy();
                });
            });

            test('should reject a number that is too long and show an error message', async () => {
                fireEvent.change(phoneInput, { target: { value: '+141688888888' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.getByText(/Enter a valid Canadian phone number/i)).toBeTruthy();
                });
            });

            test('should reject a number with a San Francisco area code and show an error message', async () => {
                fireEvent.change(phoneInput, { target: { value: '+16282644136' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.getByText(/Enter a valid Canadian phone number/i)).toBeTruthy();
                });
            });

            test('should hide the error message when the input is valid', async () => {
                fireEvent.change(phoneInput, { target: { value: '+16282644136' } });
                fireEvent.blur(phoneInput);

                /**
                 * Show error message
                 */
                await waitFor(() => {
                    expect(screen.getByText(/Enter a valid Canadian phone number/i)).toBeTruthy();
                });

                /**
                 * Hide error message since the number is now valid
                 */
                fireEvent.change(phoneInput, { target: { value: '+16474567890' } });
                fireEvent.blur(phoneInput);

                await waitFor(() => {
                    expect(screen.queryByText(/Enter a valid Canadian phone number/i)).toBeFalsy();
                });
            });
        });

        describe('Corporation Number Validation', () => {
            let corpInput: HTMLInputElement;

            beforeEach(async () => {
                mockValidateCorporationNumber.mockResolvedValue({ valid: true });
                render(<OnboardingForm />);
                corpInput = screen.getByLabelText(/Corporation Number/i);
            });

            test('should accept a valid corporation number', async () => {
                const validCorpNumber = '123456789';

                fireEvent.change(corpInput, { target: { value: validCorpNumber } });
                fireEvent.blur(corpInput);

                await waitFor(() => {
                    expect(mockValidateCorporationNumber).toHaveBeenCalledWith(validCorpNumber);
                });

                expect(screen.queryByText('Invalid corporation number')).toBeFalsy();
            });

            test('should reject an invalid corporation number and show an error message', async () => {
                mockValidateCorporationNumber.mockResolvedValue({
                    valid: false,
                    message: 'Invalid corporation number'
                });

                const invalidCorpNumber = '999999999';

                fireEvent.change(corpInput, { target: { value: invalidCorpNumber } });
                fireEvent.blur(corpInput);

                await waitFor(() => {
                    expect(mockValidateCorporationNumber).toHaveBeenCalledWith(invalidCorpNumber);
                });

                expect(screen.getByText('Invalid corporation number')).toBeTruthy();
            });

            test('should hide the error message when the input is valid', async () => {
                mockValidateCorporationNumber.mockResolvedValue({
                    valid: false,
                    message: 'Invalid corporation number'
                });

                fireEvent.change(corpInput, { target: { value: '999999999' } });
                fireEvent.blur(corpInput);

                /**
                 * Show error message
                 */
                await waitFor(() => {
                    expect(screen.getByText('Invalid corporation number')).toBeTruthy();
                });

                /**
                 * Hide error message since the number is now valid
                 */
                mockValidateCorporationNumber.mockResolvedValue({ valid: true });

                fireEvent.change(corpInput, { target: { value: '123456789' } });
                fireEvent.blur(corpInput);

                await waitFor(() => {
                    expect(screen.queryByText('Invalid corporation number')).toBeFalsy();
                });
            });
        });
    });

    describe('Form Submit', () => {
        test('should display required field errors when submitting an empty form', async () => {
            render(<OnboardingForm />);

            fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

            await waitFor(() => {
                expect(screen.getByText('Enter your first name')).toBeTruthy();
            }, { timeout: 1000 });

            expect(screen.getByText('Enter your last name')).toBeTruthy();
            expect(screen.getByText('Enter a valid Canadian phone number (e.g. +15555555555)')).toBeTruthy();
            expect(screen.getByText('Corporation number must be 9 characters')).toBeTruthy();

            expect(mockSubmitOnboardingForm).not.toHaveBeenCalled();
        });

        test('should disable all fields while submitting', async () => {
            render(<OnboardingForm />);

            // Create a promise that we can resolve once we validate the form elements are disabled
            let completeSubmit: () => void = mock();
            const submitPromise = new Promise<void>((resolve) => {
                completeSubmit = resolve;
            });

            mockSubmitOnboardingForm.mockImplementation(() => submitPromise);

            fillForm();

            fireEvent.blur(screen.getByLabelText(/Corporation Number/i));
            await waitFor(() => expect(mockValidateCorporationNumber).toHaveBeenCalled());

            fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

            await waitFor(() => {
                expect(screen.getByRole('progressbar')).toBeTruthy();
            });

            const firstNameInput = screen.getByLabelText(/First Name/i) as HTMLInputElement;
            const lastNameInput = screen.getByLabelText(/Last Name/i) as HTMLInputElement;
            const phoneInput = screen.getByLabelText(/Phone Number/i) as HTMLInputElement;
            const corpInput = screen.getByLabelText(/Corporation Number/i) as HTMLInputElement;
            const submitButton = screen.getByRole('button').closest('button[type="submit"]') as HTMLButtonElement;

            expect(firstNameInput.disabled).toBe(true);
            expect(lastNameInput.disabled).toBe(true);
            expect(phoneInput.disabled).toBe(true);
            expect(corpInput.disabled).toBe(true);
            expect(submitButton.disabled).toBe(true);

            completeSubmit();
            await waitFor(() => {
                expect(screen.getByText('Thanks for submitting your onboarding form')).toBeTruthy();
            });
        });

        test('should keep form values and show error message when submit fails', async () => {
            render(<OnboardingForm />);
            const submitError = 'Failed to process request due to server-side validation.';

            mockSubmitOnboardingForm.mockRejectedValue(new Error(submitError));

            const testData = {
                firstName: 'John',
                lastName: 'Doe',
                phone: '+16474567890',
                corporationNumber: '826417395'
            };

            fillForm(testData.firstName, testData.lastName, testData.phone, testData.corporationNumber);

            fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

            await waitFor(() => {
                expect(screen.getByRole('alert')).toBeTruthy();
                expect(screen.getByText(submitError)).toBeTruthy();
            });

            const firstNameInput = screen.getByLabelText(/First Name/i) as HTMLInputElement;
            const lastNameInput = screen.getByLabelText(/Last Name/i) as HTMLInputElement;
            const phoneInput = screen.getByLabelText(/Phone Number/i) as HTMLInputElement;
            const corpInput = screen.getByLabelText(/Corporation Number/i) as HTMLInputElement;

            expect(firstNameInput.value).toBe(testData.firstName);
            expect(lastNameInput.value).toBe(testData.lastName);
            expect(phoneInput.value).toBe(testData.phone);
            expect(corpInput.value).toBe(testData.corporationNumber);

            expect(screen.queryByRole('progressbar')).toBeFalsy();
            const submitButton = screen.getByRole('button', { name: /Submit/i }) as HTMLButtonElement;
            expect(submitButton.disabled).toBe(false);
        });

        test('should hide the form when submit succeeds', async () => {
            render(<OnboardingForm />);
            fillForm();

            fireEvent.blur(screen.getByLabelText(/Corporation Number/i));
            await waitFor(() => expect(mockValidateCorporationNumber).toHaveBeenCalled());

            fireEvent.click(screen.getByRole('button', { name: /Submit/i }));

            await waitFor(() => {
                expect(screen.getByRole('progressbar')).toBeTruthy();
            });

            await waitFor(() => {
                expect(mockSubmitOnboardingForm).toHaveBeenCalledTimes(1);
            });

            expect(screen.getByText('Thanks for submitting your onboarding form')).toBeTruthy();
            expect(screen.queryByRole('form')).toBeFalsy();
        });
    });
});
