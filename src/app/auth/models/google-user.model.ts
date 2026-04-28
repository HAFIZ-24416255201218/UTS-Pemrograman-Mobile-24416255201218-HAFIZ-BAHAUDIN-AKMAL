/**
 * Model untuk Google User
 * Struktur data yang disimpan ketika user register dengan Google
 */
export interface GoogleUser {
  id?: string;
  googleId: string; // ID unik dari Google
  email: string;
  fullName: string;
  photoUrl?: string;
  gender?: string; // 'male' | 'female' | 'other'
  accessToken: string;
  refreshToken?: string;
  tokenExpiry?: Date;
  loginMethod: 'google'; // Flag untuk identifikasi method login
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export interface GoogleUserResponse {
  success: boolean;
  data?: GoogleUser;
  message?: string;
  error?: string;
}

export interface GoogleSignInResult {
  id: string;
  email: string;
  name: string;
  givenName?: string;
  familyName?: string;
  photoUrl?: string;
  idToken?: string;
  accessToken?: string;
  refreshToken?: string;
  serverAuthCode?: string;
}
