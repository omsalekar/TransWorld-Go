export interface Review {
  id: number;
  packageId: number;
  userId: number;
  userName: string;
  rating: number;        // 1 to 5
  comment: string;
  createdAt: string;
}

export type NewReview = Omit<Review, 'id'>;