# Functional Requirements

Describe what the system should do, such as features and functionalities.

### 1.1 Gameplay

- **Character and World Creation:** When starting a campaign, the user can tell the AI what kind of genre they want the campaign to follow (sci-fi, fantasy, etc). They can also create and describe their own character to the AI. Users will also have the option for the AI to come up with their character and/or genre.
- **AI Dungeon Master:** The user interacts with a terminal and an AI will create and guide a D&D campaign based on the users continuing input.
- **Data Structures:** Throughout the campaign the AI will come up with NPCs, enemies, locations, and items. When it does this, it will store this data in some concrete way to prevent hallucinating about those things in the future.
- **Dice Roll:** When the user wants to perform a skillful action, a simulated dice roll of 1-20 is performed to determine the success of that action. AI determines when an action requires a dice roll.
- **Multiplayer:** The user can play the campaign by themselves, with AI characters, with friends locally, or with friends online.

### 1.2 User Interface

- **Background:** The AI will generate backgrounds depending on your current location in the campaign.
- **Character Sheet:** You can view your current player stats and items.
- **Sprites:** The AI will generate sprites for the different things it comes up with like NPCs, enemies, and items.
- **Voice Acting:** The AI will use text-to-speech to narrate the campaign.
- **Music:** The AI will generate music depending on genre, location, and mood.

### 1.3 User Authentication

- **Accounts:** Users can create accounts to save their current campaign and play with other users. AI automatically saves at certain time intervals or AI determines best times to save.

# 2. Nonfunctional Requirements

Describe how well the system performs a certain function, like performance, security, and usability.

### 2.2 Non-Functional Requirements for the Customer app
- **Performance:** 

        - The Customer App must respond to user input (e.g. typing commands, selecting options) with a latency of 2-5 seconds under normal conditions.
        - The app should provide offline functionality for single-player sessions, allowing users to continue playing without an internet connection, except for accont login and progress saving.

### 2.2 Games Verbs and Gameplay Interactions
- The system will support text-based interactions, enabling players to type commands or responses to progress the story.
- Gameplay will be tailored by the LLM (Large Language Model) to the player's interests, focusing on interactivity.
- Users will be able to select a theme (e.g., fantasy, space, post-apocalyptic) to customize their game experience.
- The AI Dungeon Master will:
        - Manage game mechanics such as combat, skill checks, and inventory management.
        - Dynamically generate the game world, storylines, and challenges based on the chosen theme.
        - Adapt to player decisions, ensuring a unique experience for every session.
- Players can interact with objects (e.g. using), characters (e.g., talking), and other interactable elements, with logical boundaires to maintian >
- Users will be able to create custom characters,defining attributes like name, class, skills, and backstory.
- Multiplayer functionality will enable collaborative campaigns, allowing multiple users to play together.

### 2.3 Scalability
- The system will support multiple concurrent game sessions, ensuring single-player and multiplayer users can play simultaneously.
- For multiplayer games, the system must host multiple servers concurrently to handle different campaigns.

### 2.4 Usability
- The UI (User Interface) will be catering to both experienced and new D&D players.
- The home screen will serve as a starting point, with easy navigation to game sessions, settings, and tutorials.
- A help page will guide new users on gameplay mechanics and system features.
- A beginner-friendly tutorial will introduce users to the basics of D&D-inspired gameplay and system functionality.
- Character customization will include a user-friendly interface for creating and modifying characters.

### 2.5 Reliability
- The game server will be always be on, ensuring availability.
- Servers will be locally hosted on the user's device for single-player games, minimizing dependency on external servers.

### 2.6 Performance
- AI responses will have low latency, with a target response time of 2-5 seconds.
- In case of poor internet connectivity, the AI will fall back on offline game code to maintain performance.

### 2.7 In-Game Features
- The AI Dungeon Master will dynamically adjust various aspect of the game, including:
        - Environment, characters, mood, and music.
        - Generating backgrounds and narrations based on user input.
- The system will include text-to-speech (TTS) narration and background music (potentially AI-generated).
- Users will have control over audio and visual settings, allowing them to specify preferences for narration and music.

