# **Low Level Design**

## 1. Introduction

Welcome to the Low Level Design document for LastGame, an AI-driven Dungeon Master. This document provides a detailed description of the system's frontend architecture, component structure, page implementations, user interface considerations, and sprint breakdown for the initial development phase. This document aims to keep developers, designers, and stakeholders aligned during the development process.

## 2. Development Plan

### Sprint Summaries

- Sprint 1
    - Focus: Core page structure and basic functionality, including the flow of data between frontend and backend systems
    - Key Deliverables: Home Page, Sign In Page, Create Account Page
- Sprint 2
    - Focus: Gameplay UI and basic game state management
    - Key Deliverables: Main Game Screen, basic stat display, AI response integration
    - Finish any remaining must-have features not completed in previous sprint
- Sprint 3
    - Focus: Enhancements and secondary pages
    - Key Deliverables: Stats Page, Inventory Page, Loading Screen
    - Frontend visual polish and performance enhancements

### Sprint 1: Core Pages

#### Frontend Team:

- Create These Pages:
    - Home Page:
        - Implement React component with buttons for:
            - New Game / Create Session
            - Load Game / Continue Session
            - Settings
            - Help
            - Quit / Exit
        - Basic styling and layout
        - Set up React Router links
    - Sign In Page:
        - Implement form with username and password inputs
        - Error message display on failed authentication
        - Link to Create Account Page
        - Basic form validation
    - Create Account Page:
        - integrate Google Oauth services
  
#### Backend Team:

- API Integration
    - Implement `/auth/login` endpoint
    - Implement `/auth/register` endpoint
    - Ensure proper authentication and session management
- Focus: Implement persistent navigation bar throughout all pages for ease of navigation

### Sprint 2: Gameplay and AI Integration

#### Frontend Team:

- Create Main Game Screen:
    - Implement React component with the following sections:
        - Left Panel: Important stats (Player Level, Health, Energy, etc.)
        - Right Panel: AI input/response area with "Request Guide Assistance" caption
        - Top-Right: Access to Help, Settings, Inventory, Stats, and Quit options
        - Middle: AI-generated response display
        - Automatic save mechanism
    - Integrate AI response display

#### Backend Team:

- API Integration:
    - Implement `/game/updateState` endpoint to handle player actions and AI responses
    - Integrate game state updates in React components
- Focus: Basic game state management
- Have AI response checked and unable to hallucinate

### Sprint 3: Enhancements and Secondary Pages

#### Frontend Team:

- Create Stats Page:
    - Simple hover-over navbar page that shows users their stats
- Create Inventory Page:
    - Shows users their current gear as well as inventory they have
- Create Loading Screen:
    - some fun art (dice? nature scene?) to represent loading progress

#### Backend Team:
- AI
  - Continue touching up AI prompts, cleaning up output and input
  - Ensure the AI does what user expects from input

### Frontend (React with TypeScript)
#### Component Structure:
- Functional components using React Hooks
- TypeScript interfaces for prop types and state

#### State Management:
- React Context API for global state
- useState for local component state

#### Routing:
- Mainly processed through React Router
- Allows for ease of redirecting users to endpoints within existing React architecture

#### API Integration:
- tRPC client helps to ensure type safety
- Increases ease of communicating data between front and back end by working with APIs


### Backend (Express.js with TypeScript)
#### Server Setup:
- Express application with TypeScript
- Middleware for parsing requests, CORS, etc.

#### Route Handlers:
- Express routes organized by feature
- TypeScript interfaces for request and response objects

#### Error Handling:
- Custom error middleware for consistent error responses given by either server or AI 

#### Database Integration:
- TypeScript interfaces for data models
- Async/await for database operations

### API Layer (tRPC)
#### Procedure Definitions:
- Define type-safe procedures using tRPC router
- Input validation using Zod schemas

#### Integration with Express:
- Mount tRPC middleware on Express app

#### Client-Side Integration:
- Generate type-safe hooks for React components
- Development Workflow
  
#### TypeScript Configuration:
- Strict mode enabled to ensure type consistency throughout the project
- Path aliases for cleaner imports to ensure higher code quality

#### Build Process:
- Separate tsconfig.json for frontend and backend to fulfill each project portion's unique needs.
- Use of environment variables for configuration

#### Development Server:
- Concurrent running of frontend and backend servers

## 3. Architecture Design

![Architecture Diagram](./images/architecture_diagram.png)

The architecture of the project is designed to facilitate seamless interaction between the client and server components, utilizing modern technologies for efficient data handling and authentication.

