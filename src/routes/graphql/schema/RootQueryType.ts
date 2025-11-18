import { GraphQLList, GraphQLNonNull, GraphQLObjectType } from 'graphql';
import { GqlContext } from '../types/graphQlTypes.js';
import {
  MemberType,
  MemberTypeId,
  PostType,
  ProfileType,
  UserType,
} from './sourceTypes.js';

export const RootQueryType = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    memberTypes: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(MemberType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.memberType.findMany(),
    },
    posts: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.post.findMany(),
    },
    users: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.user.findMany(),
    },
    profiles: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(ProfileType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.profile.findMany(),
    },
  },
});
