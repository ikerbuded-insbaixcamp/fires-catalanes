export interface Fair {
  activityId: string;
  activityName: string;
  regionName: string;
  regionId: string;
  municipalityName: string;
  location: string;
  date: string;
  sectorName: string;
  fieldName: string;
  periodicityName: string;
  products: string;
  description: any[];
  web?: string | null;
  email?: string | null;
  organizerName: string;
  organizerAddress: string;
  organizerPhone?: string | null;
}

import fairsData from '../../assets/fairs.json';
export const FAIRS: Fair[] = fairsData as Fair[];