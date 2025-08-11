import { environment } from 'src/app/config';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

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

  // Modify getAllClients to normalize the isBanned field
  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${environment.apiUrl}/api/clients`).pipe(
      map(clients => clients.map(client => ({
        ...client,
        // Convert numeric isBanned to boolean if needed
        isBanned: this.normalizeBanStatus(client.isBanned)
      })))
    );
  }

    private normalizeBanStatus(status: boolean | number): boolean {
    return status === true || status === 1;
  }

  /* Here Is The Part For Ban Unban the Client  */
  // Ban a client
banClient(clientId: number, reason: string): Observable<any> {
  return this.http.post(
    `${environment.apiUrl}/api/clients/${clientId}/ban`,
    { reason }
  );
}

  // Unban a client
unbanClient(clientId: number): Observable<any> {
  return this.http.post(
    `${environment.apiUrl}/api/clients/${clientId}/unban`,
    {}
  );
}

}

// Client interface to match your Spring Boot entity
export interface Client {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  isBanned: boolean | number;  // Changed to accept both types
  banReason?: string;
  banDate?: string;
  // Add other properties as needed from your Client entity

}