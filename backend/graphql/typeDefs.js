export const typeDefs = `#graphql
  type Assessment {
    id: ID!
    userId: ID
    scores: String
    aiResult: String
    phase: String
    createdAt: String
  }

  type Progress {
    id: ID!
    userId: ID
    moduleType: String
    initialScore: Int
    finalScore: Int
    createdAt: String
  }

  type Query {
    getUserProgress(userId: ID!): [Progress]
    getUserAssessments(userId: ID!): [Assessment]
  }

  type Mutation {
    saveModuleProgress(userId: ID!, moduleType: String!, initialScore: Int!, finalScore: Int!): Progress
  }
`;
