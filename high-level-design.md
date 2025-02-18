This document was created with assistance from AI

# **LastGame High-Level Design Document**

This high-level design document serves as a design outline for our groundbreaking game codenamed LastGame. It will be used by developers during the development process to keep the bigger picture in mind. It will also be used by stakeholders to have a reference point in the progress of development.

## Outline

**Introduction**

**System Overview**

**Architecture**

- Platform
- Technologies

**User Interface**

- Branding
- Flow of data

**Components**

- Interactions between front-end and backend
- Pieces of the project that can be worked on concurrently

**Internal Interfaces**

**External Interfaces**

**Data design**

## Introduction

Purpose : This document exists to provide a reference for devs working currently on the LastGame app to ensure that the backend and frontend development teams can work independently of each other and still have code that will work together to form the final project.

Scope: This document encompasses all parts of development, more focused on the "why" currently instead of the "how".

Audience: Developers and stakeholders, to ensure development is going in the right direction and everyone is on the same page

## System Overview

**Problem Statement**
In the plethora of video games available on the market today, most have the distinction of a "genre". We want a game that fills all our wildest dreams and isn't defined by the strict confines of a genre.

**Proposed Solution**
LastGame is an AI-driven Dungeon Master that will dynamically generate game content. It will have the ability to manage game mechancis and respond to player actions in real-time.

**Hardware Platform**
LastGame is designed to be accessible to a vast number of users. Our goal is to create a software that satisfies the itch of having a game that captures any genre you would like. This section will outline the hardware platforms LastGame **could** be built on:

**Laptop/Desktop**

- Website:
  - LastGame's target hardware will be a website application. Making LastGame playable from a website makes it accessible to the most users as possible. It allows for us to keep all of our potential design/feature implementations while making it easily accessible through any browser. LastGame will only be playable through a website. Laptop/desktop access will be limited to the website only, not an app, to avoid over-scoping. - A website is prioritized over any other platform as we believe it fits the client's needs best.
    **Touchscreen Laptop**:
- Although the web application should still work on a touchscreen laptop, their dimensions/specifications will not be fully considered in the initial development phase; specifically their touchscreen properties. The prioritization will remain with every other laptop/desktop device.

## Architecture Design

### Overview

- This will be a client-server architecture where the application is ran on a website client powered by React, It will communicate with our Express.js server to retrieve and send information, then display that data to the user in an interactive D&D-themed interface. The server will handle data processing, game logic, and database interactions.

### Technology Stack

Technologies and frameworks used (languages, databases, servers).

- React (Frontend):

  - React was chosen for its vast capabilites for frontend development.
  - Chosen for it's integration and flexibility for a lightweight client-server integration
  - React's hot reload feature offers much more flexibility to front end devs as they can see changes in real time, leading to faster and more flexible front end development.

- Express.js (Backend):

  - Chosen for lightweight nature and flexibility
  - Allows learning and using TypeScript efficiently

- tRPC (API framework):
  - Chosen for its seamless compatibility with TypeScript
  - Provides end-to-end type safety between frontend and backend

Artifical Intelligence (AI/LLM)

- **Google Gemini 2.0** will be the AI model used. We chose this because it:
  - is highly adaptable and capable of generating dynamic game content
  - can process natural language effectively to create immersive storytelling
  - can adjust difficulty and mechanics dynamically
  - reduces the need for pre-scripted content
- Some potential downsides of Gemini are the following:
  - Cost (albeit very low)
  - Sometimes generates inconsistent narratives
  - May struggle with maintaining long-term story coherence
  - Dependence on API provider may introduce latency or server disruptions

Event-Driven Communication: Uses WebSockets for real-time interactions

## Modules and Components (Internal Interfaces)

**API Layer (tRPC Endpoints)**
This will be further expanded in the low-level design.

- **Authentication**

  - `/auth/login`
  - `/auth/register`

- **Game Management**
  - `/game/createSession`
  - `/game/updateState`
  - `/game/getSession`
  - `/ai/generateResponse`

**User Management Layer**:

- Handles authorization
- Handles profile preferences.

**Security Layer**:

- Ensure encryption
- Role-based access control
- API rate limiting

**Business Logic / Data Processing Layer**

- Processes player commands
- Manages AI interactions and response generation
- Implements game mechanics (combat, skill checks, inventory management)

**Database Layer**

- **User Data**: Stores user profiles, preferences, and authentication details.
- **Game State**: Stores active sessions, player choices, and AI-generated responses.
- **Caching Layer**: Uses Redis for quick access to frequently accessed game data.

**Middleware**

- **Authentication Middleware**: Ensures only authorized users access protected endpoints.
- **Rate Limiting Middleware**: Prevents API abuse by limiting request frequency.
- **Logging Middleware**: Tracks API usage and errors.

## Integration Points (External Interfaces)

LLM API (Gemini): Processes user input and generates dynamic story elements.

Database: Stores game states, user data, and campaign logs.

Authentication Service: Manages session handling, and authentication.

Content Moderation API: Filters AI-generated content for safety and appropriateness.

## User Interface

### UI/UX Principles

