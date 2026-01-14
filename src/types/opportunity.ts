export type Opportunities = {
  id: string;
  name: string;
  objective: string;
  opportunity: string;
  location: string[];
  status: string;
  skills: {
    name: string;
    experience: string;
    proficiency: string;
  }[];
}