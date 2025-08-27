import { FinchCompany, FinchDepartment, FinchLocation } from './models/company';
import { FinchIndividual } from './models/directory';
import { FinchIndividualDetail, BatchIndividualResponse } from './models/individual';
import { FinchEmployment, BatchEmploymentResponse } from './models/employment';

export type { 
  FinchCompany, 
  FinchDepartment, 
  FinchLocation 
} from './models/company';
export type { FinchIndividual } from './models/directory';
export type { FinchIndividualDetail, BatchIndividualResponse } from './models/individual';
export type { FinchEmployment, BatchEmploymentResponse } from './models/employment';

export interface FinchData {
  company: FinchCompany;
  employees: FinchIndividual[];
}