- We aim to keep the web app simple and intuitive to use so we can provide a smooth user expereince
- The design focus will be for a web app. We will have to ensure that the interface is responsive and compatible with the web app interface.
- Design color choices and navigation style will stay consistent for all users, including admin accounts and regular user accounts.
- Navigation will happen between a nav-bar and a prompt section. The nav bar will contain descriptive icons that will persist throughout a users playtime. A user should be able to access all the app's functionality within a click or two.
- An exception to this would obviously be nested help pages

### Accessibility

- Each page will have a screen-reader compatibility option
- There will also be a color contrast option for each page (ie. Light vs. Dark Mode)
- Keyboard shortcuts will display over interactive buttons when hovered over
- The web app must follow the Web Content Accessibility Guidelines (WCAG)

### Mockups

- Color way
  - The color way was specifically chosen to reflect the D&D esque aspect of the game, the colours are meant to be contrasting so users can see it.
  - Hex values:
    - EFBF04
    - 000000
    - CC7722
    - FFD700
    - F5E1BE

![An image of our color pallete.](./images/palette.png "Color pallete.")

### Navigation Flow

As stated before, a user should be able to access all the app's functionality within a click or two. Thus, we will make use of menus to consolidate options and make desired menus and content easy to find.

- Pages:
  - Home page
    - New Game / Create Session
    - Load Game / Continue Session
    - Settings
    - Help
    - Quit / Exit
  - Sign In Page
    - Simple page that has entries for username/password
    - If authentication does not succeed, an error message is displayed and the user is allowed to make another attempt.
    - If authentication does succeed, the user is taken to the home page.
    - Allows users option to create account
  - Create account page
    - Similar to sign-in page: allows user to create username, password, and input email address to make an account instead of sign in.
  - Main Game Screen
    - Displays important stats on the left, i.e. Player Level, Health, Energy, Difficulty, Danger, etc.
    - On the right-hand side it has the AI input along with the caption `Request Guide Assistance`.
    - On top-right of response box is where users can access the help page, the settings page, the inventory page, the stats page, or the quit option.
    - In the middle is where the response is shown to the user, as well as any updates of the stats on the left-hand side or in the small nav-bar in the top of the response box.
      The game is automatically saved at certain intervals to ensure that the user does not lose too much progress if the user is disconnected from the server for any reason.
  - Stats page
    - Simple hover-over navbar page that shows users their stats
  - Inventory page
    - shows users their current gear as well as items within their inventory
  - Loading Screen
    - Will use the die in some nature to signify the loading progress

### UI Mockups

We have made mockups for the following screens:

![account creation / login](./images/create_account.png "Account Creation / Login")
![main landing menu](./images/main_menu.png "Main landing menu")
![gameplay](./images/gameplay.png)

**two possible menus during gameplay**:
![first Side Menu concept](./images/menu_items_1.png "First Side Menu concept")
![second Side Menu concept](./images/menu_items_2.png "Second Side Menu concept")

## Inputs and Outputs

### Input Sources

- **User Inputs**: Player commands, character creation, dice rolls, choices during the campaign.
- **AI Processing**: AI Dungeon Master generates resposnes, NPC dialogue, and world interactions/generations
- **System Events** : Authentication requests and game state updates
- **External Services**: AI model API calls, database queries, caching operations, and authentication verification

### Output Destinations

- **Client UI**: React frontend displaying game states, AI responses, animations, and interactive UI elements such as player stats, inventory, settings, help, and exit options.
- **AI Module**: Processes user input and generates responses.
- **Database**: Saves player choices, game progress, and authentication details.
- **Logging System**: Captures API requests, errors, and analytics for debugging and monitoring.

## Input and Output per System Component

### API Layer (tRPC Endpoints)

| Endpoint               | Input                                  | Output                                             |
| ---------------------- | -------------------------------------- | -------------------------------------------------- |
| `/auth/login`          | Username, password                     | Success/failure response with token                |
| `/auth/register`       | Username, password, email              | Success/failure response with token                |
| `/game/createSession`  | Player ID, campaign settings           | Session ID, initial game state                     |
| `/game/updateState`    | Player action (move, attack, interact) | Updated game state, AI-generated response          |
| `/game/getSession`     | Session ID                             | Current game state, player stats                   |
| `/ai/generateResponse` | Player input (text commands)           | AI-generated text, NPC dialogue, event description |

### Business Logic Layer

| Process              | Input                      | Output                               |
| -------------------- | -------------------------- | ------------------------------------ |
| Player Commands      | Move, attack, interact     | AI response, game state update       |
| AI Processing        | Player input, game state   | AI-generated dialogue, enemy actions |
| Combat Mechanics     | Player attack, AI response | Dice roll result, damage calculation |
| Inventory Management | Item use                   | Updated inventory, trade validation  |

### Database Layer

| Data Type  | Input                            | Output                               |
| ---------- | -------------------------------- | ------------------------------------ |
| User Data  | Account creation, login requests | User profile, authentication status  |
| Game State | Player actions, AI responses     | Updated session state, event history |

### Middleware

