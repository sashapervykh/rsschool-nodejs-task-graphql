import { GraphQLList, GraphQLNonNull, GraphQLObjectType } from 'graphql';
import { GqlContext } from '../types/graphQlTypes.js';
import {
  MemberType,
  MemberTypeId,
  PostType,
  ProfileType,
  UserType,
} from './sourceTypes.js';
import { UUIDType } from '../types/uuid.js';
import { parseResolveInfo } from 'graphql-parse-resolve-info';

export const RootQueryType = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    memberTypes: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(MemberType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.memberType.findMany(),
    },
    memberType: {
      type: MemberType,
      args: { id: { type: new GraphQLNonNull(MemberTypeId) } },
      resolve: (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.prisma.memberType.findUnique({ where: { id: id } }),
    },
    posts: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.post.findMany(),
    },
    post: {
      type: PostType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: async (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.prisma.post.findUnique({ where: { id: id } }),
    },
    users: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
      resolve: async (_source, _args, ctx: GqlContext, info) => {
        const parsedInfo = parseResolveInfo(info);

        const isUserSubscribedTo = Object.keys(
          parsedInfo?.fieldsByTypeName?.User ?? {},
        ).includes('userSubscribedTo');

        const isSubscribedToUser = Object.keys(
          parsedInfo?.fieldsByTypeName?.User ?? {},
        ).includes('subscribedToUser');

        const users = await ctx.prisma.user.findMany({
          include: {
            userSubscribedTo: isUserSubscribedTo,
            subscribedToUser: isSubscribedToUser,
          },
        });

        users.forEach((user) => {
          if (isUserSubscribedTo) {
            const authorsIds = user.userSubscribedTo.map((elem) => elem.subscriberId);
            ctx.loaders.userSubscribedTo.prime(
              user.id,
              users.filter((user) => authorsIds.includes(user.id)),
            );
          }

          if (isSubscribedToUser) {
            const subscriberIds = user.subscribedToUser.map((elem) => elem.subscriberId);
            ctx.loaders.subscribedToUser.prime(
              user.id,
              users.filter((user) => subscriberIds.includes(user.id)),
            );
          }
        });

        return users;
      },
    },
    user: {
      type: UserType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.loaders.user.load(id),
    },
    profiles: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(ProfileType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.profile.findMany(),
    },
    profile: {
      type: ProfileType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.prisma.profile.findUnique({ where: { id: id } }),
    },
  },
});
