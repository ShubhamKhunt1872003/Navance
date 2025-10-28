export interface Founder {
  name: string;
  photo: string;
  role: string;
  skills: string[];
  linkedin?: string;
  email?: string;
  github?: string;
}

export interface Language {
  code: 'en' | 'de';
  name: string;
  flag: string;
}
