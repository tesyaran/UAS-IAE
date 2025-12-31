const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`
  type Status {
    orderId: ID!
    status: String!
  }

  type Query {
    updateStatus(orderId: ID!, status: String!): Status
  }
`;

const resolvers = {
  Query: {
    updateStatus: (_, { orderId, status }) => ({
      orderId,
      status
    })
  }
};

new ApolloServer({ typeDefs, resolvers })
  .listen({ port: 4000 })
  .then(({ url }) => {
    console.log(`StatusService running at ${url}`);
  });
