import { apiClient } from "./api-client";
import type {
  AlertPreferences,
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
} from "@/types/auth.types";

interface BackendUserDocument {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  initials: string;
  alertPreferences?: AlertPreferences;
}

function mapUser(raw: BackendUserDocument): AuthUser {
  return {
    id: raw.id ?? raw._id ?? "",
    name: raw.name,
    email: raw.email,
    initials: raw.initials,
    alertPreferences: raw.alertPreferences ?? {
      pushAlerts: true,
      emailAlerts: true,
    },
  };
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/auth/login", payload);
  return data;
}

export async function registerUser(
  payload: RegisterPayload
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>(
    "/auth/register",
    payload
  );
  return data;
}

export async function logoutUser(): Promise<void> {
  await apiClient.post("/auth/logout");
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const { data } = await apiClient.get<BackendUserDocument>("/users/me");
  return mapUser(data);
}

export async function updateUserProfile(
  payload: UpdateProfilePayload
): Promise<AuthUser> {
  const { data } = await apiClient.patch<BackendUserDocument>(
    "/users/me",
    payload
  );
  return mapUser(data);
}

export async function updateUserAlertPreferences(
  prefs: Partial<AlertPreferences>
): Promise<AuthUser> {
  const { data } = await apiClient.patch<BackendUserDocument>(
    "/users/me/alert-preferences",
    prefs
  );
  return mapUser(data);
}
