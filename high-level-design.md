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

Game Engine: Manages AI interactions, game logic, and decision-making.

User Management System: Handles authorization and profile preferences.

Data Processing Layer: Processes user inputs, saves game states, and manages AI interactions.

UI/UX Renderer: Converts game data into a visually engaging experience.

Security Layer: Ensures encryption, role-based access control and API rate limiting.

## 5. Data Design

*AI generation was used*

### User

- **User ID:** Auto-incrementing integer for unique identification.
- **Email:** Used for signing up, must be unique.
- **Username:** Display name for the user.
- **Password Hash:** Hashed password so that accounts won't be compromised in case of a data breach.
- **Preferences:** Used to store the user's setting preferences.
- **Campaigns:** one-to-many relationship.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Campaigns

- **Campaign ID:** Auto-incrementing integer for unique identification.
- **Name:** Auto-generated name for the campaign to help user identify the campaign when they're selecting which one to resume.
- **Game State:** A log of everything that has happened in the campaign. When a user resumes a campaign, this is fed to the AI to be able to continue where the user left off. When a user saves a campaign, the AI condenses and summarizes everything that happened during that play session and adds it to the log.
- **Characters:** one-to-many.
- **Locations:** one-to-many.
- **Items:** one-to-many.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Characters

- **Character ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of character or enemy.
- **isPlayerCharacter:** A boolean to identify whether the character is the user's character or an enemy character controlled by the AI.
- **Locations:** one-to-one
- **Items:** one-to-many
- **Stats:** one-to-one.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Locations

- **Location ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of the location.
- **Description:** A description of the location.
- **parentLocationId:** Used to represent hierarchical locations (e.g. a room inside a building).
- **Characters:** one-to-many.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Items

- **Item ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of item.
- **Type:** Type of item (e.g., weapon, armor, potion, other).
- **Ability:** Ability of item if applicable. Grants the user an ability, or does something special when used.
- **Stat:** A number that has different meaning depending on the item type. For example, damage if weapon, health added if armor, or health healed if health potion.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### NPCs

- **NPC ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of NPC.
- **Description:** Description of NPC.
- **Personality:** Personality of NPC, important for the AI to maintain consistent behavior. Stored as a string.
- **Location:** one-to-one.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Stats

The six ability scores modify your dice roll. Ability modifier = (Ability score / 2) - 5 rounded down. For example, if your dexterity score was 15, your ability modifier would be (15/2) - 5, which would be 2. So if the AI determined you had to roll for dexterity and you rolled a 12, your roll would count as 12 + 2 = 14.

- **Stat ID:** Auto-incrementing integer for unique identification.
- **Health (HP):**
- **Experience (XP):**
- **Level:**
- **Strength:** 1-30
- **Dexterity:** 1-30
- **Constitution:** 1-30
- **Intelligence:** 1-30
- **Wisdom:** 1-30
- **Charisma:** 1-30
- **Character:** one-to-one.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

## 6. Integration Points (External Interfaces)

A.I API (Gemini): Processes user input and generates dynamic story elements.

Database: Stores game states, user data, and campaign logs.

Authentication Service: Manages session handling, and authentication.

Content Moderation API: Filters AI-generated content for safety and appropriateness.

## 7. User Interfaces (UI) Design Overview

## 8. Input and Output (I/O)

## 9. Security and Privacy

### Authentication and Authorization

- Passport.js is used for authentication, supporting session-based and JWT authentication methods.

- **Session-Based Authentication Details:** Passport.js manages session-based authentication by integrating with `express-session` middleware. This creates and manages user sessions, storing a session ID in a client-side cookie and associating it with server-side session data.

  - **Serialization and Deserialization:** Passport utilizes `serializeUser` and `deserializeUser` functions to manage user information within the session. `serializeUser` is called after successful authentication to determine what user data (e.g., user ID) should be stored in the session. `deserializeUser` is called on every request, retrieving the stored data from the session, fetching the full user object, and attaching it to `req.user` for use in subsequent middleware or routes.

  - **Middleware Integration:** The `passport.session()` middleware is used after `express-session`, ensuring that the session ID in the cookie is matched with the corresponding session data, deserializes the user, and populates `req.user` with the authenticated user's details.

  - **Authentication Strategy:** Passport uses its built-in "session" strategy, applied via `passport.authenticate('session')` (or `passport.session()`), for authenticating requests based on session data.

