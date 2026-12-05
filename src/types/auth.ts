export type LoginResponse = {
  refresh: string;
  access: string;
  expires_at: string;
  id: number;
  is_staff: boolean;
  is_checker_admin: boolean;
  is_super_admin: boolean;
  is_tagger_admin: boolean;
};

export type AuthState = { error?: string } | null;
