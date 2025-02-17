# **Low Level Design**

## 1. Introduction

## 2. System Overview

## 3. Architecture Design

## 4. Modules and Components (Internal Interfaces)

## 5. Data Design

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
  timeStamp     String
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

```

## 6. Integration Points (External Interfaces) - 02/15/2025. HG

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

## 7. User Interfaces (UI) Design Overview

## 8. Input and Output (I/O)

## 9. Security and Privacy

## 10. Testing Strategy

## 11. Risks and Mitigations
