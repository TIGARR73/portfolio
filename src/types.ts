export type Language = 'en' | 'ar';

export interface Project {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  image: string;
  tags: string[];
  featuresEn: string[];
  featuresAr: string[];
  statsEn: { label: string; value: string }[];
  statsAr: { label: string; value: string }[];
  codeSample?: string;
}

export interface Testimonial {
  id: string;
  textEn: string;
  textAr: string;
  authorEn: string;
  authorAr: string;
  roleEn: string;
  roleAr: string;
  stars: number;
}

export interface Service {
  id: string;
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  itemsEn: string[];
  itemsAr: string[];
  ctaEn: string;
  ctaAr: string;
  theme: 'primary' | 'secondary';
  icon: string;
}

export interface ConsultationBooking {
  name: string;
  email: string;
  serviceType: string;
  date: string;
  timeSlot: string;
  objectiveEn: string;
  notes: string;
}
