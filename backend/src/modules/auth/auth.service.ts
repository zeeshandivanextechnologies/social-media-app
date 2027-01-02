import crypto from 'crypto';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import QRCode from 'qrcode';
import { prisma } from '../../database/prisma';
import { sendOtpEmail } from '../../services/email.service';
import {
  ClaimUsernameInput,
  CompleteProfileInput,
  ForgotPasswordInput,
  GoogleAuthInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  SaveInterestsInput,
  SavePermissionsInput,
  Setup2faInput,
  ToggleFollowInput,
  Verify2faInput,
  VerifyOtpInput,
} from './auth.validation';

// Dynamic import-safe TOTP helper compatible with otplib v12 & v13
// eslint-disable-next-line @typescript-eslint/no-var-requires
const otplib = require('otplib');

function generateTotpSecret(): string {
  if (typeof otplib.generateSecret === 'function') return otplib.generateSecret();
  if (otplib.authenticator?.generateSecret) return otplib.authenticator.generateSecret();
  throw new Error('Could not generate TOTP secret');
}

function buildTotpUri(email: string, secret: string): string {
  if (typeof otplib.generateURI === 'function') {
    return otplib.generateURI({ issuer: 'Kanso', label: email, secret });
  }
  if (otplib.authenticator?.keyuri) {
    return otplib.authenticator.keyuri(email, 'Kanso', secret);
  }
  return `otpauth://totp/Kanso:${encodeURIComponent(email)}?secret=${secret}&issuer=Kanso`;
}

async function checkTotpToken(token: string, secret: string): Promise<boolean> {
  if (typeof otplib.verify === 'function') {
    const res = await otplib.verify({ token, secret });
    return typeof res === 'boolean' ? res : Boolean(res?.valid);
  }
  if (otplib.authenticator?.check) {
    return Boolean(otplib.authenticator.check(token, secret));
  }
  return false;
}

function generateSixDigitOtp(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export async function registerUser(input: RegisterInput) {
  const existingEmail = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existingEmail) {
    const error = new Error('An account with this email already exists.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 409;
    throw error;
  }

  if (input.username) {
    const existingUsername = await prisma.user.findUnique({
      where: { username: input.username },
    });
    if (existingUsername) {
      const error = new Error('This username is already taken.') as Error & {
        statusCode?: number;
      };
      error.statusCode = 409;
      throw error;
    }
  }

  const passwordHash = await argon2.hash(input.password);
  const otpCode = generateSixDigitOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const user = await prisma.user.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      passwordHash,
      username: input.username,
      otpCode,
      otpExpiresAt,
    },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      role: true,
      isVerified: true,
      createdAt: true,
    },
  });

  await sendOtpEmail(user.email, otpCode, 'register');
  return user;
}

export async function verifyUserOtp(input: VerifyOtpInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  if (!user.otpCode || !user.otpExpiresAt) {
    const error = new Error('No active OTP found. Please request a new code.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  if (user.otpExpiresAt.getTime() < Date.now()) {
    const error = new Error('OTP has expired. Please request a new code.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  if (user.otpCode !== input.otp) {
    const error = new Error('Invalid verification code.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  return prisma.user.update({
    where: { id: user.id },
    data: {
      isVerified: true,
      otpCode: null,
      otpExpiresAt: null,
    },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      role: true,
      isVerified: true,
    },
  });
}

export async function claimUsername(input: ClaimUsernameInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const existing = await prisma.user.findUnique({
    where: { username: input.username },
  });

  if (existing && existing.id !== user.id) {
    const error = new Error(`@${input.username} is already taken.`) as Error & {
      statusCode?: number;
    };
    error.statusCode = 409;
    throw error;
  }

  return prisma.user.update({
    where: { id: user.id },
    data: { username: input.username },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      isVerified: true,
    },
  });
}

export async function checkUsernameAvailability(username: string) {
  const clean = username.trim().replace(/^@/, '').toLowerCase();
  if (clean.length < 3) {
    return { available: false, username: clean };
  }

  const existing = await prisma.user.findUnique({
    where: { username: clean },
    select: { id: true },
  });

  return {
    available: !existing,
    username: clean,
  };
}

export async function getUsernameSuggestions(email: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { fullName: true, email: true },
  });

  if (!user) return [];

  const base = user.fullName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const first =
    base[0] ||
    user.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase();
  const last = base[1] || '';

  const candidates = [
    last ? `${first}.${last}` : `${first}.app`,
    last ? `${first}_${last}` : `${first}_official`,
    `${first}.${Math.floor(10 + Math.random() * 89)}`,
    last ? `${last}.${first}` : `${first}${Math.floor(100 + Math.random() * 899)}`,
  ]
    .map((u) => u.slice(0, 28))
    .filter((v, i, arr) => arr.indexOf(v) === i);

  const existing = await prisma.user.findMany({
    where: { username: { in: candidates } },
    select: { username: true },
  });

  const taken = new Set(existing.map((e) => e.username));
  return candidates.filter((c) => !taken.has(c)).slice(0, 3);
}

