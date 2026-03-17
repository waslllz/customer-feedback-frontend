export interface FeedbackRequest {
    rating: number;
    comment: string;
}

export interface FeedbackResponse {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    status: string;
    adminResponse: string;
    createdAt: string;
}