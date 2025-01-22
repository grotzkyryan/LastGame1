# **Functional Requirements**
Describe what the system should do, such as features and functionalities.

- AI Dungeon Master capable of running a generated D&D campaign by the user, it will first receive input initially and will guide users through a D&D compaign based on the user's input.

- Dice rolling mechanism for certain gameplay actions, essentially a simulated dice roll that determines the success of an action, AI will decide when this is necessary.

- Multiplayer functionality for group play, it is required to allow users to choose to play on their own or with others in a multiplayer setting.

- Ability to store game progress, the AI could either save automatically/at certain checkpoints or the AI could teach the user how to save their game before exiting a section.

- Ability to auto generate quests, NPCs, enemies, locations, and items, all based on the user's input.



# **Nonfunctional Requirements**

Describe how well the system performs a certain function, like performance, security, and usability.

- Scalability : Has ability to support multiple game sessions at once, meaning multiple players can play at the same time, singleplayer or multiplayer
- Usability : Intuitive UI for both experienced and new D&D players, starting with a home screen that serves as starting point, as well as a help page that guides new users
- Reliability : Game server has persistent uptime, game server will be up close to **100%** of the time.
- Performace : Low latency responses from AI, around the 2-5 second mark
- In-game specifics : Should be able to generate background based on user input, and should be auto-narrated by TTS voice, inclusion of music (potentially AI music), user can specify all of these actions.

# **Business Requirements**

High-level needs that align with the organization's objectives and strategy.

- Provide accessible platform for new players to learn D&D
- Establish a loving community of players 
- Data analysis - Keep track of player data for potential use in bug fixes/tweaks in future, allows us to gather user experiences.

# **User Requirements**

Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

- Create / Customize D&D characters, they can ask the AI to describe their characters after creation, and change them at any time.
- Join/create multiplayer sessions, this would be within the UI when the game initially boots up.
- Interact with AI that understands natural language inputs, meaning it is able to understand plain English and recognizes it as a prompt.
- Visualize game locations as backgrounds, given by user input, the AI will auto-generate a background.
- Participate in combat / skill checks, these combat and skill checks will be performed at random by the AI
- Save and resume game progress, this function will be handled by the AI.


# **Identification of User Classes**

Clearly define the different classes of users who will interact with the system.

- Novice Players : Absolutely have no clue about D&D, requiring guidance and simplified rules
- Experienced Players: Familiar with D&D, seeking a complex campaign and a fun/new way to experience D&D
- Solo Players : Users who prefer playing along with the AI
- Group Players : Users who prefer to play in multiplayer sessions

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