export async function changeUserEmail(
  currentEmail: string,
  newEmail: string,
  currentPassword: string
) {
  const user = await prisma.user.findUnique({
    where: { email: currentEmail.trim().toLowerCase() },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const validPassword = await argon2.verify(user.passwordHash, currentPassword);
  if (!validPassword) {
    const error = new Error('Incorrect current password.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 401;
    throw error;
  }

  const cleanNew = newEmail.trim().toLowerCase();
  if (cleanNew === user.email) {
    const error = new Error('New email must be different from your current email.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  const existing = await prisma.user.findUnique({
    where: { email: cleanNew },
    select: { id: true },
  });

  if (existing) {
    const error = new Error('This email is already registered to another account.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 409;
    throw error;
  }

  const otpCode = generateSixDigitOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      email: cleanNew,
      isVerified: false,
      otpCode,
      otpExpiresAt,
    },
    select: {
      id: true,
      email: true,
      isVerified: true,
    },
  });

  await sendOtpEmail(cleanNew, otpCode, 'register');
  return updated;
}

export async function updatePhoneNumber(email: string, phone: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true, email: true },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const otpCode = generateSixDigitOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      phone: phone.trim(),
      otpCode,
      otpExpiresAt,
    },
    select: {
      id: true,
      email: true,
      phone: true,
    },
  });

  if (process.env.NODE_ENV !== 'production') {
    console.log(`\n📱 [DEV MOBILE OTP] Phone: ${phone.trim()} | Code: ${otpCode}\n`);
  }

  return updated;
}

export async function completeProfile(input: CompleteProfileInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  if (input.username && input.username !== user.username) {
    const existingUsername = await prisma.user.findUnique({
      where: { username: input.username },
    });
    if (existingUsername && existingUsername.id !== user.id) {
      const error = new Error(`@${input.username} is already taken.`) as Error & {
        statusCode?: number;
      };
      error.statusCode = 409;
      throw error;
    }
  }

  return prisma.user.update({
    where: { id: user.id },
    data: {
      fullName: input.fullName ?? user.fullName,
      username: input.username ?? user.username,
      bio: input.bio ?? user.bio,
      website: input.website ?? user.website,
      dateOfBirth: input.dateOfBirth ?? user.dateOfBirth,
      avatarUrl: input.avatarUrl ?? user.avatarUrl,
    },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      bio: true,
      website: true,
      avatarUrl: true,
      isVerified: true,
    },
  });
}

export async function getAllInterests() {
  return prisma.interest.findMany({
    where: { isActive: true },
    orderBy: { label: 'asc' },
    select: {
      slug: true,
      label: true,
      iconName: true,
    },
  });
}

export async function saveUserInterests(input: SaveInterestsInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  return prisma.user.update({
    where: { id: user.id },
    data: { interests: input.interests },
    select: {
      id: true,
      email: true,
      interests: true,
    },
  });
}

export async function getSuggestedCreators(email?: string) {
  const currentUser = email
    ? await prisma.user.findUnique({
        where: { email: email.trim().toLowerCase() },
        select: { id: true },
      })
    : null;

  const users = await prisma.user.findMany({
    where: {
      isActive: true,
      ...(currentUser ? { id: { not: currentUser.id } } : {}),
    },
    take: 10,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      fullName: true,
      username: true,
      avatarUrl: true,
      isVerified: true,
    },
  });

  const followingSet = new Set<string>();
  if (currentUser && users.length > 0) {
    const follows = await prisma.follow.findMany({
      where: {
        followerId: currentUser.id,
        followingId: { in: users.map((u) => u.id) },
      },
      select: { followingId: true },
    });
    follows.forEach((f) => followingSet.add(f.followingId));
  }

  return users.map((u) => ({
    ...u,
    isFollowing: followingSet.has(u.id),
  }));
}

export async function toggleFollow(input: ToggleFollowInput) {
  const follower = await prisma.user.findUnique({
    where: { email: input.followerEmail },
    select: { id: true },
  });

  if (!follower) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const existing = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: follower.id,
        followingId: input.targetUserId,
      },
    },
  });

  if (existing) {
    await prisma.follow.delete({ where: { id: existing.id } });
    return { isFollowing: false };
  }

  await prisma.follow.create({
    data: {
      followerId: follower.id,
      followingId: input.targetUserId,
    },
  });
  return { isFollowing: true };
}

export async function saveUserPermissions(input: SavePermissionsInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  return prisma.user.update({
    where: { id: user.id },
    data: {
      cameraPermission: input.camera,
      micPermission: input.microphone,
      notifPermission: input.notifications,
    },
    select: {
      id: true,
      email: true,
      cameraPermission: true,
      micPermission: true,
      notifPermission: true,
    },
  });
}

