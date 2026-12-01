import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { randomBytes } from 'crypto';

// Secrets must come from the environment. No real secret is hardcoded.
// Outside production we use an obvious dev-only default; in production a missing
// value falls back to a random per-process secret (sessions reset on restart and
// admin-key login is effectively disabled) and a warning is logged.
const IS_PROD = process.env.NODE_ENV === 'production';

function envSecret(name: string, devDefault: string): string {
  const value = process.env[name]?.trim();
  if (value) return value;
  if (!IS_PROD) return devDefault;
  console.warn(`[security] ${name} is not set in production; using a random per-process value.`);
  return randomBytes(32).toString('hex');
}

const JWT_SECRET = envSecret('JWT_SECRET', 'dev_only_jwt_secret_change_me_0123456789');

export const ADMIN_SECRET_KEY = envSecret('ADMIN_KEY', 'dev-only-admin-key');

export interface AuthTokenPayload {
  userId: string;
  email: string;
  name: string;
  role?: 'user' | 'admin';
  isDemo?: boolean;
}

export function isDemoUser(user: AuthTokenPayload | { email?: string; isDemo?: boolean } | null | undefined): boolean {
  if (!user) return false;
  if ('isDemo' in user && user.isDemo === true) return true;
  if ('email' in user && user.email?.toLowerCase().trim() === 'demo@jobmatch.ai') return true;
  return false;
}

// Hash password securely with bcrypt
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// Compare plain password with stored hash
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Generate JWT token (expires in 7 days)
export function signToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d',
  });
}

const revokedUserIds = new Set<string>();

export function revokeUserSessions(userId: string): void {
  if (userId) {
    revokedUserIds.add(userId);
  }
}

export function isUserSessionRevoked(userId: string): boolean {
  return Boolean(userId && revokedUserIds.has(userId));
}

// Verify JWT token
export function verifyToken(token: string): AuthTokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthTokenPayload;
    if (decoded?.userId && revokedUserIds.has(decoded.userId)) {
      return null;
    }
    return decoded;
  } catch (err) {
    return null;
  }
}

// Extract authenticated user payload from NextRequest (Cookie or Header)
export function getAuthenticatedUser(req: NextRequest): AuthTokenPayload | null {
  // 1. Try from cookies
  const cookieToken = req.cookies.get('jobmatch_token')?.value;
  if (cookieToken) {
    const verified = verifyToken(cookieToken);
    if (verified) return verified;
  }

  // 2. Try from Authorization header
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const headerToken = authHeader.split(' ')[1];
    const verified = verifyToken(headerToken);
    if (verified) return verified;
  }

  return null;
}

export interface AuthenticatedUser extends AuthTokenPayload {
  id: string;
}

export interface RequireAuthResult {
  user: AuthenticatedUser | null;
  errorResponse?: NextResponse;
}

/**
 * Enforces JWT authentication on an API route.
 * Returns { user } with `user.id` and `user.userId` if authenticated,
 * or { user: null, errorResponse } with HTTP 401 UNAUTHORIZED if not.
 */
export function requireAuth(req: NextRequest): RequireAuthResult {
  const authUser = getAuthenticatedUser(req);
  if (!authUser || !authUser.userId) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        {
          error: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
        { status: 401 }
      ),
    };
  }

  return {
    user: {
      ...authUser,
      id: authUser.userId,
    },
  };
}

// Verify if the incoming request has Admin privileges
// Validates:
// 1. x-admin-key header or jobmatch_admin_key cookie matching ADMIN_SECRET_KEY
// 2. OR Authenticated user with role === 'admin' or matching ADMIN_EMAILS
export function verifyAdmin(req: NextRequest): { isAdmin: boolean; user?: AuthTokenPayload | null; reason?: string } {
  // Check admin key header or cookie
  const adminKeyHeader = req.headers.get('x-admin-key');
  const adminKeyCookie = req.cookies.get('jobmatch_admin_key')?.value;
  if (adminKeyHeader === ADMIN_SECRET_KEY || adminKeyCookie === ADMIN_SECRET_KEY) {
    return { isAdmin: true, user: getAuthenticatedUser(req) };
  }

  // Check authenticated user
  const user = getAuthenticatedUser(req);
  if (!user) {
    return { isAdmin: false, reason: 'Not authenticated' };
  }

  if (user.role === 'admin') {
    return { isAdmin: true, user };
  }

  const adminEmails = (process.env.ADMIN_EMAILS || 'admin@jobmatch.ai').split(',').map((e) => e.trim().toLowerCase());
  if (adminEmails.includes(user.email.toLowerCase())) {
    return { isAdmin: true, user };
  }

  return { isAdmin: false, user, reason: 'Insufficient privileges' };
}

// Validate that mutating requests originate from the same host (CSRF protection)
export function validateCsrfOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // Non-browser clients or requests without Origin header (e.g. server-to-server or tests)

  const host = req.headers.get('host');
  if (!host) return true;

  try {
    const originUrl = new URL(origin);
    const originHost = originUrl.host; // includes port
    if (originHost.toLowerCase() === host.toLowerCase()) return true;

    // Check against configured APP URL if present
    if (process.env.NEXT_PUBLIC_APP_URL) {
      try {
        const appUrl = new URL(process.env.NEXT_PUBLIC_APP_URL);
        if (originUrl.host.toLowerCase() === appUrl.host.toLowerCase()) return true;
      } catch {
        // Intentionally ignored: malformed NEXT_PUBLIC_APP_URL should not crash CSRF validation
      }
    }

    return false;
  } catch {
    return false;
  }
}

