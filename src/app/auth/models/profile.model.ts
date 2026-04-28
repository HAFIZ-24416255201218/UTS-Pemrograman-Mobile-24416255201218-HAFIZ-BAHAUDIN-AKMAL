/**
 * Profile Model
 * Interface untuk struktur data profil pengguna
 */
export interface Profile {
  id?: string;
  userId?: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  photoUrl?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  occupation?: string;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  bio?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Input untuk membuat profil baru (saat register)
 */
export interface RegisterProfileInput {
  fullName: string;
  email: string;
  password?: string;
  phone?: string;
}

/**
 * Input untuk mengupdate profil
 */
export interface UpdateProfileInput {
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  photoUrl?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  occupation?: string;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  bio?: string;
}

/**
 * Response dari API profile
 */
export interface ProfileResponse {
  success: boolean;
  data?: Profile;
  message?: string;
  error?: string;
}
