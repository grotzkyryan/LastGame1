# **1. Functional Requirements**
Describe what the system should do, such as features and functionalities.

Open-ended, AI-Driven Text Adventure 
- This app will be a game that makes heavy use of an LLM to design and create game content.
- It is played primarily through a text interface, similar to a terminal interface.
- As users play the game, the AI/LLM presents the players with new and exciting locales, characters, and items that are tailored to their interests and how they have interacted with the world up to this point.

Registration / Users
- Users will be able to make their own account.
- They will also be able to save their progress and resume from where they left off last play session.

Game Verbs
Gameplay will also be tailored by the LLM to the player's interests, but will mainly revolve around Interactivity.
The player can interact with objects (Using), characters (Talking), and anything that the AI decides can be interactable. (with some bounds on it... not every object is important).


The system should allow users to select a theme (e.g., fantasy, space, post-apocalyptic).

The AI Dungeon Master should dynamically generate the game world, storylines, and challenges based on the chosen theme.

Users should be able to create custom characters with attributes like name, class, skills, and backstory.

The system should support text based interactions, where players type commands or respsonses to progress the story.

The AI Dungeon Master should manage game mechanics such as combat, skill checks, and inventory management.

The system should save game progress and allow users to load previous sessions.

Multiplayer functionality should allow multiple users to play collaboratively in the same campaign.

The AI Dungeon Master should adapt to player desicisons, making the game experience unqiue for each session.

### **1.1 Dungeons & Dragons**
- **AI Dungeon Master:** The user interacts with a terminal and an AI will create and guide a D&D campaign based on the users continuing input.
- **Dice Roll:** When the user wants to perform a skillful action, a simulated dice roll of 1-20 is performed to determine the success of that action. AI determines when an action requires a dice roll.
- **Data Structures:** Throughout the campaign the AI will come up with NPCs, enemies, locations, and items. When it does this, it will store this data in some concrete way to prevent hallucinating about those things in the future.
- **Multiplayer:** The user can play the campaign with other users or have AI players to play with.

### **1.2 User Interface**
- **Background:** The AI will generate backgrounds depending on your current location in the campaign.
- **Character Sheet:** You can view your current player stats and items.
- **Sprites:** The AI will generate sprites for the different things it comes up with like NPCs, enemies, and items.
- **Voice Acting:** The AI will use text-to-speech to narrate the campaign.
- **Music:** The AI will generate music depending on genre, location, and mood. 

### **1.3 User Authentication**
- **Accounts:** Users can create accounts to save their current campaign and play with other users.

# **2. Nonfunctional Requirements**
Describe how well the system performs a certain function, like performance, security, and usability.

AI Response Time - The LLM used as the core decision-making / content-creation machine needs to be responsive and able to generate content as needed and respond to the user's inputs quickly, in around 2-4 seconds.

Accessibility - The app must be WCAG compliant to be available to all users.

Usability
- The LLM's must allow users to be able to interact with the game world through natural language.
- The user interface and user onboarding process must be straightforward to help new players be able to quickly understand the game's mechanics.

Scalability: The core systems must be simple and well-documented to aid in future development and quick implementation of new features.

--------

Performance: The system should process user inputs and generate AI responses within 2 seconds.

Scalability: The interface should be intuitive, with clear instructions for interacting with the AI-DM.

Reliability: Game sessions should autosave every 5 minutes to prevent data loss.

Security: User data, including saved games and accounted details, should be encrypted.

Compatibility: The system should work on desktop and mobile platforms, accessible via a web browser.

### **2.1 Performance**
- **Response Time:** AI responses should be quick and performant to not ruin user experience.

### **2.2 Availability**
- **Web:** Web browser based game.

### **2.3 Usability**
- **Accessibility:** Meets WCAG 2 standards.

### **2.4 Maintainability**
- **Modular:** Code should be designed to allow for easy bug fixing and feature adding.

# **3. Business Requirements**
High-level needs that align with the organization's objectives and strategy.

AI-centric - At the center of the game's systems is an LLM that creates content for the player that is tailored to their skill and interests. This way, the game is designed to be what the player wants it to be.

Simplicity - The game is easy to pick up and interact with, thanks to the LLM's natural language processing input and output.

Provide a unique, AI driven gaming exerience that differentiates from traditional tabletop games.

Attract users from diverse interest by offering multiple themes and customizable gameplay.

Generate revenue through premium subscriptions, offereing exclusive content or advanced AI features.

Foster a community of players by enabling multiplayer campaigns and forums for sharing experienes.

### **3.1 Analytics**
- **Features:** Keep track of how often users use different features to see how good they are.

# **4. User Requirements**
Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

Sign-in/Sign-up - A user can make an account and/or login using an email/username and password.

Game Start - At the beginning of a new game, the user will be able to select between a few general themes and preferences by asking a few basic questions (think Pokemon game intros).

Gameplay
- As the user plays the game, they will encounter areas and given a description about the area, helping the player know what to do.
- By writing text input, the player will interact with the world, and the AI/LLM will decide what is allowed by the player.

