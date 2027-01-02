import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import {
  claimUsernameSchema,
  completeProfileSchema,
  forgotPasswordSchema,
  googleAuthSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  saveInterestsSchema,
  savePermissionsSchema,
  setup2faSchema,
  toggleFollowSchema,
  verify2faSchema,
  verifyOtpSchema,
} from './auth.validation';
import jwt from 'jsonwebtoken';
import { prisma } from '../../database/prisma';
import {
  changeUserEmail,
  changePassword,
  checkUsernameAvailability,
  claimUsername,
  completeProfile,
  forgotPassword,
  generateProfileQr,
  getAllInterests,
  getSuggestedCreators,
  getUserConnections,
  getUserProfile,
  getUsernameSuggestions,
  googleSignIn,
  loginUser,
  registerUser,
  removeFollower,
  resetPassword,
  saveUserInterests,
  saveUserPermissions,
  setup2fa,
  toggleFollow,
  updatePhoneNumber,
  verify2fa,
  verifyUserOtp,
} from './auth.service';

function handleAuthError(err: unknown, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: err.issues[0]?.message || 'Validation failed',
      errors: err.issues,
    });
    return;
  }

  const status = (err as Error & { statusCode?: number }).statusCode || 500;
  if (status < 500) {
    res.status(status).json({
      success: false,
      message: (err as Error).message,
    });
    return;
  }

  next(err);
}

