# **Low Level Design**

## 1. Introduction

## 2. System Overview

## 3. Architecture Design

## 4. Modules and Components (Internal Interfaces)

## 5. Data Design

Prisma is being used as our ORM, these models would be put into <code>schema.prisma</code>

```prisma
model User {
  id          Int         @id @defult(autoincrement())
  username    String
  email       String
  password    String
  createdAt   DateTime
  updatedAt   DateTime
  preferences Json
  campaigns   campaign[]
}

model Campaign {
  id          Int         @id @defult(autoincrement())
  user        User        @relation(fields: [userId], references[id])
  userId      Int
}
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

## **7. User Interfaces (UI) Design Overview**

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

**LastGame** ensures an **engaging and inclusive** experience for all players.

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
- Actions update stats, items, or events dynamically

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



  





## 8. Input and Output (I/O)

## 9. Security and Privacy

## 10. Testing Strategy

## 11. Risks and Mitigations
