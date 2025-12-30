
export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female'
}

export interface DogProfile {
  id: string;
  name: string;
  breed: string;
  age: number;
  gender: Gender;
  description: string;
  image: string;
  location: string;
  ownerName: string;
}

export interface Match {
  id: string;
  dog: DogProfile;
  timestamp: number;
}
