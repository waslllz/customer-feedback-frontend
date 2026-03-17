import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FeedbackService } from '../../services/feedback';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css'
})
export class FeedbackFormComponent {
  rating = 0;
  hoverRating = 0;
  comment = '';
  success = '';
  error = '';
  userName = '';
  submitted = false;
  ratings = [1, 2, 3, 4, 5];

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private router: Router
  ) {
    this.userName = this.authService.getName() || '';
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.rating === 0 || !this.comment) {
      return;
    }
    this.feedbackService.submitFeedback({ rating: this.rating, comment: this.comment }).subscribe({
      next: () => {
        this.success = 'Feedback submitted successfully!';
        this.comment = '';
        this.rating = 0;
        this.error = '';
        this.submitted = false;
      },
      error: () => {
        this.error = 'Failed to submit feedback.';
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}