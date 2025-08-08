import { environment } from 'src/app/config';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  constructor(private http: HttpClient) {}

checkBlacklist(idNumber: string): Observable<{ isBlacklisted: boolean, message?: string }> {
  return this.http.post<{ isBlacklisted: boolean, message?: string }>(
    `${environment.apiUrl}/api/admins/check-blacklist`, // Updated endpoint
    { idNumber }
  );
}

}