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

*AI generation was used*

### User

- **User ID:** Auto-incrementing integer for unique identification.
- **Email:** Used for signing up, must be unique.
- **Username:** Display name for the user.
- **Password Hash:** Hashed password so that accounts won't be compromised in case of a data breach.
- **Preferences:** Used to store the user's setting preferences.
- **Campaigns:** one-to-many relationship.

### Campaigns

- **Campaign ID:** Auto-incrementing integer for unique identification.
- **Name:** Auto-generated name for the campaign to help user identify the campaign when they're selecting which one to resume.
- **Game State:** A log of everything that has happened in the campaign. When a user resumes a campaign, this is fed to the AI to be able to continue where the user left off. When a user saves a campaign, the AI condenses and summarizes everything that happened during that play session and adds it to the log.
- **Characters:** one-to-many.
- **Locations:** one-to-many.
- **Items:** one-to-many.

### Characters

- **Character ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of character or enemy.
- **isPlayerCharacter:** A boolean to identify whether the character is the user's character or an enemy character controlled by the AI.
- **Locations:** one-to-one
- **Items:** one-to-many
- **Stats:** one-to-one.

### Locations

- **Location ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of the location.
- **Description:** A description of the location.
- **parentLocationId:** Used to represent hierarchical locations (e.g. a room inside a building).
- **Characters:** one-to-many.

### Items

- **Item ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of item.
- **Type:** Type of item (e.g., weapon, armor, potion, other).
- **Ability:** Ability of item if applicable. Grants the user an ability, or does something special when used.
- **Stat:** A number that has different meaning depending on the item type. For example, damage if weapon, health added if armor, or health healed if health potion.

### NPCs

- **NPC ID:** Auto-incrementing integer for unique identification.
- **Name:** Name of NPC.
- **Description:** Description of NPC.
- **Personality:** Personality of NPC, important for the AI to maintain consistent behavior. Stored as a string.
- **Location:** one-to-one.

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
