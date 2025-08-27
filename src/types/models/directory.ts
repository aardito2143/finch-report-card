export interface FinchIndividual {
  id: string;
  first_name: string;
  middle_name?: string;
  last_name: string;
  manager?: {
    id: string;
  };
  department?: {
    name: string;
    id?: string;
  };
  is_active: boolean;
  emails?: {
    type: string;
    data: string;
  }[];
  phone_numbers?: {
    type: string;
    data: string;
  }[];
}