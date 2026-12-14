export type InquiryType = 'Corporate' | 'Custom';
export type InquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Closed';

export interface Inquiry {
  id: number;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  companyName?: string;        // for corporate inquiries
  teamSize: number;
  preferredDates: string;
  destinationInterest?: string;
  budgetPerPerson?: number;
  requirements: string;
  status: InquiryStatus;
  createdAt: string;
}

export type NewInquiry = Omit<Inquiry, 'id' | 'status' | 'createdAt'>;