import { GraphQLSchema } from 'graphql';
import { RootQueryType } from './RootQueryType.js';
import { Mutations } from './Mutations.js';

export const graphqlSchema = new GraphQLSchema({
  query: RootQueryType,
  mutation: Mutations,
});
