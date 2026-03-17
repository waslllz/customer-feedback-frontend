import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { FeedbackResponse } from '../../models/feedback';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './feedback-list.html',
  styleUrl: './feedback-list.css'
})
export class FeedbackListComponent implements OnInit {
  feedbacks: FeedbackResponse[] = [];
  userName = '';

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private router: Router
  ) {
    this.userName = this.authService.getName() || '';
  }

  ngOnInit(): void {
    this.feedbackService.getMyFeedback().subscribe({
      next: (data) => this.feedbacks = data,
      error: () => console.error('Failed to load feedback')
    });
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}