- Role-Based Access Control is implemented to control user access:
  - **Players** : Can access game features, manage character data, and save progress.
  - **Admins**: Can moderate AI responses, manage users, and configure game settings.
- **Multi-Factor Authentication** is enabled for admin accounts to enhance security.
- **Session Mangement** ensures active sessions expire after a set period of inactivity.

- Role-Based Access Control is implemented to control user access:
  - **Players** : Can access game features, manage character data, and save progress.
  - **Admins**: Can moderate AI responses, manage users, and configure game settings.

### Data Encryption

- **At Rest**:
  - If storage media or systems are compromised, the data remains unreadable without the proper decryption keys.
  - All sensitive data stored in PostgreSQL is encrypted using AES-256.
  - User passwords are hashed using bcrypt before storage.
- **In Transit**:
  - Protecting data as it moves across network.
  - All API communications are secured using TLS to prevent eavesdropping.

### Compliance and Privacy Policies

- Relevant data aprotection laws (GDPR, HIPAA)
- Pay attention to the OSWASP top 10: <https://owasp.org/www-project-top-ten/>
- We will make sure that the user has the option to opt into any of the features that hangle personal data (emails, name, etc.) to ensure that they are able to make an informed choice about their data.

### Sensitive data

- User data:
  - email
  - name

### Rate Limiting and API Security

- Rate limiting is enforced to prevent API abuse:
  - User authentication requests are limited to prevent brute-force attacks.
  - AI request via Axios have a capped frequency to reduce unncessary server load.

- **API Token Validation** ensures only authenticated users can make requests.

- **Logging and Monitoring** tracks suspicious activity and unauthorized access attempts.

## 10. Testing Strategy

**LastGame** will adopt a "test-as-you-go" approach during software production to ensure quality and functionality throughout development. This strategy will include both Unit Testing and Manual Testing, with detailed documentation for transparency and collaboration.

### Unit Testing

Unit tests will provide an automated way to validate individual components, reducing the need for repetitive manual testing. These tests will be created during the development process to ensure each feature or module works as expected before moving on to the next phase

- **Objective**: Ensures individual components as intended.
- **Scope**:
  - Authentication workflows (Passport.js) -  Verify login/logout functionality, token expiration, and proper handling of invalid credentials.

  - Database operations (Prisma + PostgreSQL) - Validate schema integrity, database queries, and data consistency.

  - AI Request Handling (Axios + Gemini) -  Test response formats, timeouts, and error handling for AI-generated content.

  - API Endpoint Testing (tRPC + Express.js) - Ensure input validation, proper error responses, and endpoint reliability.

- **Reason for Unit Test**:
  - Identify and fix issues in specific sections of the application before progressing to other features.
  - Automate repetitive testing tasks to save time and reduce human error.

### Manual Testing

Manual testing will focus on verifying the user experience (UX) and identifying edge cases that automated tests might miss. This process ensures that the application behaves as expected in real-world scenarios.

- **Objective**: Validate the overall user experience and uncover edge cases or unexpected behaviors
- **Scope**:
  - **AI-Generated Story Scenarios**: Playtest various AI-generated storylines to ensure they are engaging, coherent, and appropriate.

  - **UI/UX Responsiveness**: Check for usability issues, responsiveness across devices, and accessibility compliance.

  - **Error Handling**: Confirm that proper error messages are displayed for invalid user actions or inputs.

#### Test Documentation

A dedicated document will be created to describe each test case in detail. This document will serve as a shared resource for the entire team, ensuring transparency and collaboration. It will include:

- A list of all test cases with descriptions of their purpose.
- A record of which tests have been performed and their results.
- A reference for identifying untested areas to prevent potential issues later in development.

By maintaining comprehensive documentation, the team can track progress, avoid redundant testing efforts, and ensure that no critical functionality is overlooked. This structured approach to testing ensures that LastGame delivers a high-quality product while minimizing bugs and improving the overall development workflow.

## 11. Risks and Mitigations
