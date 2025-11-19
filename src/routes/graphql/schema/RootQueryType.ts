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
      resolve: (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.prisma.post.findUnique({ where: { id: id } }),
    },
    users: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(UserType))),
      resolve: (_source, _args, ctx: GqlContext) => ctx.prisma.user.findMany(),
    },
    user: {
      type: UserType,
      args: { id: { type: new GraphQLNonNull(UUIDType) } },
      resolve: (_source, { id }: { id: string }, ctx: GqlContext) =>
        ctx.prisma.user.findUnique({ where: { id: id } }),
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
