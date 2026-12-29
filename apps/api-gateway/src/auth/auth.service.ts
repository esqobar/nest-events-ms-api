import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import {
  AuthResponse,
  LoginDto,
  RegisterDto,
  SERVICES_PORTS,
  UserProfileResponse,
} from '@app/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  private readonly authServiceUrl = `http://localhost:${SERVICES_PORTS.AUTH_SERVICE}`;

  constructor(private readonly httpService: HttpService) {}

  async register(data: RegisterDto): Promise<UserProfileResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<UserProfileResponse>(
          `${this.authServiceUrl}/register`,
          data,
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async login(data: LoginDto): Promise<AuthResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<AuthResponse>(
          `${this.authServiceUrl}/login`,
          data,
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getProfile(token: string): Promise<UserProfileResponse> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<UserProfileResponse>(
          `${this.authServiceUrl}/getProfile`,
          {
            headers: { Authorization: token },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): never {
    const err = error as {
      response?: { data: string | object; status: number };
    };

    if (err.response) {
      throw new HttpException(err.response.data, err.response.status);
    }
    throw new HttpException('Something went wrong', 503);
  }
}
