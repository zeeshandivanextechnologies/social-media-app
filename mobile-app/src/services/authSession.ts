export interface SessionUser {
  id: string;
  fullName: string;
  username: string | null;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  bio?: string | null;
  website?: string | null;
  role?: string;
  isVerified?: boolean;
  followersCount?: number;
  followingCount?: number;
  postsCount?: number;
  posts?: Array<{
    id: string;
    imageUrl: string;
    caption?: string | null;
    type?: string;
    createdAt?: string;
  }>;
}

interface AuthSessionState {
  accessToken: string | null;
  refreshToken: string | null;
  email: string | null;
  user: SessionUser | null;
}

const session: AuthSessionState = {
  accessToken: null,
  refreshToken: null,
  email: null,
  user: null,
};

export function setAuthSession(partial: Partial<AuthSessionState>) {
  Object.assign(session, partial);
}

export function getAuthSession(): AuthSessionState {
  return session;
}

export function clearAuthSession() {
  session.accessToken = null;
  session.refreshToken = null;
  session.email = null;
  session.user = null;
}
