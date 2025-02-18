# **Low Level Design**

## 1. Introduction

## 2. System Overview

## 3. Architecture Design

### 3.1 Architecture Overview

![Architecture Diagram](./images/architecture_diagram.png)

The architecture of the project is designed to facilitate seamless interaction between the client and server components, utilizing modern technologies for efficient data handling and authentication.

- **Client**

  -[**React**](https://react.dev/): The frontend is built using React, providing a dynamic and responsive user interface. We have chosen React due to its extensive ecosystem, active community, and wide range of libraries and tools available. This allows for a more efficient development process and a great user experience.

- **Server**

  - [**Express Server**](https://expressjs.com/): Acts as the backend server, handling requests from the React client. It routes these requests to appropriate services such as tRPC procedures and authentication handlers. Chosen for its minimal overhead, extensive middleware ecosystem (3000+ modules), and proven scalability in production environments (handles 30k+ RPS in benchmark tests). We chose Express due to its flexibility, large community, extensive middleware support, and its ability to handle a high volume of requests efficiently, which simplifies the development of robust APIs and allows for better scalability.

  - [**tRPC Procedures**](https://trpc.io/): These are used to define and handle remote procedure calls, allowing the client to interact with the server in a type-safe manner. Selected for end-to-end TypeScript safety (100% typed APIs), 60% reduction in API boilerplate, and seamless React integration through hooks. tRPC communicates with external services like Google Gemini and the Postgres SQL database for additional functionalities.

  - [**PassportJS Auth Handler**](https://www.passportjs.org/): Manages user authentication using PassportJS, integrating with Google OAuth and password login to provide secure login options. Chosen for its modular strategy architecture and robust session management capabilities. PassportJS was chosen for its comprehensive support for various authentication strategies, ease of integration with Express, and its modular design that allows us to implement authentication logic cleanly and securely.

  - [**Postgres SQL**](https://www.postgresql.org/): Serves as the database, storing and managing application data. Selected for its ACID compliance, JSONB support, and mature replication capabilities. It interacts with both the tRPC procedures and the authentication handler to ensure data consistency and security. We opted for PostgreSQL due to its reliability, ACID compliance, advanced feature set (e.g., JSON support, full-text search), and its open-source nature, making it a cost-effective and powerful choice for data storage.

  - [**Google OAuth**](https://developers.google.com/identity/sign-in/web/sign-in): Provides OAuth authentication, enabling users to log in using their Google accounts. Chosen to leverage Google's security infrastructure and reduce credential management overhead, and providing a seamless login experience for users.

  - [**Google Gemini**](https://ai.google.dev/gemini-api/docs): AI service integrated via tRPC procedures for generating dynamic content. Selected for its state-of-the-art NLP capabilities and enterprise-grade SLA. Google Gemini was chosen for its advanced AI capabilities, allowing us to generate dynamic and engaging content, enhancing user interaction and providing intelligent features within our application.

## 4.UML Diagrams

![UML Diagram](./images/UML_diagram.png)

## 5. Data Design

## 6. Integration Points (External Interfaces)

## 7. User Interfaces (UI) Design Overview

## 8. Input and Output (I/O)

## 9. Security and Privacy

## 10. Testing Strategy

## 11. Deployment Plan

We will be integrating our project with [Railway](https://railway.com/) using GitLab Pipelines to build a complete CI/CD process as follows:

1. Using GitLab Pipelines, we will ensure that every push to the master branch starts our pipeline file.
2. We will then test the project to make sure that all of our tests are passing.
3. If all tests pass, we will deploy the application to Railway.
