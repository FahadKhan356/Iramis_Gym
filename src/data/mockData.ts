export interface ClassItem {
  id: string;
  name: string;
  type: 'aerobics' | 'personal-training' | 'boot-camp';
  day: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  time: string;
  trainer: string;
  duration: string;
  spots: number;
  isFeatured?: boolean;
}

export const classesData: ClassItem[] = [
  { id: '1', name: 'Morning Aerobics', type: 'aerobics', day: 'mon', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 12 },
  { id: '2', name: 'Personal Training', type: 'personal-training', day: 'mon', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 1 },
  { id: '3', name: 'Evening Aerobics', type: 'aerobics', day: 'tue', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '45 min', spots: 10 },
  { id: '4', name: 'Personal Training', type: 'personal-training', day: 'tue', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 1 },
  { id: '5', name: 'Morning Aerobics', type: 'aerobics', day: 'wed', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 8 },
  { id: '6', name: 'Personal Training', type: 'personal-training', day: 'wed', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 1 },
  { id: '7', name: 'Power Aerobics', type: 'aerobics', day: 'thu', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '50 min', spots: 15 },
  { id: '8', name: 'Personal Training', type: 'personal-training', day: 'thu', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 1 },
  { id: '9', name: 'HIIT Aerobics', type: 'aerobics', day: 'fri', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '45 min', spots: 10 },
  { id: '10', name: 'Personal Training', type: 'personal-training', day: 'fri', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 1 },
  { id: '11', name: 'Saturday Boot Camp', type: 'boot-camp', day: 'sat', time: '8:00 AM', trainer: '[TRAINER NAME]', duration: '90 min', spots: 20, isFeatured: true },
  { id: '12', name: 'Weekend Aerobics', type: 'aerobics', day: 'sat', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '60 min', spots: 12 },
  { id: '13', name: 'Sunday Aerobics', type: 'aerobics', day: 'sun', time: '[OPEN TIME]', trainer: '[TRAINER NAME]', duration: '45 min', spots: 10 },
];

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'open' | 'closed';
  timestamp: string;
}

export const inquiriesData: Inquiry[] = [
  { id: '1', name: 'James Rivera', email: 'james.r@email.com', phone: '+1 305-555-0101', subject: 'Membership Inquiry', message: 'Hi, I\'m interested in joining Iramis Gym. Can you tell me more about the Elite membership plan and what personal training sessions are included?', status: 'new', timestamp: '2024-01-15T09:30:00Z' },
  { id: '2', name: 'Sofia Martinez', email: 'sofia.m@email.com', phone: '+1 305-555-0102', subject: 'Boot Camp Schedule', message: 'What time does the Saturday Boot Camp start? Can beginners join?', status: 'new', timestamp: '2024-01-15T10:15:00Z' },
  { id: '3', name: 'Andre Thompson', email: 'andre.t@email.com', phone: '+1 786-555-0103', subject: 'Free Trial Request', message: 'I saw your gym online and would love to do a free trial before committing. How does that work?', status: 'open', timestamp: '2024-01-14T14:00:00Z' },
  { id: '4', name: 'Lucia Fernandez', email: 'lucia.f@email.com', phone: '+1 305-555-0104', subject: 'Personal Training', message: 'I need help with a personalized weight loss program. Do you offer one-on-one personal training?', status: 'open', timestamp: '2024-01-14T11:30:00Z' },
  { id: '5', name: 'Marcus Johnson', email: 'marcus.j@email.com', phone: '+1 786-555-0105', subject: 'Pricing Question', message: 'Can you send me the current membership pricing? The website shows [PRICE] as a placeholder.', status: 'closed', timestamp: '2024-01-13T16:45:00Z' },
  { id: '6', name: 'Daniela Cruz', email: 'daniela.c@email.com', phone: '+1 305-555-0106', subject: 'Group Classes', message: 'Do you offer group aerobics classes in the mornings? I work best in a group setting.', status: 'closed', timestamp: '2024-01-12T09:00:00Z' },
  { id: '7', name: 'Kevin Ortiz', email: 'kevin.o@email.com', phone: '+1 786-555-0107', subject: 'Membership Transfer', message: 'I have a membership from another gym — do you offer any transfer or discount program?', status: 'new', timestamp: '2024-01-15T08:00:00Z' },
];

export interface Member {
  id: string;
  name: string;
  email: string;
  plan: 'Open Gym Access' | 'Barbell Club' | 'Elite';
  status: 'active' | 'inactive';
  joinedDate: string;
}

export const membersData: Member[] = [
  { id: '1', name: 'James Rivera', email: 'james.r@email.com', plan: 'Elite', status: 'active', joinedDate: '2023-06-01' },
  { id: '2', name: 'Sofia Martinez', email: 'sofia.m@email.com', plan: 'Barbell Club', status: 'active', joinedDate: '2023-08-15' },
  { id: '3', name: 'Andre Thompson', email: 'andre.t@email.com', plan: 'Open Gym Access', status: 'active', joinedDate: '2023-11-20' },
  { id: '4', name: 'Lucia Fernandez', email: 'lucia.f@email.com', plan: 'Elite', status: 'active', joinedDate: '2023-03-10' },
  { id: '5', name: 'Marcus Johnson', email: 'marcus.j@email.com', plan: 'Barbell Club', status: 'inactive', joinedDate: '2023-01-05' },
  { id: '6', name: 'Daniela Cruz', email: 'daniela.c@email.com', plan: 'Open Gym Access', status: 'active', joinedDate: '2024-01-02' },
  { id: '7', name: 'Kevin Ortiz', email: 'kevin.o@email.com', plan: 'Barbell Club', status: 'active', joinedDate: '2023-09-14' },
  { id: '8', name: 'Priya Sharma', email: 'priya.s@email.com', plan: 'Elite', status: 'active', joinedDate: '2023-07-22' },
];

export interface RosterEntry {
  id: string;
  name: string;
  checkedIn: boolean;
  plan: string;
}

export const rosterData: RosterEntry[] = [
  { id: '1', name: 'James Rivera', checkedIn: true, plan: 'Elite' },
  { id: '2', name: 'Sofia Martinez', checkedIn: true, plan: 'Barbell Club' },
  { id: '3', name: 'Andre Thompson', checkedIn: false, plan: 'Open Gym Access' },
  { id: '4', name: 'Lucia Fernandez', checkedIn: true, plan: 'Elite' },
  { id: '5', name: 'Kevin Ortiz', checkedIn: false, plan: 'Barbell Club' },
  { id: '6', name: 'Daniela Cruz', checkedIn: true, plan: 'Open Gym Access' },
  { id: '7', name: 'Priya Sharma', checkedIn: false, plan: 'Elite' },
  { id: '8', name: 'Marcus J.', checkedIn: true, plan: 'Barbell Club' },
];
