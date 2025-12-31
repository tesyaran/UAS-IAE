const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql`
  type Shipment {
    orderId: ID!
    address: String!
  }

  type Query {
    createShipment(orderId: ID!, address: String!): Shipment
  }
`;

const resolvers = {
  Query: {
    createShipment: (_, { orderId, address }) => ({
      orderId,
      address
    })
  }
};

new ApolloServer({ typeDefs, resolvers })
  .listen({ port: 4000 })
  .then(({ url }) => {
    console.log(`DeliveryService running at ${url}`);
  });
