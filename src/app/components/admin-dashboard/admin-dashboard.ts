import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { FeedbackResponse } from '../../models/feedback';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboardComponent implements OnInit {
  feedbacks: FeedbackResponse[] = [];
  adminResponseText: { [key: string]: string } = {};
  editingId: string | null = null;
  editText = '';

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.feedbackService.getAllFeedback().subscribe({
      next: (data) => this.feedbacks = data,
      error: () => console.error('Failed to load feedback')
    });
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  sendResponse(id: string): void {
    const response = this.adminResponseText[id];
    if (!response) return;
    this.feedbackService.updateAdminResponse(id, response).subscribe({
      next: (updated) => {
        const index = this.feedbacks.findIndex(f => f.id === id);
        if (index !== -1) this.feedbacks[index] = updated;
        this.adminResponseText[id] = '';
      }
    });
  }

  markAsResolved(id: string): void {
    this.feedbackService.updateStatus(id, 'RESOLVED').subscribe({
      next: (updated) => {
        const index = this.feedbacks.findIndex(f => f.id === id);
        if (index !== -1) this.feedbacks[index] = updated;
      }
    });
  }

  startEdit(id: string, currentResponse: string): void {
    this.editingId = id;
    this.editText = currentResponse;
  }

  saveEdit(id: string): void {
    if (!this.editText) return;
    this.feedbackService.updateAdminResponse(id, this.editText).subscribe({
      next: (updated) => {
        const index = this.feedbacks.findIndex(f => f.id === id);
        if (index !== -1) this.feedbacks[index] = updated;
        this.editingId = null;
        this.editText = '';
      }
    });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editText = '';
  }

  deleteResponse(id: string): void {
    this.feedbackService.deleteAdminResponse(id).subscribe({
      next: (updated) => {
        const index = this.feedbacks.findIndex(f => f.id === id);
        if (index !== -1) this.feedbacks[index] = updated;
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}