| Middleware Type | Input                  | Output                              |
| --------------- | ---------------------- | ----------------------------------- |
| Authentication  | API request with token | Valid/invalid authentication status |
| Rate Limiting   | API request frequency  | Allowed/rejected request status     |
| Logging         | API requests, errors   | Logs for debugging and monitoring   |

## Data Flow and Interaction

### Security Considerations

- **OS Security**: API endpoints secured with authentication tokens and permission checks.
- **Application Security**: Input validation to prevent SQL injection, XSS, and unauthorized actions.
- **Network Security**: SSL encryption for all client-server communications.
- **Data Security**: Password hashing, role-based access control for database queries.
- **Hardware Security**: Server redundancy and failover mechanisms for high availability.

### Expected Data Volumes

- **Single-Player Sessions**:

  - Average session length: 1–3 hours
  - Input rate: ~5–15 commands per minute
  - AI response size: ~100–500 characters per response

- **Database Load**:
  - Authentication checks: Frequent but lightweight
  - Game state saves: Periodic, every few minutes
  - Cached queries: High frequency for active sessions

## Risk Management & Future Maintenance

### Identified Risks

| Risk                 | Potential Issue                                      | Mitigation                                  |
| -------------------- | ---------------------------------------------------- | ------------------------------------------- |
| AI Response Latency  | AI model takes too long to generate responses        | Optimize model execution, implement caching |
| Database Bottlenecks | High-frequency reads/writes slowing down performance | Implement Redis caching, optimize queries   |
| API Abuse            | High request frequency from malicious users          | Implement rate limiting, IP blocking        |

### Long-Term Maintenance

- **Modular Design**: Independent components allow easier updates.
- **Scalability**: Server resources dynamically allocated based on demand.
- **Automated Testing**: Regular stress testing to identify bottlenecks.
- **Version Control**: Clear branching strategy for feature releases.

## Data Design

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
- **Events:** one-to-many.
- **Characters:** one-to-many.
- **Locations:** one-to-many.
- **Items:** one-to-many.
- **Created At:** Stores date when record was first created. Automatically populated when data is created.
- **Updated At:** Stored date when record was last changed. Automatically updated when data is modified.

### Events

When an event of notable significance happens, a description of the event is saved. When a campaign is loaded, all events are fed to the AI to get it up to speed on what is happening and has happened in the campaign. This way of storing information allows for us to archive old events in case the context window is getting bigger than what our AI allows.

- **Event ID:** Auto-incrementing integer for unique identification.
- **Time Stamp:** Stores date of event.
- **Description:** Description of what event occurred.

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
- **NPCs:** one-to-many.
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

## Security and Privacy

### Authentication and Authorization

- Passport.js will be used for authentication, supporting session-based and JWT authentication methods.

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

## Testing Strategy

**LastGame** will adopt a "test-as-you-go" approach during software production to ensure quality and functionality throughout development. This strategy will include both Unit Testing and Manual Testing, with detailed documentation for transparency and collaboration.

### Unit Testing

Unit tests will provide an automated way to validate individual components, reducing the need for repetitive manual testing. These tests will be created during the development process to ensure each feature or module works as expected before moving on to the next phase

**Objective**: Ensures individual components as intended.
**Scope**:

- Authentication workflows (Passport.js) -  Verify login/logout functionality, token expiration, and proper handling of invalid credentials.

- Database operations (Prisma + PostgreSQL) - Validate schema integrity, database queries, and data consistency.

- AI Request Handling (Axios + Gemini) - Test response formats, timeouts, and error handling for AI-generated content.

- API Endpoint Testing (tRPC + Express.js) - Ensure input validation, proper error responses, and endpoint reliability.

**Reason for Unit Test**:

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

## Risks and Mitigations

### Using an LLM

There are some concerns and risks that come with using a powerful LLM with this project.

First, there is risk that the user could try and maliciously use the LLM (ie with prompt injections) to do unintended things with our game, such as: see data about other players or manipulate game history and systems. We will implement basic input validation to ensure that input is as we expect. No code, no requests for user data, and so on.

Second, a malicious user could try and overload the LLM with a high number of requests, leading to system overload, errors, and even simply high costs on our end. We will be implementing rate limiting and limits on how often the user can make requests to the LLM to mitigate this risk.

Third, and most importantly, LLMs have a risk of what is called "hallucination". This can happen when an LLM loses context and outputs things that are not in continuity with 1) what the LLM has previously produced or 2) what the user has explicitly requested. We expect this to be one of our major challenged with this project: ensuring that the LLM stays on track with the story and univserse while creating new content for the users.
In order to mitigate this, we are going to validate the output of the LLM to ensure that it only uses items, characters, locales, and any other objects that have already been established as being in-universe. We will be able to make that comparison because those things, once created/stated by the LLM and validated, are saved in the database. If the output does not align with that purpose, then another request will be made.

### Storing User Data

There are also concerns about what kind of (potentially sensitive) data what user could input to the LLM. While we are not saving user inputs, we are saving the LLM's responses to that input as it pertains to changing game state, location, characters, and so on, which may include that potentially sensitive data. We may want to consider encrypting or in some way more securely storing LLM responses. Then, in the event of a data breach, those responses will not be as easily accessible by an attacker.