# Business Requirements

Accessibility - The app must be WCAG compliant to be available to all users.

Usability

- The LLM's must allow users to be able to interact with the game world through natural language.
- The user interface and user onboarding process must be straightforward to help new players be able to quickly understand the game's mechanics.

Scalability: The core systems must be simple and well-documented to aid in future development and quick implementation of new features.
Scalability: The interface should be intuitive, with clear instructions for interacting with the AI-DM.

Performance: The system should process user inputs and generate AI responses within 2 seconds.

Reliability: Game sessions should autosave every 5 minutes to prevent data loss.

Security: User data, including saved games and accounted details, should be encrypted.

Compatibility: The system should work on desktop and mobile platforms, accessible via a web browser.

- Fun platform with open workrshops to add custom mods to game
- Establish loving community
- Data analysis - have community mod testers, adverstisement id's for target markets on email

### 2.1 Performance

- Response Time: AI responses should be quick and performant to not ruin user experience.

### 2.2 Availability

- Web: Web browser based game.

### 2.3 Usability

- Accessibility: Meets WCAG 2 standards.

### 2.4 Maintainability

- Modular: Code should be designed to allow for easy bug fixing and feature adding.

# 3. Business Requirements

High-level needs that align with the organization's objectives and strategy.

- Provide accessible platform for new players to learn D&D
- Establish a loving community of players
- Data analysis - Keep track of player data for potential use in bug fixes/tweaks in future, allows us to gather user experiences.

### 3.1 Analytics

- Features: Keep track of how often users use different features to see how good they are.

# 4. User Requirements

Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

- Create / Customize D&D characters, they can ask the AI to describe their characters after creation, and change them at any time.
- Join/create multiplayer sessions, this would be within the UI when the game initially boots up.
- Simplicity - The game is easy to pick up and interact with, thanks to the LLM's natural language processing input and output.
- Interact with AI that understands natural language inputs, meaning it is able to understand plain English and recognizes it as a prompt.
- Visualize game locations as backgrounds, given by user input, the AI will auto-generate a background.
- Participate in combat / skill checks, these combat and skill checks will be performed at random by the AI
- Save and resume game progress, this function will be handled by the AI.

Provide a unique, AI driven gaming exerience that differentiates from traditional tabletop games.

Attract users from diverse interest by offering multiple themes and customizable gameplay.

Generate revenue through premium subscriptions, offereing exclusive content or advanced AI features.

Foster a community of players by enabling multiplayer campaigns and forums for sharing experienes.

# Identification of User Classes

Game Start - At the beginning of a new game, the user will be able to select between a few general themes and preferences by asking a few basic questions (think Pokemon game intros).

Gameplay

- As the user plays the game, they will encounter areas and given a description about the area, helping the player know what to do.
- By writing text input, the player will interact with the world, and the AI/LLM will decide what is allowed by the player.

Users should be able to interact with the AI Dungeon Master using natural language commands.

User should be able to customize their characters and track their progress easily.

Players should have access to an in game help system for understanidng game mechanics.

### 4.1 Accounts

- Sign-Up: Users can easily sign up to play and save their progress.
- Sign-In: Users will remain signed in to easily continue their campaigns.

### 4.2 Playing

- Campaign: Users can quickly start a new campaign or continue an old one.
- AI: The AI generated content is good enough to get users immersed in the experience.
- Multiplayer: Users can easily get into lobbies with their friends to play together.
  Multiplayer users should be able to communicate via an in-game chat system.

# 5. Identification of User Classes

_(AI Generation has been used in this section)_

- **New Player:** A new player is just starting their D&D journey, often feeling overwhelmed by the rules. They seek guidance and support, valuing straightforward character creation and easy-to-understand gameplay to explore the game without intimidation.
- **D&D Player:** A D&D player actively participates in campaigns, enjoying storytelling and role-playing. They have a foundational understanding of the game and invest time in character development, seeking meaningful interactions and memorable experiences within the game world.
- **Casual Gamer:** A casual gamer enjoys D&D in a relaxed manner, favoring quick, accessible gameplay. They prefer one-shot adventures or shorter sessions that fit their busy schedules, valuing fun and social interaction over competitive play.
- **Experienced Gamer:** An experienced gamer has a deep understanding of D&D, often playing multiple campaigns. They enjoy complex narratives, character optimization, and advanced strategies, seeking depth in gameplay while mentoring newer players.
- **Developer:** : A developer is involved in creating and enhancing the game, focusing on coding, design, and testing. They play D&D to understand user experiences and refine game mechanics, ensuring high-quality content that meets diverse player needs.

