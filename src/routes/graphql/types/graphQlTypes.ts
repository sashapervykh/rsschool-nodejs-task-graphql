import { PrismaClient } from '@prisma/client';

export interface GqlContext {
  prisma: PrismaClient;
}

export interface CreateUserInputInterface {
  name: string;
  balance: number;
}

export interface CreateProfileInputInterface {
  isMale: boolean;
  yearOfBirth: number;
  userId: string;
  memberTypeId: 'BASIC' | 'BUSINESS';
}

export interface CreatePostInputInterface {
  title: string;
  content: string;
  authorId: string;
}

export interface ProfileInterface {
  id: string;
  isMale: boolean;
  yearOfBirth: number;
  memberTypeId: string;
}

export interface UserInterface {
  id: string;
}
