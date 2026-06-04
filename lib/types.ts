export interface Student {
  id: string;
  matric_number: string;
  full_name: string;
  email?: string;
  department: string;
  faculty: string;
  level: number;
  entry_year: number;
  profile_photo_url?: string;
}