# 6. MoSCoW Analysis

Prioritize the identified requirements, distinguishing between what must be done, should be done, could be done, and will not be done.

### Must Have Requirements

- Save management
- An input-output system is the main vehicle of play. The player inputs commands and ideasm and the LLM responds with output.
- The LLM creates places, characters and objects as the player progresses through the game.
- An end goal for the player to reach. (Q: should this be defined at the very beginning or variable - depending on the player's progress and actions? How long-term should it be?)

### Should Have Requirements

- The LLM can adjust the rules of play based on the player's actions.
- The LLM can also adjust difficulty if needed.
- A large world size (Q: how big is the game? How many areas can we reasonably store?)

### Will Not Have Requirements

will discuss later, leave empty for now

# 7. User Stories

_(AI Generation has been used in this section)_

## New Player Use Case Stories

- As a new player, I want to receive guided tutorials on gameplay mechanics so that I can learn how to play D&D without feeling overwhelmed.
- As a new player, I want to have access to pre-made characters and campaigns so that I can jump into the game quickly and enjoy the experience without extensive preparation.
- As a new player, I want to ask the AI for rules clarifications during gameplay so that I can understand the game better and make informed decisions.
- As a new player, I want to play this game without needing to know about its mechanics.

## D&D Player Use Case Stories

- As a D&D player, I want this game to mirror the same experience I get while playing it in real life.
- As a D&D player, I want to have the same D&D experience I'm used to.
- As a D&D player, I want to access AI-generated NPC dialogues so that I can interact with characters in a more immersive and varied way.
- As a D&D player, I want to receive personalized quest recommendations based on my character's background so that I can engage in storylines that feel relevant and meaningful to my character.
- As a D&D player, I want to easily access character sheets and stats during gameplay so that I can quickly reference my abilities and make informed decisions in combat.
- As a D&D player, I want to have the option to customize the difficulty of encounters so that I can tailor the challenge to my skill level and group dynamics.
- As a D&D player, I want to be able to save and resume my character's progress easily so that I can pick up where I left off without losing track of my journey.

## Casual Gamer Use Case Stories

- As a casual gamer, I don't want the barrier of entry to be too high, I want to come in and enjoy it.
- As a casual gamer, I want to quickly set up a one-shot adventure so that I can enjoy a fun gaming session without a long commitment.
- As a casual gamer, I want to have simple character creation options so that I can easily create a character without getting bogged down in complex rules.
- As a casual gamer, I want to engage in light-hearted, humorous quests so that I can enjoy a relaxed and entertaining gaming experience with friends.

## Experienced Gamer Use Case Stories

- As an experienced gamer, I want this game to fully realize the AI element, meaning I want it to be different every time I play a campaign.
- As an experienced gamer, I want to customize complex character builds so that I can optimize my character's abilities and strategies for advanced gameplay.
- As an experienced gamer, I want to utilize AI to play with unique magical items and artifacts so that I can be surpised with creative and unexpected rewards.

## Developer Use Case Stories

- As a developer, I want people to experience the fun of D&D online.
- As a developer, I want to be able to easily add new features.
- As a developer, I want to experiment with different AI models for character and story generation so that I can identify the most effective approaches for enhancing gameplay.
- As a developer, I want to receive real-time analytics on player engagement with AI features so that I can make data-driven decisions to enhance the game’s design and functionality.
- As a developer, I want to create and modify game mechanics through code so that I can implement new features and ensure they integrate well with existing systems.
- As a developer, I want to document the AI's decision-making processes so that I can better understand its behavior and make informed adjustments to improve player experience.

# Use Case Diagrams

Visually represent user interactions with the system.