export async function setup2fa(input: Setup2faInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const secret = generateTotpSecret();
  const otpauthUrl = buildTotpUri(user.email, secret);
  const qrCodeUrl = await QRCode.toDataURL(otpauthUrl);

  await prisma.user.update({
    where: { id: user.id },
    data: { twoFactorSecret: secret },
  });

  return {
    secret,
    otpauthUrl,
    qrCodeUrl,
  };
}

export async function verify2fa(input: Verify2faInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  if (input.method === 'authenticator') {
    if (!input.token || !/^\d{6}$/.test(input.token)) {
      const error = new Error('Please enter the 6-digit code from your authenticator app.') as Error & {
        statusCode?: number;
      };
      error.statusCode = 400;
      throw error;
    }

    if (!user.twoFactorSecret) {
      const error = new Error('Authenticator setup not started. Please generate QR code first.') as Error & {
        statusCode?: number;
      };
      error.statusCode = 400;
      throw error;
    }

    const isValid = await checkTotpToken(input.token, user.twoFactorSecret);
    if (!isValid) {
      const error = new Error('Invalid authenticator code. Please try again.') as Error & {
        statusCode?: number;
      };
      error.statusCode = 400;
      throw error;
    }
  }

  return prisma.user.update({
    where: { id: user.id },
    data: {
      twoFactorEnabled: true,
      twoFactorMethod: input.method,
      acceptedTerms: input.acceptedTerms,
    },
    select: {
      id: true,
      email: true,
      twoFactorEnabled: true,
      twoFactorMethod: true,
      acceptedTerms: true,
    },
  });
}

export async function loginUser(input: LoginInput) {
  const cleanIdentifier = input.identifier.replace(/^@/, '').toLowerCase();

  const user = await prisma.user.findFirst({
    where: {
      OR: [{ email: cleanIdentifier }, { username: cleanIdentifier }],
    },
  });

  if (!user) {
    const error = new Error('Invalid email/username or password.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 401;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error('This account has been deactivated or suspended.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 403;
    throw error;
  }

  const isPasswordValid = await argon2.verify(user.passwordHash, input.password);
  if (!isPasswordValid) {
    const error = new Error('Invalid email/username or password.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 401;
    throw error;
  }

  const accessSecret = process.env.JWT_ACCESS_SECRET || 'kanso-dev-access-secret';
  const refreshSecret = process.env.JWT_REFRESH_SECRET || 'kanso-dev-refresh-secret';

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    accessSecret,
    { expiresIn: '7d' }
  );

  const refreshToken = jwt.sign(
    { sub: user.id },
    refreshSecret,
    { expiresIn: '7d' }
  );

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      website: user.website,
      role: user.role,
      isVerified: user.isVerified,
      twoFactorEnabled: user.twoFactorEnabled,
    },
  };
}

export async function forgotPassword(input: ForgotPasswordInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true, email: true },
  });

  if (!user) {
    const error = new Error('No account found with this email address.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 404;
    throw error;
  }

  const otpCode = generateSixDigitOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await prisma.user.update({
    where: { id: user.id },
    data: { otpCode, otpExpiresAt },
  });

  await sendOtpEmail(user.email, otpCode, 'reset');
  return { email: user.email };
}

export async function resetPassword(input: ResetPasswordInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const passwordHash = await argon2.hash(input.newPassword);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      otpCode: null,
      otpExpiresAt: null,
    },
  });

  return { success: true };
}

