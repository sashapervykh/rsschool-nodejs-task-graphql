import { MemberType, Post, PrismaClient, Profile, User } from '@prisma/client';
import DataLoader from 'dataloader';

export function createUsersLoader(prisma: PrismaClient) {
  return new DataLoader<string, User | null>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const users = await prisma.user.findMany({ where: { id: { in: idsArray } } });

    return idsArray.map((id) => users.find((elem) => elem.id === id) ?? null);
  });
}

export function createUserSubscribedToLoader(prisma: PrismaClient) {
  return new DataLoader<string, User[]>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const subscriptions = await prisma.subscribersOnAuthors.findMany({
      where: { subscriberId: { in: idsArray } },
      include: { author: true },
    });

    return idsArray.map((id) =>
      subscriptions
        .filter((subscriber) => subscriber.subscriberId === id)
        .map((subscriber) => subscriber.author),
    );
  });
}

export function createSubscribedToUserLoader(prisma: PrismaClient) {
  return new DataLoader<string, User[]>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const subscriptions = await prisma.subscribersOnAuthors.findMany({
      where: { authorId: { in: idsArray } },
      include: { subscriber: true },
    });

    return idsArray.map((id) =>
      subscriptions
        .filter((subscriber) => subscriber.authorId === id)
        .map((subscriber) => subscriber.subscriber),
    );
  });
}

export function createProfileLoader(prisma: PrismaClient) {
  return new DataLoader<string, Profile | null>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const profiles = await prisma.profile.findMany({
      where: { userId: { in: idsArray } },
    });

    return idsArray.map(
      (id) => profiles.find((profile) => profile.userId === id) ?? null,
    );
  });
}

export function createMemberTypeLoader(prisma: PrismaClient) {
  return new DataLoader<string, MemberType | null>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const memberTypes = await prisma.memberType.findMany({
      where: { id: { in: idsArray } },
    });

    return idsArray.map(
      (id) => memberTypes.find((memberType) => memberType.id === id) ?? null,
    );
  });
}

export function createPostLoader(prisma: PrismaClient) {
  return new DataLoader<string, Post[]>(async (ids: readonly string[]) => {
    const idsArray = [...ids];
    const posts = await prisma.post.findMany({
      where: { authorId: { in: idsArray } },
    });

    return idsArray.map((id) => posts.filter((post) => post.authorId === id));
  });
}
