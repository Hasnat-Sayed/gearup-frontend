export type Role = "CUSTOMER" | "PROVIDER" | "ADMIN";

export type ActiveStatus = "ACTIVE" | "SUSPENDED";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  activeStatus: ActiveStatus;
  createdAt: string;
  updatedAt: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type LoginResult = {
  accessToken: string;
  refreshToken: string;
  role: Role;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role: Exclude<Role, "ADMIN">;
};

export type UpdateProfileInput = {
  name?: string;
  phone?: string;
};
