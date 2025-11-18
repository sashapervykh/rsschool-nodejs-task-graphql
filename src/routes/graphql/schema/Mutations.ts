import {
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { MemberTypeId, PostType, ProfileType, UserType } from './sourceTypes.js';
import {
  CreatePostInputInterface,
  CreateProfileInputInterface,
  CreateUserInputInterface,
  GqlContext,
} from '../types/graphQlTypes.js';
import { UUIDType } from '../types/uuid.js';

const CreateUserInput = new GraphQLInputObjectType({
  name: 'CreateUserInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    balance: { type: new GraphQLNonNull(GraphQLFloat) },
  },
});

const CreateProfileInput = new GraphQLInputObjectType({
  name: 'CreateProfileInput',
  fields: {
    id: { type: new GraphQLNonNull(UUIDType) },
    isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
    yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
    MemberTypeId: { type: new GraphQLNonNull(MemberTypeId) },
  },
});

const CreatePostInput = new GraphQLInputObjectType({
  name: 'CreatePostInput',
  fields: {
    title: { type: new GraphQLNonNull(GraphQLString) },
    content: { type: new GraphQLNonNull(GraphQLString) },
    authorId: { type: new GraphQLNonNull(UUIDType) },
  },
});

export const Mutations = new GraphQLObjectType({
  name: 'Mutations',
  fields: {
    createUser: {
      type: new GraphQLNonNull(UserType),
      args: { dto: { type: new GraphQLNonNull(CreateUserInput) } },
      resolve: (_source, { dto }: { dto: CreateUserInputInterface }, ctx: GqlContext) => {
        return ctx.prisma.user.create({ data: dto });
      },
    },
    createProfile: {
      type: new GraphQLNonNull(ProfileType),
      args: { dto: { type: new GraphQLNonNull(CreateProfileInput) } },
      resolve: (
        _source,
        { dto }: { dto: CreateProfileInputInterface },
        ctx: GqlContext,
      ) => {
        return ctx.prisma.profile.create({ data: dto });
      },
    },
    createPost: {
      type: new GraphQLNonNull(PostType),
      args: { dto: { type: new GraphQLNonNull(CreatePostInput) } },
      resolve: (_source, { dto }: { dto: CreatePostInputInterface }, ctx: GqlContext) => {
        return ctx.prisma.post.create({ data: dto });
      },
    },
  },
});
