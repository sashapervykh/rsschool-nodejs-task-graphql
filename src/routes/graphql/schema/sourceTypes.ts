import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLFloat,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

import { UUIDType } from '../types/uuid.js';
import { GqlContext, ProfileInterface, UserInterface } from '../types/graphQlTypes.js';

export const MemberTypeId = new GraphQLEnumType({
  name: 'MemberTypeId',
  values: {
    BASIC: { value: 'BASIC' },
    BUSINESS: { value: 'BUSINESS' },
  },
});

export const MemberType = new GraphQLObjectType({
  name: 'MemberType',
  fields: {
    id: { type: new GraphQLNonNull(MemberTypeId) },
    discount: { type: new GraphQLNonNull(GraphQLFloat) },
    postsLimitPerMonth: { type: new GraphQLNonNull(GraphQLInt) },
  },
});

export const PostType = new GraphQLObjectType({
  name: 'Post',
  fields: {
    id: { type: new GraphQLNonNull(UUIDType) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    content: { type: new GraphQLNonNull(GraphQLString) },
  },
});

export const ProfileType = new GraphQLObjectType({
  name: 'Profile',
  fields: {
    id: { type: new GraphQLNonNull(UUIDType) },
    isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
    yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
    memberType: {
      type: new GraphQLNonNull(MemberType),
      resolve: (source: ProfileInterface, _args, ctx: GqlContext) => {
        return ctx.prisma.memberType.findUnique({ where: { id: source.memberTypeId } });
      },
    },
  },
});

export const UserType: GraphQLObjectType<UserInterface, GqlContext> =
  new GraphQLObjectType({
    name: 'User',
    fields: () => ({
      id: { type: new GraphQLNonNull(UUIDType) },
      name: { type: new GraphQLNonNull(GraphQLString) },
      balance: { type: new GraphQLNonNull(GraphQLFloat) },
      profile: {
        type: ProfileType,
        resolve: (source: UserInterface, _args, ctx: GqlContext) => {
          return ctx.prisma.profile.findUnique({ where: { userId: source.id } });
        },
      },
      posts: {
        type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
        resolve: (source: UserInterface, _args, ctx: GqlContext) => {
          return ctx.prisma.post.findMany({ where: { authorId: source.id } });
        },
      },
      userSubscribedTo: {
        type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
        resolve: (source: UserInterface, _args, ctx: GqlContext) => {
          return ctx.prisma.user.findMany({
            where: { subscribedToUser: { some: { subscriberId: source.id } } },
          });
        },
      },
      subscribedToUser: {
        type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
        resolve: (source: UserInterface, _args, ctx: GqlContext) => {
          return ctx.prisma.user.findMany({
            where: { userSubscribedTo: { some: { authorId: source.id } } },
          });
        },
      },
    }),
  });
