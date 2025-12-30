
import React from 'react';
import { DogProfile, Gender } from './types';

export const TIN_DOG_BRAND_COLOR = '#FF4100';
export const TIN_DOG_SECONDARY_COLOR = '#FFB300';

export const MOCK_DOGS: DogProfile[] = [
  {
    id: '1',
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: 3,
    gender: Gender.MALE,
    description: 'Energetic, friendly, and looking for a healthy Golden girl. Loves long walks and fetch.',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
    location: 'New York, NY',
    ownerName: 'Sarah J.'
  },
  {
    id: '2',
    name: 'Luna',
    breed: 'Siberian Husky',
    age: 2,
    gender: Gender.FEMALE,
    description: 'Striking blue eyes and a playful personality. Looking for a strong Husky partner.',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800',
    location: 'Denver, CO',
    ownerName: 'Mike R.'
  },
  {
    id: '3',
    name: 'Max',
    breed: 'French Bulldog',
    age: 4,
    gender: Gender.MALE,
    description: 'A true gentleman with a chill vibe. Champion pedigree and very affectionate.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
    location: 'Los Angeles, CA',
    ownerName: 'David L.'
  },
  {
    id: '4',
    name: 'Bella',
    breed: 'Border Collie',
    age: 2,
    gender: Gender.FEMALE,
    description: 'Smart as a whip and extremely athletic. Searching for a high-energy breeding partner.',
    image: 'https://images.unsplash.com/photo-1559190394-df5a28aab5c5?auto=format&fit=crop&q=80&w=800',
    location: 'Austin, TX',
    ownerName: 'Emma W.'
  },
  {
    id: '5',
    name: 'Rocky',
    breed: 'German Shepherd',
    age: 5,
    gender: Gender.MALE,
    description: 'Protective, loyal, and disciplined. Looking for a pedigree female.',
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=800',
    location: 'Chicago, IL',
    ownerName: 'John D.'
  },
  {
    id: '6',
    name: 'Daisy',
    breed: 'Samoyed',
    age: 3,
    gender: Gender.FEMALE,
    description: 'The fluffiest cloud you\'ll ever meet. Looking for a handsome Samoyed boy.',
    image: 'https://images.unsplash.com/photo-1529429617329-8a7370d33b22?auto=format&fit=crop&q=80&w=800',
    location: 'Seattle, WA',
    ownerName: 'Lisa M.'
  }
];

export const LogoIcon = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logo_grad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FF4100" />
        <stop offset="100%" stopColor="#FFB300" />
      </linearGradient>
    </defs>
    {/* Flame Body */}
    <path 
      d="M50 5C50 5 85 35 85 65C85 84.33 69.33 100 50 100C30.67 100 15 84.33 15 65C15 35 50 5 50 5Z" 
      fill="url(#logo_grad)" 
    />
    {/* White Dog Head Cutout */}
    <path 
      d="M50 35C44 35 40 40 38 45C38 45 35 48 35 52C35 52 35 75 50 75C65 75 65 52 65 52C65 48 62 45 62 45C60 40 56 35 50 35Z" 
      fill="white" 
    />
    {/* Ears */}
    <path 
      d="M38 45L34 33C33 30 35 28 38 29L43 35.5M62 45L66 33C67 30 65 28 62 29L57 35.5" 
      fill="white" 
    />
    {/* Eyes */}
    <circle cx="44" cy="54" r="2.5" fill="#FF4100" />
    <circle cx="56" cy="54" r="2.5" fill="#FF4100" />
    {/* Nose/Mouth */}
    <circle cx="50" cy="62" r="3.5" fill="#FF4100" />
    <path d="M44 65C44 65 47 69 50 69C53 69 56 65 56 65" stroke="#FF4100" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
