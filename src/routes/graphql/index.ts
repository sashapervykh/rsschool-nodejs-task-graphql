import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { graphql, validate, specifiedRules, parse } from 'graphql';
import { graphqlSchema } from './schema/schema.js';
import depthLimit from 'graphql-depth-limit';
import {
  createMemberTypeLoader,
  createPostLoader,
  createProfileLoader,
  createSubscribedToUserLoader,
  createUsersLoader,
  createUserSubscribedToLoader,
} from './schema/loaders/loaders.js';

const plugin: FastifyPluginAsyncTypebox = async (fastify) => {
  const { prisma } = fastify;

  fastify.route({
    url: '/',
    method: 'POST',
    schema: {
      ...createGqlResponseSchema,
      response: {
        200: gqlResponseSchema,
      },
    },
    async handler(req) {
      const validationRules = [...specifiedRules, depthLimit(5)];

      const validationErrors = validate(
        graphqlSchema,
        parse(req.body.query),
        validationRules,
      );

      if (validationErrors.length > 0) {
        return { errors: validationErrors };
      }

      return graphql({
        schema: graphqlSchema,
        source: req.body.query,
        variableValues: req.body.variables,
        contextValue: {
          prisma,
          loaders: {
            user: createUsersLoader(prisma),
            userSubscribedTo: createUserSubscribedToLoader(prisma),
            subscribedToUser: createSubscribedToUserLoader(prisma),
            profile: createProfileLoader(prisma),
            memberType: createMemberTypeLoader(prisma),
            post: createPostLoader(prisma),
          },
        },
      });
    },
  });
};

export default plugin;
