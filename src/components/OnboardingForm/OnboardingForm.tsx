import React from 'react';
import { useOnboardingForm } from '../../hooks/useOnboardingForm';
import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    Alert,
    CircularProgress,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const OnboardingForm: React.FC = () => {
    const {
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
    } = useOnboardingForm();

    return (
        <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', py: 4 }}>
            <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>
                <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ mb: 4, fontWeight: 500 }}>
                    Onboarding Form
                </Typography>

                {submitSuccess ? (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        Thanks for submitting your onboarding form
                    </Alert>
                ) : (
                    <>
                        {submitError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {submitError}
                            </Alert>
                        )}

                        <Box component="form" onSubmit={handleSubmit} noValidate>
                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                <TextField
                                    fullWidth
                                    label="First Name"
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    onBlur={validateFirstName}
                                    error={!!errors.firstName}
                                    helperText={errors.firstName}
                                    variant="outlined"
                                    disabled={isSubmitting}
                                />
                                <TextField
                                    fullWidth
                                    label="Last Name"
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    onBlur={validateLastName}
                                    error={!!errors.lastName}
                                    helperText={errors.lastName}
                                    variant="outlined"
                                    disabled={isSubmitting}
                                />
                            </Box>

                            <TextField
                                fullWidth
                                label="Phone Number"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                onBlur={validatePhone}
                                error={!!errors.phone}
                                helperText={errors.phone}
                                placeholder="+15555555555"
                                variant="outlined"
                                sx={{ mb: 2 }}
                                disabled={isSubmitting}
                            />

                            <TextField
                                fullWidth
                                label="Corporation Number"
                                id="corporationNumber"
                                name="corporationNumber"
                                value={formData.corporationNumber}
                                onChange={handleChange}
                                onBlur={validateCorporationNumber}
                                error={!!errors.corporationNumber}
                                helperText={errors.corporationNumber}
                                variant="outlined"
                                sx={{ mb: 3 }}
                                disabled={isSubmitting}
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                color="primary"
                                size="large"
                                disabled={isSubmitting}
                                endIcon={!isSubmitting && <ArrowForwardIcon />}
                                sx={{
                                    py: 1.5,
                                    bgcolor: 'black',
                                    '&:hover': {
                                        bgcolor: '#333',
                                    },
                                }}
                            >
                                {isSubmitting ? <CircularProgress size={24} color="inherit" /> : 'Submit'}
                            </Button>
                        </Box>
                    </>
                )}
            </Paper>
        </Container>
    );
};