### **Client**

  -[**React**](https://react.dev/): The frontend is built using React, providing a dynamic and responsive user interface. We have chosen React due to its extensive ecosystem, active community, and wide range of libraries and tools available. This allows for a more efficient development process and a great user experience.

### **Server**

  - [**Express Server**](https://expressjs.com/): Acts as the backend server, handling requests from the React client. It routes these requests to appropriate services such as tRPC procedures and authentication handlers. Chosen for its minimal overhead, extensive middleware ecosystem (3000+ modules), and proven scalability in production environments (handles 30k+ RPS in benchmark tests). We chose Express due to its flexibility, large community, extensive middleware support, and its ability to handle a high volume of requests efficiently, which simplifies the development of robust APIs and allows for better scalability.

  - [**tRPC Procedures**](https://trpc.io/): These are used to define and handle remote procedure calls, allowing the client to interact with the server in a type-safe manner. Selected for end-to-end TypeScript safety (100% typed APIs), 60% reduction in API boilerplate, and seamless React integration through hooks. tRPC communicates with external services like Google Gemini and the Postgres SQL database for additional functionalities.

  - [**PassportJS Auth Handler**](https://www.passportjs.org/): Manages user authentication using PassportJS, integrating with Google OAuth and password login to provide secure login options. Chosen for its modular strategy architecture and robust session management capabilities. PassportJS was chosen for its comprehensive support for various authentication strategies, ease of integration with Express, and its modular design that allows us to implement authentication logic cleanly and securely.

  - [**Postgres SQL**](https://www.postgresql.org/): Serves as the database, storing and managing application data. Selected for its ACID compliance, JSONB support, and mature replication capabilities. It interacts with both the tRPC procedures and the authentication handler to ensure data consistency and security. We opted for PostgreSQL due to its reliability, ACID compliance, advanced feature set (e.g., JSON support, full-text search), and its open-source nature, making it a cost-effective and powerful choice for data storage.

  - [**Google OAuth**](https://developers.google.com/identity/sign-in/web/sign-in): Provides OAuth authentication, enabling users to log in using their Google accounts. Chosen to leverage Google's security infrastructure and reduce credential management overhead, and providing a seamless login experience for users.

  - [**Google Gemini**](https://ai.google.dev/gemini-api/docs): AI service integrated via tRPC procedures for generating dynamic content. Selected for its state-of-the-art NLP capabilities and enterprise-grade SLA. Google Gemini was chosen for its advanced AI capabilities, allowing us to generate dynamic and engaging content, enhancing user interaction and providing intelligent features within our application.


We chose a modular TypeScript-based stack with Prisma for streamlined database management, tRPC for type-safe endpoints, and PassportJS for flexible authentication. Each component is deliberately decoupled to allow incremental upgrades over time, ensuring that the system remains maintainable and scalable as requirements evolve.

## 4. Data Design

Prisma is being used as our ORM, it will communicate with our PostgreSQL database.
These models would be put into <code>schema.prisma</code>.

```prisma
model User {
  id            Int         @id @defult(autoincrement())
  username      String
  email         String
  password      String
  createdAt     DateTime
  updatedAt     DateTime
  preferences   Json
  campaigns     Campaign[]
}
```

```prisma
model Campaign {
  id            Int         @id @defult(autoincrement())
  name          String
  createdAt     DateTime
  updatedAt     DateTime
  user          User        @relation(fields: [userId], references[id])
  userId        Int
  events        Event[]
  characters    Character[]
  locations     Location[]
  items         Item[]
}
```

```prisma
model Event {
  id            Int         @id @defult(autoincrement())
  timeStamp     DateTime
  description   String
  campaign      Campaign    @relation(fields: [campaignId], references[id])
  campaignId    Int
}
```

```prisma
model Character {
  id            Int         @id @defult(autoincrement())
  name          String
  isPlayer      Boolean
  createdAt     DateTime
  updatedAt     DateTime
  location      Location    @relation(fields: [locationId], references[id])
  locationId    Int
  items         Item[]
  stats         Stats       @relation(fields: [statsId], references[id])
  statsId       Int         @unique
}
```

```prisma
model Location {
  id            Int         @id @defult(autoincrement())
  name          String
  description   String
  createdAt     DateTime
  updatedAt     DateTime
  parentLocation Location//unsure how to do model relationships to themselves
  characters    Character[]
  npcs          NPCs[]
}
```

```prisma
model Item {
  id            Int         @id @defult(autoincrement())
  name          String
  type          String
  ability       String
  stat          Int
  createdAt     DateTime
  updatedAt     DateTime
  campaign      Campaign    @relation(fields: [campaignId], references[id])
  campaignId    Int
  character     Character   @relation(fields: [characterId], references[id])
  characterId   Int
}
```

```prisma
model NPCs {
  id            Int         @id @defult(autoincrement())
  name          String
  description   String
  personality   String
  createdAt     DateTime
  updatedAt     DateTime
  location      Location    @relation(fields: [locationId], references[id])
  locationId    Int
}
```

```prisma
model Stats {
  id            Int         @id @defult(autoincrement())
  hp            Int
  xp            Int
  level         Int
  Strength      Int
  Dexterity     Int
  Constitution  Int
  Intelligence  Int
  Wisdom        Int
  Charisma      Int
  createdAt     DateTime
  updatedAt     DateTime
  character     Character?
}
```

## 5. Integration Points (External Interfaces)

**Purpose:** Processes user input and generates dynamic story elements, NPC interactions, and game events.

**Integration Method:** REST API

**Endpoints Used:**

- `/generateResponse` - Sends user commands and game context; receives AI-generated responses.

**Security Considerations:**

- API key authentication
- Rate limiting to prevent abuse
- Input validation to prevent injection attacks

**Failure Handling:**

- Implement retries for failed requests
- Fallback responses for unresponsive AI

**Database**  (PostgreSQL with Prisma ORM)
**Purpose:** Stores user data, game states, campaign history, and AI-generated content.

**Integration Method:** Prisma ORM with PostgreSQL

**Data Stored:**

- User authentication and profile data
- Active and archived campaign details
- Character stats, inventory, and NPC information
- AI-generated story events

**Security Considerations:**

- AES-256 encryption for sensitive data
- Hashing (bcrypt) for passwords
- Role-based access control

**Failure Handling:**

- Database connection pooling for reliability
- Auto-retries on failed queries

**Authentication Service (Passport.js with JWT & Session-Based Authentication)**
**Purpose:** Manages user login, session persistence, and role-based access control.

**Integration Method:** Express middleware using Passport.js

**Endpoints Used:**

- `/auth/login` - Authenticates user credentials, issues JWT or session token.
- `/auth/register` - Handles user account creation and encryption of credentials.
- `/auth/logout` - Revokes session token.

**Security Considerations:**

- Multi-factor authentication (for admin users)
- JWT expiration and session invalidation
- Rate limiting to prevent brute-force attacks

**Failure Handling:**

- Graceful session expiration and refresh
- Automatic logout after inactivity timeout

**Content Moderation API**
**Purpose:** Ensures AI-generated responses are appropriate and adhere to content guidelines.

**Integration Method:** Custom moderation with TypeScript

**Endpoints Used:**

- `/moderateText` - Analyzes AI-generated content and flags inappropriate responses.

**Security Considerations:**

- API request throttling to avoid excess cost
- Logging flagged content for review

**Failure Handling:**

- Default filtering based on internal rules if the API fails
- User-reported content mechanism

**WebSocket Communication (Real-time Events & Multiplayer Support)**
**Purpose:** Enables real-time interactions such as dice rolls, combat actions, and AI responses.

**Integration Method:** WebSocket protocol using Socket.IO

**Events Handled:**

- `playerAction` - Transmits player commands
- `aiResponse` - Sends AI-generated replies to the frontend
- `gameUpdate` - Notifies players of world changes

**Security Considerations:**

- Token-based authentication for WebSocket connections
- Limited event listeners to prevent spam

**Failure Handling:**

- Auto-reconnect on disconnect
- Local event caching for queued actions

**Expected Data Flow**

1. **User Input** → Sent via frontend (React) to Express server.
2. **Authentication Check** → User verified via Passport.js.
3. **Game Action** → Processed by backend logic(TS) and stored in PostgreSQL.
4. **AI Processing** → User input sent to Google Gemini API, response moderated.
5. **Response Displayed** → AI-generated response delivered via WebSocket.
6. **Game State Update** → Changes logged in database and UI refreshed.

## 6. User Interfaces (UI) Design Overview

### **Accessibility and Usability**

The **LastGame** web app is designed to be simple and intuitive, ensuring a **smooth user experience**. We adhere to the **Web Content Accessibility Guidelines (WCAG)** to make the game inclusive for all users. 

Each page includes **screen reader support** for audio feedback, helping visually impaired users. Additionally, we implement **tab-controlled navigation**, allowing users to move through the interface **without relying on a mouse**. 

The **color palette** was carefully chosen to align with the **D&D aesthetic** while maintaining **high contrast for readability**.

### **Usability Features**
- **Intuitive Navigation** – Every key function (New Game, Inventory, Stats, Help) is accessible within **one or two clicks**.
- **Visual Hierarchy** – Important data (e.g., health, energy, character stats) is placed in **easily scannable locations**.
- **Quick Access Buttons** – The **top-right menu** provides seamless access to Help, Settings, Inventory, and Quitting.

### **Accessibility Features**
- **Color Contrast** – Health, energy, and interactive elements use **high-contrast colors** to improve differentiation.
- **Text Readability** – The game uses **clear, large fonts** to accommodate users with visual impairments.
- **Keyboard & Mouse Support** – Users can **navigate menus efficiently** using both input methods.
- **Minimal Clicks for Core Actions** – Designed to **reduce cognitive load**, allowing users to focus on gameplay.
- **Text Alternatives / Screen Reader Accessible** - For any non-text content (images, small icon graphics), we will have text alternatives, such as image alt text and ARIA text (aria-describedBy, aria-label, etc.)

**LastGame** ensures an **engaging and inclusive** experience for all players. Any accessibility settings are saved when changed, and loaded when the user exits and enters a new session.


### User Flow for Key Interactions
**Sign-In & Account Creation**

- User **enters username and password** on the **Sign-In** Page.
- If successful, they are redirected to the **Main Menu** page.
  - Authentication is done via `getUserByGoogleId(googleId:int)`, using PassportJS Auth Handler and Google OAuth.
- If they don't have an account, they can navigate to the **Sign-Up** page, where they create an account 
  - Done via `createUser(name : string, email : string, googleId: int): User`


**Starting/Continuing a Campaign**

- From the Main Menu, user chooses:
  - New Game(`createCampaign(name:string, description: string, userId, int):Campaign`) - where a new campaign is initalized
  - Load Game (`getCampaignById(id:int):void`) - retrieves an existing campaign
- The system loads relevant Character, Stats, and Location data.
- The user enters the Main Game Screen 

**Playing LastGame**

- The user interacts with the game world via:
  - Stats Panel(left-side) to monitor progress (`getStatById(id : int): Stat`)
  - AI Input Box (right-side) for in-game assistance (`getNPCsByLocation(locationId:int)NPC[]`)
  - Game Display Panel where story progression unfolds (`getEventsByCampaignId(campaignId:int):Event[]`)
- The player's actions dynamically update stats, items, or events

**Inventory and Equipment**
- User access inventory via the top-right drawer icon
- They can:
  - Equip/Unequip gear (`updateCharacter(id:int, name: string, description: string, isPlayerCharacter: boolean, location:Id : int): Character`)
  - Use consumable items (`updateStat(id:int, health:int, experience: int, level: int, strength: int, dexterity: int, constitution: int, intelligence: int, wisdom: int, charisma: int, characterId: int, itemId: int): Stat`)
  - Check all collect items (`getItemsByCampaign(campaignId: int): Item[]`)
- Changes persist when they return to gameplay

**Checking Stats**
- The user opens the Stats Page
- It displays
  - Health & Energy levels
  - Core attributes (Dexterity, Strength, etc.)
- If leveling up or using items, stats update dynamically through `updateStat(id:int, health:int, experience: int, level: int, strength: int, dexterity: int, constitution: int, intelligence: int, wisdom: int, charisma: int, characterId: int, itemId: int): Stat`.

**Exiting & Auto-Saving**
- The game automatically saves at intervals 
- The user can:
  - Access Settings to adjust preferences via gear icon
  - Quit via the menu, ensuring the last save is retained

### Navigation Principles
- We will have React components that use minimal props, are well-divided by functionality, and have clear + semantic naming.
- The different pages will be responsive to differing screen sizes, using media queries, CSS Grid, and Flexbox.
- The aesthetic style of the pages will be consistent. 
    - Tailwind CSS will help us keep palletes and icons consistient throughout the game's pages.
    - We will make components dynamic and reuseable.
- We want a nav bar element that is consistient throughout all game pages, so navigation is intuitive.
- We also are aiming for all functionality to be reachable in 3 clicks or less.

## 7. UML Diagrams

![UML Diagram](./images/UML_diagram.png)

## 8. Security and Privacy
The LastGame app prioritizes user security and fair play. The core security challenges include unauthorized access to user accounts (mitigated via Passport.js and potential OAuth integration), manipulation of game data leading to cheating, potential abuse of social features, and risks related to handling user data and game integrity. Data security measures is a core principle to LastGame to prevent breaches. These risks are addressed through a layered approach, incorporating strong authentication practices, input validation, content moderation, cheat detection mechanisms, and ongoing monitoring and logging of security events.

### 9.1 Authentication and Authorization
This section was written with help from ai.
#### 9.1.1 Authentication Framework
* Library: Passport.js (session-based and JWT authentication)

* **Sessions**: Use sessions for core game interactions (character management, game state updates, real time interactions). Store sessions data in PostgreSQL.

* **JWTs**: Use JWTs for less sensitive API endpoints or microservices communication.

* Middleware Used:
    * **express-session** for session management (core game interactions).
    * **passport.session()** for deserializing user sessions
    * **passport.authenticate()** for protected routes

* Authentication Strategy Decision:

    * Sessions (express-session): Use for core game interactions requiring real-time state, high security, and frequent server interaction. Examples include:

        * Character management (creation, modification)

        * Game state updates (player actions, AI decisions, world changes)

        * Real-time interactions (chat, combat)

        * Anything where immediate session invalidation is needed.

        * When a request needs to have its origin remembered.

    * JWT (JSON Web Tokens): Use for stateless authentication in specific API endpoints or microservices communication where real-time session state is not critical, and the request doesn't require the origin. Examples include:

        * Read-only API endpoints that retrieve public game data (e.g., leaderboards, game rules).

        * Communication between backend microservices where a shared secret can be used to verify the token.

* Token Format: JWT (for less sensitive API endpoints or microservice communication)

    * Header: Algorithm (HS256), Token Type (JWT)

    * Payload: User ID, Role, Expiration Time, Issue time

    * Signature: HMACSHA256 (Base64-encoded secret key)

* JWT Management:

    * Secret key stored in environment variables

    * Key rotation every 30 days

    * Refresh token mechanism for long-term sessions.

        * Store refresh tokens in the database, associated with the user.

        * Implement a revocation mechanism for refresh tokens (e.g., on logout or password reset).

* JWT Revocation: Implement a JWT revocation mechanism (e.g., blacklisting or using a short TTL for JWTs and relying heavily on refresh tokens).

#### 9.1.2 Session Management
* **Session Storage**:
    * **Production**: PostgreSQL session store via connect-pg-simple
    * **Development**: In-memory session store (non-persistent)

* Session Expiry:
    * User sessions: 30 minutes of inactivity
    * Admin sessions: 15 minutes of inactivity

#### 9.1.3 Role-Based Access Control (RBAC) 

| Role   | Permission                                                          |
|--------|---------------------------------------------------------------------|
| Player | Can create/join games, manage characters, view AI-generated content |  
| Admin  | Can manage users, moderate AI responses, configure game settings    | 
| System | Has access to logging and monitoring APIs                           |

#### 9.1.4 Error Handling and Logging
* Implement centralized error handling middleware
* Log authentication events:
    * Successful logins
    * Failed login attempts
    * Password resets
    * MFA events
* Use structured logging format (JSON) for easy parsing
* Implement alerts for suspicious activities:
    * Multiple failed login attempts
    * Unusual login patterns
    * Repeated MFA failures

#### 9.1.6 Security Headers
Implement security headers using helmet middleware:
* Strict-Transport-Security
* X-Frame-Options
* X-XSS-Protection
* Content-Security-Policy

### 9.2 Data Encryption
#### 9.2.2 Encryption at Rest
* **Sensitive Data**: Emails, passwords, session Data
    * These types of data are considered sensitive because they can be used to indentify individuals or gain unauthorized access to user accounts. Protecting them is essential for maintaining user privacy and preventing security breaches.

* **Encryption Method**: 
    * **PostgreSQL Encryption**: AES-256 for sensitive fields (Advanced Encryption Standard with a 256-bit key) is chosen for encrypting sensitive fields in PostgreSQL for several reasons:

        1. **Strong security**: AES-256 is considred one of the most secure encryption algorithms available. It has not been broken and is resistent to all known practical attacks.
        2. **Industry Standard**: AES is widely adopted and recommended by security experts and government agenices worldwide.

        3. **Performance**: AES-256 offers a good balance between security and performance, making it suitable for database operations.

        4. **Compliance**: Many data protection regulations, such as GDPR and HIPAA, require the use of strong encryption methods like AES-256.

    * **Password Hashing**: bcrypt with a salt factor of 10
        * Context:
            1. Algorithm: bcrypt
            2. Salt Factor: 10 (2^10 = 1,024 rounds of key expansion)
        * Reasons for factor 10:
            * Balances security and performance for a game environment
            * Provides adequate protection against common attacks
            * Allows for better scalability and responsiveness in game scenarios
            * Suitable for the limited sensitive data stored (emails, passwords, session data).

        * Reasons why to not go below salt factor of 10:
            * Inadequate protection

#### 9.2.2 Encryption in Transits 
##### TLS 1.3 Encryption
TLS 1.3 is implemented for all API communication, providing enhanced security and performance:
* Faster handshake: Reduces latency by requiring fewer round-trips to establish a connection.
* Improved security: Elimiates obsolete cryptographic algorithms and enhances protection against known vulnerabilities.
* Perfected Forward Secrecy (PFS): Mandatory in TLS 1.3, ensuring past communications remain secure even if the server's private key is compromised.

##### HSTS (HTTP Strict Transport Security)
HSTS is enabled to prevent downgrade attacks and enhance security:
*Forces browsers to use HTTPS: Automatically upgrades HTTP requests to HTTPS6.
* Protects against man-in-the-middle attacks: Prevents attackers from intercepting and modifying traffic2.
* Implemented via HTTP header: Adds "Strict-Transport-Security" header to responses8.
* Configurable max-age: Specifies how long browsers should remember to use HTTPS only8.

By implementing both TLS 1.3 and HSTS, the system ensures robust encryption in transit, protecting against various security threats and providing a secure communication channel for API interactions.

### 9.3 Compliance and Privacy Policies
#### GDPR Compliance
##### Data Deletion Requests
Users can request data deletion through the /user/deleteAccount. This process adheres to GDPR requirements by:
* Erasing personal data without undue delay, typically within one month of the request
* Deleting all associated data, including emails, passwords, and session data
* Ensuring the deletion process is applied across all data storage layers, including raw and processed data in the data lake

##### Consent for AI Interactions
Explicit consent is required for AI interactions involving personal data. This aligns with GDPR's emphasis on active consent, ensuring users have control over their data usage.

#### OWASP Top 10 Mitigation
- Pay attention to the OSWASP top 10: <https://owasp.org/www-project-top-ten/>
##### SQL Injection Prevention
The use of Prisma ORM for database interactions provides built-in protection against SQL injection attacks by automatically sanitizing queries.

##### XSS Prevention
Helmet middleware is implemented to set secure headers, mitigating the risk of Cross-Site Scripting (XSS) attacks.

##### CSRF Protection
CSRF middleware (csurf) is applied to POST requests, protecting against Cross-Site Request Forgery attacks by validating request origins.

These measures collectively address several key OWASP Top 10 security risks, enhancing the overall security posture of the application.

### 9.4 Rate Limiting and API Security
#### Rate Limiting
Rate limiting is implemented using the express-rate-limit middleware to protect the API from abuse and ensure fair usage.

#### Thresholds
* Login Attempts: 5 per minute per IP
* AI Requests: 50 per hour per user

Implementation example:

        typescript
        import rateLimit from 'express-rate-limit';
        import { Express } from 'express';

        const loginLimiter = rateLimit({
          windowMs: 60 * 1000, // 1 minute
          max: 5,
          message: "Too many login attempts, please try again later.",
          standardHeaders: true, // Set `RateLimit-*` headers
          legacyHeaders: false, // Disable the `X-RateLimit-*` headers
        });

        const aiRequestLimiter = rateLimit({
          windowMs: 60 * 60 * 1000, // 1 hour
          max: 50,
          message: "AI request limit reached. Please try again later.",
          standardHeaders: true, // Set `RateLimit-*` headers
          legacyHeaders: false, // Disable the `X-RateLimit-*` headers
        });

        export const useRateLimiters = (app: Express) => {
          app.use("/login", loginLimiter);
          app.use("/ai", aiRequestLimiter);
        };

#### Logging & Monitoring
Structured logging is implemented using winston for log management and morgan for HTTP request logging3.

#### Alerts for Suspicious Activity
Alerts are configured to detect:
* Multiple failed login attempts
* High AI request frequency

Example logging configuration:

        typescript
        import winston from 'winston';
        import morgan from 'morgan';
        import { Express } from 'express';

        const logger = winston.createLogger({
          level: 'info',
          format: winston.format.json(),
          transports: [
            new winston.transports.File({ filename: 'error.log', level: 'error' }),
            new winston.transports.File({ filename: 'combined.log' })
          ]
        });

        export const useMorganWinston = (app: Express) => {
          app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
        };
                
These measures enhance API security by preventing abuse, monitoring usage patterns, and enabling quick response to potential threats.

## 11. Testing Strategy
### Unit Testing
#### Authentication Workflows (Passport.js)
##### Login Functionality

* Test case: Successful login with valid credentials
* Test case: Failed login with invalid username
* Test case: Failed login with invalid password
* Test case: Account lockout after multiple failed attempts

##### Logout Functionality

* Test case: Successful logout and session termination
* Test case: Prevent access to protected routes after logout

##### Token Management

* Test case: JWT token generation and validation
* Test case: Token expiration handling
* Test case: Refresh token mechanism

##### Password Reset

* Test case: Password reset request
* Test case: Password reset token validation
* Test case: Successful password change

#### Database Operations (Prisma + PostgreSQL)
##### Schema Integrity

* Test case: Validate database schema matches Prisma schema
* Test case: Check constraints and relationships

##### CRUD Operations

* Test case: Create new user record
* Test case: Read user data
* Test case: Update user profile
* Test case: Delete user account

##### Data Consistency

* Test case: Ensure referential integrity
* Test case: Validate data types and formats

#### AI Request Handling (Axios + Gemini)
##### API Integration

* Test case: Successful API request to Gemini
* Test case: Handle API rate limiting
* Test case: Proper error handling for API downtime

##### Response Processing

* Test case: Parse and validate AI-generated content
* Test case: Handle unexpected response formats
* Test case: Implement retry mechanism for failed requests

#### API Endpoint Testing (tRPC + Express.js)
##### Input Validation

* Test case: Validate required fields
* Test case: Handle invalid data types
* Test case: Sanitize user inputs

##### Error Handling

* Test case: Return appropriate HTTP status codes
* Test case: Provide meaningful error messages
* Test case: Log errors for debugging

#### Rate Limiting

* Test case: Implement and test rate limiting middleware
* Test case: Verify rate limit headers in responses

### Manual Testing
#### AI-Generated Story Scenarios
##### Content Quality

* Test scenario: Evaluate coherence of generated stories
* Test scenario: Check for appropriate content and tone
* Test scenario: Assess storytelling elements (plot, characters, etc.)

##### User Interaction

* Test scenario: Verify user choices affect story progression

* Test scenario: Test multiple playthroughs for variety

#### UI/UX Responsiveness

##### Accessibility

* Test scenario: Keyboard navigation
* Test scenario: Screen reader compatibility
* Test scenario: Color contrast and text readability

#### Error Handling
##### User Input Errors

* Test scenario: Submit forms with invalid data
* Test scenario: Test boundary conditions (e.g., character limits)

##### System Errors

* Test scenario: Simulate network disconnection
* Test scenario: Test app behavior during server downtime

### Test Documentation
#### Test Case Repository
##### Structure

* Test ID
* Test description
* Test steps
* Expected result
* Actual result
* Pass/Fail status

##### Categorization

* Group tests by feature/module
* Priority levels (Critical, High, Medium, Low)

#### Test Execution Log
##### Tracking

* Date and time of test execution
* Tester name
* Environment details (e.g., browser version, OS)
* Notes on any deviations or observations

##### Reporting

* Summary of test results
* Bugs found and their severity
* Recommendations for fixes or improvements

#### Coverage Analysis
##### Gap Analysis

* Identify untested areas or scenarios
* Prioritize additional test cases needed

## 11. Deployment Plan

We will integrate our project with [**Railway**](https://railway.com/) using **GitLab Pipelines** for a complete **CI/CD** workflow. 


### Code Push to Repository
- **Trigger:** Any push to the **master** (or main) branch automatically starts our **GitLab Pipeline** (defined in `.gitlab-ci.yml`).
- **Branching Model:** Optional feature branches merge into `master` via Pull/Merge Requests, ensuring code is reviewed before release.

### Build & Test Stage
- **Install Dependencies**  
  Runs `npm install` (or `yarn install`) to fetch all required packages for both the frontend and backend.

- **Static Checks / Linting**  
  Executes ESLint/Prettier (or your preferred linter/formatter) to maintain consistent code style.
  
- **TypeScript Compilation**  
  Compiles both **client** and **server** TypeScript projects to confirm there are no type errors.

- **Unit & Integration Tests**  
  Runs the **test suite** (e.g., Jest, Mocha) to verify correct behavior of the logic.

- **Coverage Reporting**  
  Generates code coverage reports (e.g., storing in GitLab CI or using a service like Codecov).

- **Database Migrations**  
  If schema changes are involved, runs `npx prisma migrate deploy` (or equivalent) to synchronize the production schema *before* deployment.

- **Fail Fast**  
  If any step (lint, type-check, or test) fails, the pipeline stops, preventing a broken release from deploying.


### Deployment to Railway
- **Conditional Deployment**  
  Occurs only if all previous stages pass successfully.
- **Environment Variables**  
  Secrets (e.g., `DATABASE_URL`, `JWT_SECRET`, `OAUTH_CLIENT_ID`) are managed via GitLab CI variables or Railway environment config.
- **Deployment Command**  
  - The pipeline uses the **Railway CLI** or custom scripts to push builds to Railway.  
  - Example:
    ```bash
    npm install -g railway
    railway up --env production
    ```
  - Alternatively, you can integrate with **Railway’s Git** functionality if configured.
- **Rollback Strategy**  
  - Railway supports rolling back to a **previous successful** deployment if the new version is faulty.


### Post-Deployment Smoke Tests 
- **Smoke Tests**  
  Run simple checks (e.g., hitting `/health` or `/auth/status`) to confirm the app is functioning correctly in production.
- **Automatic Rollback**  
  If a critical smoke test fails, the pipeline reverts to the last successful build automatically.


### Monitoring & Alerts
- **Logs & Metrics**  
  Use **Railway**’s built-in logging or forward logs to **Datadog**, **Grafana**, or similar tools for in-depth monitoring.
- **Alerts**  
  Configure alerts for high CPU/memory usage, elevated error rates, or slow response times, notifying the team (via Slack, email, or PagerDuty).


### Detailed CI/CD Workflow

```

<details>
<summary>Example .gitlab-ci.yml (Conceptual)</summary>

```yaml
stages:
  - build
  - test
  - security
  - deploy

variables:
  NODE_ENV: "production"
  # Secrets like DB_URL or JWT_SECRET are stored securely via GitLab CI Variables

cache:
  paths:
    - node_modules/

build_job:
  stage: build
  script:
    - npm install
    - npm run build:backend
    - npm run build:frontend
  artifacts:
    paths:
      - dist/
    # Store compiled artifacts for the next stages

test_job:
  stage: test
  script:
    - npm run test:backend
    - npm run test:frontend
    - npx prisma migrate deploy  # Optionally handle database migrations here
  coverage: '/All files.*?(\d+\.\d+)%/'

security_scan:
  stage: security
  script:
    - npx snyk test || true
  # Reports vulnerabilities but doesn’t fail the pipeline

deploy_job:
  stage: deploy
  script:
    - npm install -g railway
    - railway up --env production
  environment:
    name: production
    url: https://<PROJECT_NAME>.railway.app
  only:
    - master

</details>
```

### Environments & Secrets

**Development**
- Use a local or ephemeral DB (e.g., Dockerized Postgres).
- Use in-memory sessions for quick iteration.

**Production**
- Securely inject secrets (DB credentials, JWT keys) via GitLab or Railway environment variables.
- Merge only after code review and passing pipelines.


### Rollback & Versioning

**Automatic Rollbacks**
- If a deployment fails or a smoke test fails, revert to a stable version on Railway.

**Release Tagging**
- Tag releases (e.g., `v1.0.0`) in Git to track exactly which code version is in production.


### Continuous Monitoring

**Logging**
- Keep logs in Railway or centralize them with Winston + Datadog, Splunk, or Elastic Stack.

**Analytics & Performance**
- Connect with solutions like New Relic or Grafana for real-time metrics (throughput, error rates, latencies).

**Alerting**
- Notify the team if error rates spike, memory usage climbs, or any critical threshold is exceeded.


## 12. Performance Considerations

### Potential Bottlenecks

1. **AI Service Calls (Google Gemini)**
   - **CPU/Network Intensity**: AI requests can be computationally expensive and incur network round-trip times.
   - **Mitigation**:
     - **Request Batching**: Group multiple small requests into fewer, larger requests when possible.
     - **Caching**: Cache AI responses for repeated or similar queries to reduce redundant calls.
     - **Rate Limiting**: Already in place to prevent API abuse and control spikes in AI calls.

2. **Database Queries (PostgreSQL)**
   - **I/O Intensity**: Frequent reads/writes from gameplay events, stat updates, and AI logs can cause I/O strain.
   - **Mitigation**:
     - **Indexing Critical Fields**: For example, indexing `createdAt` or `updatedAt` can speed up queries involving time-based lookups.
     - **Connection Pooling**: Ensure efficient database connections. Prisma + PostgreSQL connection pool can handle concurrency.
     - **Sharding or Partitioning** (future consideration): If data volume grows significantly, partition large tables by campaign ID or date.

3. **Real-Time Updates (WebSockets)**
    - **CPU/Memory Usage**: Handling large numbers of simultaneous WebSocket connections can tax server resources (the Express server).
    - **Mitigation**:
      - **Scalable Infrastructure**: Use load-balancing across multiple Express server instances or microservices if concurrency grows.
      - **Event-Driven Architecture**: Offload heavy processing to background workers using message queues (e.g., RabbitMQ, Redis pub/sub).
      - **Session Store Efficiency**: Store session data in a robust layer (e.g., Redis) if high-frequency interactions strain the default session mechanism.

4. **Server-Side Rendering / React**
   - **CPU Usage**: If you adopt SSR for SEO or faster initial loads, rendering complex pages can spike CPU usage.
   - **Mitigation**:
     - **Code Splitting & Lazy Loading**: Reduce payload sizes by loading only necessary components.
     - **Caching / Memoization**: Cache SSR results if the content doesn’t change frequently.

### Monitoring & Scaling

- **Metrics & Alerts**: Use tools like **Prometheus** or **New Relic** to monitor CPU, memory, and I/O usage. Set alerts for threshold breaches.
- **Auto-Scaling Policies**: For cloud deployments (AWS, GCP, etc.), configure auto-scaling based on CPU usage or request load.
- **Load Testing**: Perform load/stress tests with tools like **k6** or **Artillery** to validate throughput and identify bottlenecks early.
