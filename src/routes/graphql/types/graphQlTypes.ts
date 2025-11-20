import { PrismaClient } from '@prisma/client';
import {
  createMemberTypeLoader,
  createPostLoader,
  createProfileLoader,
  createSubscribedToUserLoader,
  createUsersLoader,
  createUserSubscribedToLoader,
} from '../schema/loaders/loaders.js';

export interface GqlContext {
  prisma: PrismaClient;
  loaders: {
    user: ReturnType<typeof createUsersLoader>;
    userSubscribedTo: ReturnType<typeof createUserSubscribedToLoader>;
    subscribedToUser: ReturnType<typeof createSubscribedToUserLoader>;
    profile: ReturnType<typeof createProfileLoader>;
    memberType: ReturnType<typeof createMemberTypeLoader>;
    post: ReturnType<typeof createPostLoader>;
  };
}

export interface CreateUserInputInterface {
  name: string;
  balance: number;
}

export type ChangeUserInputInterface = Partial<CreateUserInputInterface>;

export interface CreateProfileInputInterface {
  isMale: boolean;
  yearOfBirth: number;
  userId: string;
  memberTypeId: 'BASIC' | 'BUSINESS';
}

export interface ChangeProfileInputInterface {
  isMale?: boolean;
  yearOfBirth?: number;
  memberTypeId?: 'BASIC' | 'BUSINESS';
}

export interface CreatePostInputInterface {
  title: string;
  content: string;
  authorId: string;
}

export interface ChangePostInputInterface {
  title?: string;
  content?: string;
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
