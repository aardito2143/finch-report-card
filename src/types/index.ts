import { FinchCompany, FinchDepartment, FinchLocation } from './models/company';
import { FinchIndividual } from './models/directory';
import { FinchIndividualDetail, BatchIndividualResponse } from './models/individual';
import { FinchEmployment, BatchEmploymentResponse } from './models/employment';
import { FinchIntrospectResponse } from './models/introspect';

export type { 
  FinchCompany, 
  FinchDepartment, 
  FinchLocation 
} from './models/company';
export type { FinchIndividual } from './models/directory';
export type { FinchIndividualDetail, BatchIndividualResponse } from './models/individual';
export type { FinchEmployment, BatchEmploymentResponse } from './models/employment';
export type { FinchIntrospectResponse } from './models/introspect';

export interface FinchData {
  company: FinchCompany;
  employees: FinchIndividual[];
  introspect?: FinchIntrospectResponse;
}