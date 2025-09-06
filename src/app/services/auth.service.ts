// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Only the folder path here, not the file
  private baseUrl = 'http://localhost/backend';
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private http: HttpClient) { }

  private hasToken(): boolean {
    return !!localStorage.getItem('client');
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  login(mail: string, pw: string): Observable<any> {
    const body = new HttpParams()
      .set('mail', mail)
      .set('pw', pw);

    return this.http.post(`${this.baseUrl}/login.php`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }).pipe(
      tap((res: any) => {
        if (res.success && res.client) {
          localStorage.setItem('client', JSON.stringify(res.client));
          this.loggedIn.next(true);
        }
      })
    );
  }

  signup(userData: any): Observable<any> {
    const body = new HttpParams()
      .set('nom', userData.nom)
      .set('prenom', userData.prenom)
      .set('mail', userData.mail)
      .set('tel', userData.tel || '')
      .set('numcomp', userData.numcomp || '')
      .set('pw', userData.pw);

    // Append signup.php here, not in baseUrl
    return this.http.post(`${this.baseUrl}/signup.php`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  logout(): void {
    localStorage.removeItem('client');
    this.loggedIn.next(false);
  }

  getClient(): any {
    const client = localStorage.getItem('client');
    return client ? JSON.parse(client) : null;
  }
}
