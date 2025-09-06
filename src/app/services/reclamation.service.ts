import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ReclamationService {
  private baseUrl = 'http://localhost/backend';

  constructor(private http: HttpClient, private authService: AuthService) {}

 getClientReclamations(): Observable<any[]> {
  const client = this.authService.getClient();
  return this.http.get<any[]>(`${this.baseUrl}/get_reclamations.php`, {
    params: { idc: client.idc }
  });
}

addReclamation(data: any): Observable<any> {
  const client = this.authService.getClient();
  const body = new HttpParams()
    .set('objet', data.objet)
    .set('service', data.service)
    .set('idc', client.idc);
  return this.http.post(`${this.baseUrl}/add_reclamation.php`, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
}


  updateReclamation(id: number, data: any): Observable<any> {
    const body = new HttpParams()
      .set('idR', id.toString())
      .set('objet', data.objet)
      .set('service', data.service);
    return this.http.post(`${this.baseUrl}/update_reclamation.php`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  deleteReclamation(id: number): Observable<any> {
    const body = new HttpParams().set('idR', id.toString());
    return this.http.post(`${this.baseUrl}/delete_reclamation.php`, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }
}
