# **High Level Design**

## Outline

*Introduction*

*Architecture*

- Platform
- Technologies

*User Interface*

- Branding
- Flow of data

*Components*

- Interactions between front-end and backend
- Pieces of the project that can be worked on concurrently

*Internal Interfaces*

*External Interfaces*

*Data design**

## 1. Introduction

This high-level design document serves as a design outline for the upcoming adventure game ????. It will be used by developers during the development process to keep the bigger picture in mind. It will also be used by stakeholders to have a reference point in the progress of development.

## 2. System Overview

## 3. Architecture Design

## 4. Modules and Components (Internal Interfaces)

## 5. Data Design

### User

The user signs up for an account, this is how they create/resume campaigns.

- Email
- Password
- Campaigns: one-to-many

### Campaigns

Campaigns are loaded by feeding the AI the context. The context is just the entire log of all of the user's interactions with the AI and the AI's responses.

- Name
- Context
- Items: one-to-many
- Locations: one-to-many
- Characters: one-to-many

### Characters

Characters are the data structure used for the user's character in the campaign as well as enemies. The user needs this data structure to keep track of all of their items and stats, enemies need this data structure so that the AI can keep track of their health and items during a fight. Users don't interact with NPCs in very concrete way, so NPCs don't need this data structure. Our AI having the context of the entire campaign should be enough to keep NPCs consistent and interactable.

- Stats
- Items: one-to-many
- Health
- Locations: one-to-one

## 6. Integration Points (External Interfaces)

## 7. User Interfaces (UI) Design Overview

## 8. Input and Output (I/O)

## 9. Security and Privacy

### Authentication and Authorization

- Passport.js is used for authentication, supporting session-based and JWT authentication.
- Role-Based Access Control is implemented to control user access:
  - **Players** : Can access game features, manage character data, and save progress.
  - **Admins**: Can moderate AI responses, manage users, and configure game settings.

- **Multi-Factor Authentication** is enabled for admin accounts to enhance security.

- **Session Mangement** ensures active sessions expire after a set period of inactivity.

### Data Encryption

- **At Rest**:
  - All sensitive data stored in PostgreSQL is encrypted using AES-256.
  - User passwords are hashed using bcrypt before storage.
- **In Transit**:
  - All API communications are secured using TLS 1.2+ to prevent eavesdropping.

### Compliance and Privacy Policies

- **GDPR Compliance**: Users can request accoutn deletion and control stored personal data.
- **Secre AI Interactions**:
  - User input is sanitized to prevent prompt injection attacks.
  - AI-generated content is filtered to prevent inappropriate responses.

### Rate Limiting and API Security

- Rate limiting is enforced to prevent API abuse:
  - USer authentication requests are limited to prevent brute-force attacks.
  - AI request via Axios have a capped frequency to reduce unncessary server load.

- **API Token Validation** ensures only authenticated users can make requests.

- **Logging and Monitoring** tracks suspicious activity and unauthorized access attempts.

## 10. Testing Strategy

### Unit Testing

- **Objective**: Ensures individual components as expected.
- **Scope**:
  - Authentication workflows (Passport.js) - verifying login/logout, token expiration.
  - Database operations (Prisma + PostgreSQL) - validating schema integrity, queries.
  - AI Request Handling (Axios + Gemini) - Checking repsonses format, timeouts.
  - API Endpoint Testing (tRPC + Express.js) - ensuring correct input validation.

- **Manual**:
  - **Objective**: Verify user experience and identify edge cases.
  - **Scope**:
    - Playtesting different AI-generated story scenarios.
    - Checking UI/UX responsiveness and usability.
    - Ensuring proper error messages for invalid user actions.

## 11. Risks and Mitigations
