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

## 7. User Interfaces (UI) Design Overview

### Accessibility:

The LastGame web app is designed to be simple and intuitivie to use so we can provide a smooth user experience. We plan to adhere to the 
Web Content Accessibility Guidelines (WCAG). Each page will be equipped with screen readers, allowing for audio feedback for users that have visual impairments. Additionaly, we will have tab-controlled navigation allowing users to easily move through the interface without the reliance of a mouse, ensuring the user experience is more inclusive. The color palette was chosen specifically for the D&D aspect of the game, they were chosen for contrast, ensuring better readability for users.

- Usability Features:
    - Intuitive Navigation: Every key function (New Game, Inventory, Stats, Help) is accessible within one or two clicks.
    - Visual Hierarchy: Important data (e.g., health, energy, character stats) is placed in easily scannable locations.
    - Quick Access Buttons: Top-right menu allows seamless access to help, settings, inventory, and quitting.

- Accessibility Features:
    - Color Contrast: Health, energy, and interactive elements use high-contrast colors to differentiate states.
    - Text Readability: The game uses clear, large fonts to accommodate various vision abilities.
    - Keyboard & Mouse Support: Users can navigate through menus efficiently using both input methods.
    - Minimal Clicks for Core Actions: Designed for low cognitive load, allowing users to focus on gameplay.
### Page Layout


**Sign-In Page**

- Username/Password text boxes
- Login Button : Authenticates user via `getUserByGoogleId()`, as we use google authentication to retrieve a user by their Google ID.
- Display error message if login fails
- Link new users to an account creation page

**Sign-Up Page**

- Fields for account creation (username, password, and email address)
- Button to create an account via `createUser()`, redirecting to the main menu page upon a successful creation.


**Main Menu Page**

- New Game Button : Initiates a new campaign, creates a new `Campaign` entity for the user, via `createCampaign()`
- Load Game Button : Loads an existing campaign from saved data, `Campaign` entity retrieval, via `getCampaignById / getCampaignByUserId`
- Settings Button : Opens a configuration page where users can change their game settings (e.g. audio)
- Help Button : Displays instructions, FAQs, or game documentation
- Quit : Gracefully exits the application, ensuring any necessary save actions are performed

**Main Game Screen**

- Left Panel : Player Stats 
  - Player Level
  - Health
  - Energy
  - Difficulty (Dynamic value)
  - Danger Level (Represents risk, possibly linked to Event or Location)
  - Represented via `getStatById()` - Retrieves stats for active player AND `updateStat()` - updates stats when the player takes an action
- Right Panel : AI Guide & User Input
  - AI Input Box labeled "Request Guide Assistance"
  - A text input field where users can type out requests
  - Represented via `getNPCByLocation()` - Retrieves AI guides (or other NPCs) present in current location AND `createEvent()` - Logs the AI guide's response or any other triggereed game event
- Top-Right Icons 
  - Help (Question mark icon) - Opens Help Page
  - Settings (Gear icon) - opens help page
  - Inventory (Box icon) - Displays collected items and gear
  - Stats (Graph/chart icon) - Expands detailed character stats
  - Quit (Exit Icon) - Returns to main menu
  - Represented via `getItemsByCampaign()` - retrieves all items collected within the game session AND `getCharactersByCampaign()` - fetches characters involved in the campaign
- Center Panel (Primary Game Display)
  - Displays narrative updates and real-time gameplay feedback
  - Dynamically updates game state/stats
  - Represented via `getLocationsByCampaign()` - Determines environemnt/setting, `getEventsByCampaignId()` - Loads past and ongoing events AND `updateCharacter()` - Adjusts character placement when moving locations
- Auto-Save Functionality 
  - Ensure game progress is periodically saved
  - Represented via `updateCampaign()` - Saves campaign progress at regular intervals
- Primary Flow
  - User interacts with game
    - System loads Stat, Character, and Location data
    - `getStatById` , `getCharactersByCampaign`, `getLocationsByCampaign`
  - User performs an action (AI Guide, Movement, Combat)
    - `createEvent`, `updateStat`, `updateCharacter`
  - User accesses Quick Access Menu
    - Retrieves items, inventory, settings, or other pages.
    - `getItemsByCampaign`, `getNPCByLocation`, `getStatById`
  - Auto-save triggers periodically
    - `updateCampaign()`
  - User continues playing or chooses to quit
    - Game ensures last save before exit if they quit.

