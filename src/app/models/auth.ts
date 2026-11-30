// შეესაბამება Swagger-ის RegisterUserDto და VerificationCodeDto სქემებს
export interface RegisterUserDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface VerificationCodeDto {
  email: string;
  code: string;
}

export interface ResendVerificationDto {
  email: string;
}

export interface CheckIdentifierDto {
  identifier: string;
}

export interface CheckIdentifierResponse {
  exists: boolean;
  type: 'email' | 'phone';
}

export interface LoginDto {
  identifier: string;
  password: string;
}

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  userIMG: string | null;
  role: string;
}

export interface AuthTokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
}

export interface AuthSession extends AuthTokens {
  user: AuthUser;
}

export interface LoginResponse {
  message: string;
  data: AuthSession;
}

export interface GoogleLoginDto {
  idToken: string;
}

export interface FacebookLoginDto {
  accessToken: string;
}

export interface CurrentUser {
  id: string;
  email: string | null;
  name: string | null;
  role: string | null;
}