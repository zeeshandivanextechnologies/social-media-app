import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80),
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(30)
    .regex(/^[a-zA-Z0-9._]+$/, 'Username can only contain letters, numbers, dots, and underscores')
    .toLowerCase()
    .optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const verifyOtpSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'OTP must be a 6-digit numeric code'),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export const claimUsernameSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(30)
    .regex(/^[a-zA-Z0-9._]+$/, 'Username can only contain letters, numbers, dots, and underscores')
    .toLowerCase(),
});

export type ClaimUsernameInput = z.infer<typeof claimUsernameSchema>;

export const completeProfileSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(80).optional(),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(30)
    .regex(/^[a-zA-Z0-9._]+$/, 'Username can only contain letters, numbers, dots, and underscores')
    .toLowerCase()
    .optional(),
  bio: z.string().trim().max(300, 'Bio must be 300 characters or less').optional(),
  website: z.string().trim().max(200, 'Website URL is too long').optional(),
  dateOfBirth: z.string().trim().max(20).optional(),
  avatarUrl: z.string().trim().optional(),
});

export type CompleteProfileInput = z.infer<typeof completeProfileSchema>;

export const saveInterestsSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  interests: z.array(z.string().trim().min(1)).min(1, 'Please select at least 1 interest'),
});

export type SaveInterestsInput = z.infer<typeof saveInterestsSchema>;

export const toggleFollowSchema = z.object({
  followerEmail: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  targetUserId: z.string().trim().min(1, 'Target user ID is required'),
});

export type ToggleFollowInput = z.infer<typeof toggleFollowSchema>;

export const savePermissionsSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  camera: z.boolean(),
  microphone: z.boolean(),
  notifications: z.boolean(),
});

export type SavePermissionsInput = z.infer<typeof savePermissionsSchema>;

export const setup2faSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
});

export type Setup2faInput = z.infer<typeof setup2faSchema>;

export const verify2faSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  method: z.enum(['authenticator', 'sms']),
  token: z.string().trim().optional(),
  acceptedTerms: z.boolean().refine((v) => v === true, 'Please accept the Terms of Service'),
});

export type Verify2faInput = z.infer<typeof verify2faSchema>;

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Please enter your email or username').toLowerCase(),
  password: z.string().min(1, 'Please enter your password'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
  newPassword: z.string().min(8, 'Password must be at least 8 characters').max(128),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const googleAuthSchema = z.object({
  idToken: z.string().trim().min(1, 'Google ID token is required'),
});

export type GoogleAuthInput = z.infer<typeof googleAuthSchema>;
