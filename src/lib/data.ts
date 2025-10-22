import placeholderData from './placeholder-images.json';

const userImages = placeholderData.placeholderImages;

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Product Owner' | 'Scrum Master' | 'Developer' | 'Team Member';
};

export type Project = {
  id: string;
  name: string;
  description: string;
  methodology: 'Scrum' | 'Kanban' | 'Hybrid';
  team: User[];
  progress: number;
};

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', avatar: userImages.find(img => img.id === 'user-1')?.imageUrl || '', role: 'Product Owner' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob@example.com', avatar: userImages.find(img => img.id === 'user-2')?.imageUrl || '', role: 'Scrum Master' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', avatar: userImages.find(img => img.id === 'user-3')?.imageUrl || '', role: 'Developer' },
  { id: 'user-4', name: 'Diana Miller', email: 'diana@example.com', avatar: userImages.find(img => img.id === 'user-4')?.imageUrl || '', role: 'Developer' },
  { id: 'user-5', name: 'Ethan Davis', email: 'ethan@example.com', avatar: userImages.find(img => img.id === 'user-5')?.imageUrl || '', role: 'Team Member' },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Phoenix Project',
    description: 'A complete redesign of the company\'s flagship product with a new technology stack.',
    methodology: 'Scrum',
    team: [users[0], users[1], users[2], users[3]],
    progress: 75,
  },
  {
    id: 'proj-2',
    name: 'Marketing Website',
    description: 'Continuous improvement and feature additions for the main public-facing website.',
    methodology: 'Kanban',
    team: [users[0], users[3], users[4]],
    progress: 90,
  },
  {
    id: 'proj-3',
    name: 'Internal Tools',
    description: 'Development of internal dashboards and tools for the sales team.',
    methodology: 'Hybrid',
    team: [users[1], users[2], users[4]],
    progress: 40,
  },
  {
    id: 'proj-4',
    name: 'Mobile App V2',
    description: 'Building the next generation of our mobile application from the ground up.',
    methodology: 'Scrum',
    team: [users[0], users[1], users[2], users[3], users[4]],
    progress: 15,
  },
];
