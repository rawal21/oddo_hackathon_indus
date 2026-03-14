export type Role = "MANAGER" | "STAFF";

export interface IUser {
  id?: string;
  name: string;
  email: string;
  password?: string;
  role?: Role;
  refreshToken?: string;
  otp?: string;
  otpExpires?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