Users should be able to interact with the AI Dungeon Master using natural language commands.

User should be able to customize their characters and track their progress easily.

Players should have access to an in game help system for understanidng game mechanics.

Multiplayer users should be able to communicate via an in-game chat system.

### **4.1 Accounts**
- **Sign-Up:** Users can easily sign up to play and save their progress.
- **Sign-In:** Users will remain signed in to easily continue their campaigns.

### **4.2 Playing**
- **Campaign:** Users can quickly start a new campaign or continue an old one.
- **AI:** The AI generated content is good enough to get users immersed in the experience.
- **Multiplayer:** Users can easily get into lobbies with their friends to play together.

# **5. Identification of User Classes**
Clearly define the different classes of users who will interact with the system.
 - Players
 - Developers

Single-Player Gamers: Enjoy solo adventures with a focus on immersive storytelling.

Multiplayer Gamers: Prefer collaborative campaigns with friends or other players.

- **D&D player**
- **New player**
- **Developer**

# **MoSCoW Analysis**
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


### Could Have Requirements
- Image generation (based on the LLM's description of the area)
- Text-to-speech narration
- multiplayer

### Will Not Have Requirements
- 3d or 2d graphics.
- More I/O opportunities than just text. That is far too much to handle for a version 1.0. Maybe a version 5.0.


# **User Stories**
Follow this template: “As a [*role*], I want to [*action*] so that [*benefit*].”
*Ex.* "As a <mark>*video game enthusiast*</mark>, I want to play this <mark>*AI-driven game*</mark>, so that <mark>*my experience is unique each time*</mark>."

As a avid gamer, I want to interact with my own world so that I can continue replaying and have unique experiences.
As a casual gamer, I want to hang out in a new world that is tailored to my interests.

As a single-player gamer, I want to explore an AI-genarted fantasy world so that my experience feels unique every time I play.
As a multiplayer gamer, I want to join a campaign with friends so that we can collaborate on adventures.

- **As a D&D player,** I want to have the same D&D experience I'm used to.
- **As a new player,** I want to play this game without needing to know about its mechanics.
- **As a developer,** I want to be able to easily add new features.

# **Use Case Diagrams**
Visually represent user interactions with the system.

<--HANSSSSSSSSSSS COMMMITT>
# **Functional Requirements**
Describe what the system should do, such as features and functionalities.

- AI Dungeon Master capable of generating D&D maps in a unique way based off of fixed game sprites and tools. 

- Random generated dice role, purley off of random chance 0-20

- Multiplayer functionality on same screen, locally and turned based.

- Quick-Saves and load saved games.

- A.I has the ability to auto generate NPCs, enemies, locations, and items

# **Nonfunctional Requirements**

Describe how well the system performs a certain function, like performance, security, and usability.

- Scalability : If multiplayer, has to be able to host multiple servers at once.
- Usability : Good tutorial -- IDK DND; nice UI and character customization
- Reliability : Servers will be local hosted on device
- Performace : A.I able to fall-back on game-code if internet is bad. ~good performance~
- In-game specifics : A.I can change almost every aspect of the game, environment, characters, mood, music

# **Business Requirements**

High-level needs that align with the organization's objectives and strategy.

- Fun platform with open workrshops to add custom mods to game
- Establish loving community
- Data analysis - have community mod testers, adverstisement id's for target markets on email

# **User Requirements**

Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

- Custom DND characters
- Create/join/multiplayer or single-player sessions
- A.I adapts in-game bots overtime to make users game better. 
- A.I can control game enviormental factors and adjust it
- Save and resume game progress, this function will be handled by the AI.
- stats menu to compare on multiplayer database


# **Identification of User Classes**

Clearly define the different classes of users who will interact with the system.

- Easy Mode: Has built in tutorial -- recommended for new users. A.I is very easy in this one
- Normal Mode: Very Normal DND game
- Hard Mode: More challenging PVP and random chance is slightly skewed against you
- Chungo Hard: Never role 20, A.I is always a step ahead of you. Requires previous learned game paterns

# **MoSCoW Analysis**

Prioritize the identified requirements, distinguishing between what must be done, should be done, could be done, and will not be done.

- **Must Have Requirements**

- **Should Have Requirements**

- **Could Have Requirements**

- **Will Not Have Requirements**
 

 **will discuss later, leave empty for now**

# **User Stories**

Follow this template: “As a [*role*], I want to [*action*] so that [*benefit*].”
*Ex.* "As a <mark>*video game enthusiast*</mark>, I want to play this <mark>*AI-driven game*</mark>, so that <mark>*my experience is unique each time*</mark>."

As a D&D player, I want this game to mirror the same experience I get while playing it in real life.

As a video game player, I want this game to be fun and exciting in both single and multiplayer experiences.

As a casual gamer, I don't want the barrier of entry to be too high, I want to come in and enjoy it.

As a developer, I want people to experience the fun of D&D online.

As an experienced gamer, I want this game to fully realize the AI element, meaning I want it to be different every time I play a campaign.

# **Use Case Diagrams**

Visually represent user interactions with the system.

 **will discuss later, leave empty for now**
