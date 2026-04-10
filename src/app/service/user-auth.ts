import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_URLS } from '../constants/API_URLS';
import { BehaviorSubject } from 'rxjs';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly TOKEN_KEY = 'access_token';
  private authStatus = new BehaviorSubject<boolean>(this.isLoggedIn());

  constructor(private http: HttpClient) {}

  getAuthStatus(): Observable<boolean> {
    return this.authStatus.asObservable();
  }

  register(userData: any): Observable<any> {
 return this.http.post('https://api.escuelajs.co/api/v1/users/', userData);
}

  login(payload: LoginPayload): Observable<AuthResponse> {
  const loginUrl = 'https://api.escuelajs.co/api/v1/auth/login';

  return this.http.post<AuthResponse>(loginUrl, payload).pipe(
    tap((res) => {
      localStorage.setItem(this.TOKEN_KEY, res.access_token);
    })
  );
}

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.authStatus.next(false);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }
}
