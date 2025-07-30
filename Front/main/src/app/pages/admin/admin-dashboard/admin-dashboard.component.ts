import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../config';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  pendingRequests: any[] = [];
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPendingRequests();
  }

  loadPendingRequests() {
    this.loading = true;
    this.http.get<any[]>(`${environment.apiUrl}/api/admins/dashboard/pending-requests`)
      .subscribe({
        next: (data) => {
          this.pendingRequests = data;
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Erreur lors du chargement des demandes';
          this.loading = false;
          console.error('Error loading pending requests:', error);
        }
      });
  }

  approveRequest(requestId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/approve-request/${requestId}`, {})
      .subscribe({
        next: () => {
          this.loadPendingRequests(); // Reload the list
        },
        error: (error) => {
          console.error('Error approving request:', error);
          alert('Erreur lors de l\'approbation de la demande');
        }
      });
  }

  rejectRequest(requestId: number) {
    this.http.post(`${environment.apiUrl}/api/admins/dashboard/reject-request/${requestId}`, {})
      .subscribe({
        next: () => {
          this.loadPendingRequests(); // Reload the list
        },
        error: (error) => {
          console.error('Error rejecting request:', error);
          alert('Erreur lors du rejet de la demande');
        }
      });
  }
} 