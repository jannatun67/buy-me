export interface AlertPreferences {
  pushAlerts: boolean;
  emailAlerts: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  alertPreferences: AlertPreferences;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  name?: string;
  email?: string;
}
