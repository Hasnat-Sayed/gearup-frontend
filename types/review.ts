export type Review = {
  id: string;
  rating: number;
  comment: string | null;
  customerId: string;
  gearItemId: string;
  createdAt: string;
  customer: { id?: string; name: string };
};

export type ReviewInput = {
  gearItemId: string;
  rating: number;
  comment?: string;
};
