import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FeedbackRequest, FeedbackResponse } from '../models/feedback';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  submitFeedback(request: FeedbackRequest): Observable<FeedbackResponse> {
    return this.http.post<FeedbackResponse>(
      `${this.apiUrl}/feedback`,
      request,
      { headers: this.getHeaders() }
    );
  }

  getMyFeedback(): Observable<FeedbackResponse[]> {
    return this.http.get<FeedbackResponse[]>(
      `${this.apiUrl}/feedback/my`,
      { headers: this.getHeaders() }
    );
  }

  getAllFeedback(): Observable<FeedbackResponse[]> {
    return this.http.get<FeedbackResponse[]>(
      `${this.apiUrl}/admin/feedback`,
      { headers: this.getHeaders() }
    );
  }

  updateStatus(id: string, status: string): Observable<FeedbackResponse> {
    return this.http.put<FeedbackResponse>(
      `${this.apiUrl}/admin/feedback/${id}/status`,
      { status },
      { headers: this.getHeaders() }
    );
  }

  deleteAdminResponse(id: string): Observable<FeedbackResponse> {
  return this.http.delete<FeedbackResponse>(
    `${this.apiUrl}/admin/feedback/${id}/response`,
    { headers: this.getHeaders() }
  );
}

  updateAdminResponse(id: string, adminResponse: string): Observable<FeedbackResponse> {
    return this.http.put<FeedbackResponse>(
      `${this.apiUrl}/admin/feedback/${id}/response`,
      { adminResponse },
      { headers: this.getHeaders() }
    );
  }
}