**Inventory Screen**

- Top Section: Current Gear
 - Displays equipped items that the player is currently using
 - Example items:
  - cool hat, tattered robe, magic wand (3 uses left!), soiled boots
 - `getItemsByCampaign` - retrieves all items collected in game session
 - `getItemById` - fetches details of a specific item 
 - `createItem` - used when acuiring new gear
- Bottom Section : Inventory
  - Displays all collected items that aren't currently equipped
  - Example items:
    - Pile of sticks, Pet Frog (Cosmo), Roast Lamb
  - `getItemsByCampaign` - Retrieves all items in inventory
  - `getItemById` - Fetches details of a specific inventory item
  - `updateCharacter` - updates character with newly equipped items
  - ` updateStat` - if an item boosts stats, this function applies changes

  - Retrieving Equppied Items
    - Uses `getItemById` to fetch gear details
    - Calls `getItemsByCampaign` to check available equipment
  - Adding New Items to Inventory
    - New items are stored using `createItem`
    - When acquiring an item, `updateCharacter` links it to the player
  - Equpping / Unequipping Items
    - Selecting item for use remvoes it from inventory and adds it to equipped gear
    - Uses `updateCharacter`
  - Using Consumable Items
    - Some items might restore stats
    - Calls `updateStat` to apply item effects 
- Primary Flow 
  - User Opens Inventory
    - Game retrieves inventory and equippped items
      - `getItemsByCampaign`
      - `getItemsById`
  - User Selects an Item
    - If equipping, the item moves from inventory to current gear selection
    - updateCharacter
  - User Uses Consumable
    - If item is used, its effect is applied to stats, and it may be removed
    - `updateStat`
  - Use closes inventory 
    - changes persist, and the user returns to gameplay



**Stat's Screen**


- Page Layout & Design
  - Top Section: Health & Energy Bars
    - Displays **Health** and **Energy** visually as progress bars.
    - Represents the player's **current** and **maximum** values.

- Bottom Section: Core Attributes
  - Lists numerical values for:
    - **Dexterity**: 5
    - **Strength**: 8
    - **Wisdom**: 6
    - **Charisma**: 4
    - **Intelligence**: 9

**Functionality Based on UML Diagram**

**Retrieving Character Stats**
- `getStatById(id: int): Stat` - Retrieves the stat data for a specific character.
- `getCharactersByCampaign(campaignId: int): Character[]` - Fetches the characters for the active game session.

- Updating Stats (After Level-Up or Item Use)
  - `updateStat(id: int, health: int, experience: int, level: int, strength: int, dexterity: int, constitution: int, intelligence: int, wisdom: int, charisma: int, characterId?: int, itemId?: int): Stat`
    - Updates character stats after leveling up, consuming an item, or using abilities.

- Effect of Items on Stats
  - `getItemById(id: int): Item` - Retrieves specific item details (e.g., potions affecting health).
  - `updateCharacter(id: int, name: string, description: string, isPlayerCharacter: boolean, locationId: int): Character` - Updates character data if an item grants a permanent stat boost.



- Primary Flow (With UML Functions)

  - User Opens Stats Page
  - Game retrieves character stats and displays current values.
  - **Functions Used:**
    - `getStatById(id: int): Stat`
    - `getCharactersByCampaign(campaignId: int): Character[]`

- User Gains Experience / Levels Up
  - Stats increase based on progress.
  - **Functions Used:**
    - `updateStat(id: int, health: int, experience: int, level: int, etc.): Stat`

- User Uses an Item to Modify Stats
  - If an item (e.g., a potion) is used, stats update dynamically.
  - **Functions Used:**
    - `getItemById(id: int): Item`
    - `updateStat(id: int, health: int, intelligence: int, etc.): Stat`

- User Closes Stats Page**
  - Updated stats persist, and the user returns to gameplay.


  





## 8. Input and Output (I/O)

## 9. Security and Privacy

## 10. Testing Strategy

## 11. Risks and Mitigations