export async function registerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = registerSchema.parse(req.body);
    const user = await registerUser(parsed);

    res.status(201).json({
      success: true,
      message: 'Account created. Verification code sent to your email.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function verifyOtpController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = verifyOtpSchema.parse(req.body);
    const user = await verifyUserOtp(parsed);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function claimUsernameController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = claimUsernameSchema.parse(req.body);
    const user = await claimUsername(parsed);

    res.status(200).json({
      success: true,
      message: 'Username claimed successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function checkUsernameController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const username = String(req.query.username || '').trim().toLowerCase();
    const result = await checkUsernameAvailability(username);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}


export async function usernameSuggestionsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) {
      res.status(200).json({ success: true, data: { suggestions: [] } });
      return;
    }
    const suggestions = await getUsernameSuggestions(email);
    res.status(200).json({
      success: true,
      data: { suggestions },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function completeProfileController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = completeProfileSchema.parse(req.body);
    const user = await completeProfile(parsed);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function getInterestsController(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const interests = await getAllInterests();
    res.status(200).json({
      success: true,
      data: { interests },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function saveInterestsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = saveInterestsSchema.parse(req.body);
    const user = await saveUserInterests(parsed);
    res.status(200).json({
      success: true,
      message: 'Interests saved successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function suggestedCreatorsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = req.query.email ? String(req.query.email) : undefined;
    const creators = await getSuggestedCreators(email);
    res.status(200).json({
      success: true,
      data: { creators },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function toggleFollowController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = toggleFollowSchema.parse(req.body);
    const result = await toggleFollow(parsed);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}


export async function savePermissionsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = savePermissionsSchema.parse(req.body);
    const user = await saveUserPermissions(parsed);
    res.status(200).json({
      success: true,
      message: 'Permissions saved successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function setup2faController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = setup2faSchema.parse(req.body);
    const result = await setup2fa(parsed);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}


export async function verify2faController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = verify2faSchema.parse(req.body);
    const user = await verify2fa(parsed);
    res.status(200).json({
      success: true,
      message: 'Two-factor security enabled successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await loginUser(parsed);
    res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function forgotPasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = forgotPasswordSchema.parse(req.body);
    const result = await forgotPassword(parsed);
    res.status(200).json({
      success: true,
      message: 'Verification code sent to your email.',
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function resetPasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = resetPasswordSchema.parse(req.body);
    await resetPassword(parsed);
    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function getMeController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const accessSecret = process.env.JWT_ACCESS_SECRET || 'kanso-dev-access-secret';
      let payload: { sub?: string } | null = null;
      try {
        payload = jwt.verify(token, accessSecret) as { sub?: string };
      } catch {
        res.status(401).json({
          success: false,
          message: 'Session expired. Please sign in again.',
        });
        return;
      }
      if (payload?.sub) {
        const user = await getUserProfile({ userId: payload.sub });
        res.status(200).json({ success: true, data: { user } });
        return;
      }
    }

    const email = req.query.email ? String(req.query.email).trim().toLowerCase() : '';
    if (!email) {
      res.status(401).json({
        success: false,
        message: 'Authentication required.',
      });
      return;
    }

    const user = await getUserProfile({ email });
    res.status(200).json({ success: true, data: { user } });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function googleAuthController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = googleAuthSchema.parse(req.body);
    const result = await googleSignIn(parsed);
    res.status(200).json({
      success: true,
      message: 'Signed in with Google successfully.',
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function changeEmailController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const currentEmail = String(req.body?.currentEmail || '').trim().toLowerCase();
    const newEmail = String(req.body?.newEmail || '').trim().toLowerCase();
    const currentPassword = String(req.body?.currentPassword || '');

    if (!currentEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      res.status(400).json({
        success: false,
        message: 'Please enter a valid new email address.',
      });
      return;
    }
    if (!currentPassword) {
      res.status(400).json({
        success: false,
        message: 'Please enter your current password.',
      });
      return;
    }

    const user = await changeUserEmail(currentEmail, newEmail, currentPassword);
    res.status(200).json({
      success: true,
      message: 'Verification code sent to your new email.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function updatePhoneController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const phone = String(req.body?.phone || '').trim();
    if (!email || phone.length < 7) {
      res.status(400).json({
        success: false,
        message: 'Please enter a valid mobile number.',
      });
      return;
    }

    const user = await updatePhoneNumber(email, phone);
    res.status(200).json({
      success: true,
      message: 'Mobile number updated successfully.',
      data: { user },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function appConfigController(_req: Request, res: Response) {
  res.status(200).json({
    success: true,
    data: {
      brandName: 'Kanso',
      headline: 'Share moments that\nstay with people.',
      subtitle:
        'A quieter social space for photography, short reels, real-time stories, and thoughtful communities.',
      primaryCta: 'Create an account',
      secondaryCta: 'Sign in',
    },
  });
}

export async function profileQrController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    const color = req.query.color ? String(req.query.color) : '#A6331B';
    if (!email) {
      res.status(400).json({
        success: false,
        message: 'Email query parameter is required.',
      });
      return;
    }

    const result = await generateProfileQr(email, color);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function changePasswordController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');

    if (!email || !currentPassword || !newPassword) {
      res.status(400).json({
        success: false,
        message: 'Email, current password, and new password are required.',
      });
      return;
    }

    if (newPassword.length < 8) {
      res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters.',
      });
      return;
    }

    await changePassword({ email, currentPassword, newPassword });
    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function getConnectionsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.query.email || '').trim().toLowerCase();
    if (!email) {
      res.status(400).json({
        success: false,
        message: 'Email query parameter is required.',
      });
      return;
    }

    const data = await getUserConnections(email);
    res.status(200).json({ success: true, data });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function removeFollowerController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const targetUserId = String(req.body?.targetUserId || '').trim();
    if (!email || !targetUserId) {
      res.status(400).json({
        success: false,
        message: 'Email and targetUserId are required.',
      });
      return;
    }

    await removeFollower(email, targetUserId);
    res.status(200).json({
      success: true,
      message: 'Follower removed.',
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function rateAppController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const stars = Number(req.body?.stars || 0);
    const review = String(req.body?.review || '').trim();

    if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
      res.status(400).json({
        success: false,
        message: 'Please select a star rating between 1 and 5.',
      });
      return;
    }

    const saved = await prisma.appRating.create({
      data: {
        email: email || null,
        stars,
        review: review || null,
      },
    });

    res.status(200).json({
      success: true,
      message: 'Thank you for rating Kanso!',
      data: saved,
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}

export async function publicProfileController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = String(req.query.userId || '').trim();
    const username = String(req.query.username || '').trim().toLowerCase();
    const viewerEmail = String(req.query.viewerEmail || '').trim().toLowerCase();

    const user = userId
      ? await prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            fullName: true,
            username: true,
            email: true,
            phone: true,
            bio: true,
            website: true,
            avatarUrl: true,
            isVerified: true,
          },
        })
      : username
      ? await prisma.user.findUnique({
          where: { username },
          select: {
            id: true,
            fullName: true,
            username: true,
            email: true,
            phone: true,
            bio: true,
            website: true,
            avatarUrl: true,
            isVerified: true,
          },
        })
      : await prisma.user.findFirst({
          where: viewerEmail ? { email: { not: viewerEmail } } : undefined,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            fullName: true,
            username: true,
            email: true,
            phone: true,
            bio: true,
            website: true,
            avatarUrl: true,
            isVerified: true,
          },
        });

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User profile not found.',
      });
      return;
    }

    const viewer = viewerEmail
      ? await prisma.user.findUnique({
          where: { email: viewerEmail },
          select: { id: true },
        })
      : null;

    const [followersCount, followingCount, posts, followRow] = await Promise.all([
      prisma.follow.count({ where: { followingId: user.id } }),
      prisma.follow.count({ where: { followerId: user.id } }),
      prisma.post.findMany({
        where: { authorId: user.id, type: { not: 'draft' } },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          imageUrl: true,
          caption: true,
          location: true,
          type: true,
          createdAt: true,
        },
      }),
      viewer
        ? prisma.follow.findUnique({
            where: {
              followerId_followingId: {
                followerId: viewer.id,
                followingId: user.id,
              },
            },
          })
        : Promise.resolve(null),
    ]);

    res.status(200).json({
      success: true,
      data: {
        user,
        followersCount,
        followingCount,
        postsCount: posts.length,
        isFollowing: Boolean(followRow),
        posts,
      },
    });
  } catch (err) {
    handleAuthError(err, res, next);
  }
}