export async function getUserProfile(identifier: { userId?: string; email?: string }) {
  const user = await prisma.user.findUnique({
    where: identifier.userId
      ? { id: identifier.userId }
      : { email: identifier.email },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      phone: true,
      avatarUrl: true,
      bio: true,
      website: true,
      role: true,
      isVerified: true,
      createdAt: true,
    },
  });

  if (!user) {
    const error = new Error('User not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const [followersCount, followingCount, postsCount, posts] = await Promise.all([
    prisma.follow.count({ where: { followingId: user.id } }),
    prisma.follow.count({ where: { followerId: user.id } }),
    prisma.post.count({ where: { authorId: user.id } }),
    prisma.post.findMany({
      where: { authorId: user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        imageUrl: true,
        caption: true,
        type: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    ...user,
    followersCount,
    followingCount,
    postsCount,
    posts,
  };
}

export async function googleSignIn(input: GoogleAuthInput) {
  const response = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(input.idToken)}`
  );

  if (!response.ok) {
    const error = new Error('Invalid or expired Google token.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 401;
    throw error;
  }

  const payload = (await response.json()) as {
    email?: string;
    name?: string;
    picture?: string;
    email_verified?: string | boolean;
  };

  if (!payload.email) {
    const error = new Error('Google account email is missing.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  const email = payload.email.trim().toLowerCase();
  const fullName = payload.name?.trim() || email.split('@')[0];

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    const randomPassword = await argon2.hash(crypto.randomBytes(24).toString('hex'));
    user = await prisma.user.create({
      data: {
        fullName,
        email,
        passwordHash: randomPassword,
        avatarUrl: payload.picture || null,
        isVerified: true,
      },
    });
  } else if (!user.isActive) {
    const error = new Error('This account has been deactivated or suspended.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 403;
    throw error;
  }

  const accessSecret = process.env.JWT_ACCESS_SECRET || 'kanso-dev-access-secret';
  const refreshSecret = process.env.JWT_REFRESH_SECRET || 'kanso-dev-refresh-secret';

  const accessToken = jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    accessSecret,
    { expiresIn: '7d' }
  );

  const refreshToken = jwt.sign({ sub: user.id }, refreshSecret, {
    expiresIn: '7d',
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      website: user.website,
      role: user.role,
      isVerified: user.isVerified,
      twoFactorEnabled: user.twoFactorEnabled,
    },
  };
}

export async function generateProfileQr(email: string, accentColor = '#A6331B') {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: {
      id: true,
      fullName: true,
      username: true,
      email: true,
      phone: true,
      avatarUrl: true,
    },
  });

  if (!user) {
    const error = new Error('User not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const handle = user.username || user.id;
  const profileUrl = `https://kanso.app/${handle}`;
  const qrCodeUrl = await QRCode.toDataURL(profileUrl, {
    width: 420,
    margin: 2,
    color: {
      dark: accentColor,
      light: '#FFFFFF',
    },
  });

  return {
    user,
    handle,
    profileUrl,
    qrCodeUrl,
  };
}

export async function changePassword(input: {
  email: string;
  currentPassword: string;
  newPassword: string;
}) {
  const email = input.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      passwordHash: true,
    },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const isValid = await argon2.verify(user.passwordHash, input.currentPassword);
  if (!isValid) {
    const error = new Error('Current password is incorrect.') as Error & { statusCode?: number };
    error.statusCode = 400;
    throw error;
  }

  if (input.currentPassword === input.newPassword) {
    const error = new Error('New password must be different from your current password.') as Error & {
      statusCode?: number;
    };
    error.statusCode = 400;
    throw error;
  }

  const newHash = await argon2.hash(input.newPassword);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: newHash },
  });

  return { updated: true };
}

export async function getUserConnections(email: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: {
      id: true,
      username: true,
      fullName: true,
      email: true,
    },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  const [followerRows, followingRows] = await Promise.all([
    prisma.follow.findMany({
      where: { followingId: user.id },
      orderBy: { createdAt: 'desc' },
      select: { followerId: true },
    }),
    prisma.follow.findMany({
      where: { followerId: user.id },
      orderBy: { createdAt: 'desc' },
      select: { followingId: true },
    }),
  ]);

  const followerIds = followerRows.map((r) => r.followerId);
  const followingIds = followingRows.map((r) => r.followingId);
  const followingSet = new Set(followingIds);

  const [followerUsers, followingUsers] = await Promise.all([
    followerIds.length > 0
      ? prisma.user.findMany({
          where: { id: { in: followerIds } },
          select: {
            id: true,
            fullName: true,
            username: true,
            avatarUrl: true,
            isVerified: true,
          },
        })
      : Promise.resolve([]),
    followingIds.length > 0
      ? prisma.user.findMany({
          where: { id: { in: followingIds } },
          select: {
            id: true,
            fullName: true,
            username: true,
            avatarUrl: true,
            isVerified: true,
          },
        })
      : Promise.resolve([]),
  ]);

  const followerMap = new Map(followerUsers.map((u) => [u.id, u]));
  const followingMap = new Map(followingUsers.map((u) => [u.id, u]));

  const followers = followerIds
    .map((id) => followerMap.get(id))
    .filter((u): u is NonNullable<typeof u> => Boolean(u))
    .map((u) => ({
      ...u,
      isFollowingBack: followingSet.has(u.id),
    }));

  const following = followingIds
    .map((id) => followingMap.get(id))
    .filter((u): u is NonNullable<typeof u> => Boolean(u))
    .map((u) => ({
      ...u,
      isFollowing: true,
    }));

  return {
    user,
    followers,
    following,
    followersCount: followers.length,
    followingCount: following.length,
  };
}

export async function removeFollower(email: string, followerUserId: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true },
  });

  if (!user) {
    const error = new Error('Account not found.') as Error & { statusCode?: number };
    error.statusCode = 404;
    throw error;
  }

  await prisma.follow.deleteMany({
    where: {
      followerId: followerUserId,
      followingId: user.id,
    },
  });

  return { removed: true };
}
