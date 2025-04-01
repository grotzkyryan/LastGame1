_(AI Generation has been used in this document)_

# 1. Functional Requirements


MoSCoW: Each requirement is prefaced with a letter that corresponds to the MoSCoW analysis for our requirements.
M - a must-have function that we want in version 1.0.
S - a should-have function that, if we have time, could make it in to the first version. Not required for a MVP.
C - a could-have: quality-of-life, but not necessary to the final product.
W - a won't-have describes something that we definitely don't have time for - maybe in future iterations, if desired.

### 1.1 Gameplay

- M - **Character and World Creation:** Users can define the campaign's genre (e.g., sci-fi, fantasy) when starting. They may describe their characters or ask the AI to create characters and genres for them.

- M - **AI Dungeon Master:** Users interact through a terminal, where the AI creates and guides a D&D campaign based on user input.

- **Data Management:** The AI generates various objects for the game (listed below), storing this information to avoid inconsistent or "hallucinated" details.
  - S - NPCs
  - W - enemies 
  - M - locations
  - C - items

- M - **Dice Roll Mechanics:** Skill-based actions require a simulated dice roll (1-20) to determine success. The AI decides when dice rolls are necessary.

- W - **Multiplayer Options:** Campaigns can be played solo, with AI companions, locally with friends, or online with other players.

- **Difficulty:** The AI adjusts the challenge level in real-time based on player performance, ensuring the experience remains engaging and balanced.
  - C - As a manual setting by the user
  - W - Set dynamically the the AI "dungeon master"


### 1.2 User Interface

- **Character Sheet Access:** Users can view the following attributes:
  - M - character stats
  - C - inventory
  - W - abilities.

- C - **Event logging:** The system maintains a campaign log, tracking significant events and decisions for reference during gameplay.

- W - **Dynamic Backgrounds:** The AI generates visual backgrounds based on the current campaign setting.

- W - **Generated Sprites:** The AI creates visual sprites for NPCs, enemies, and items encountered during the campaign.

- S - **Narration with Voice Acting:** Text-to-speech functionality provides narration for immersive storytelling.

- C - **Mood-Driven Music:** The AI produces background music influenced by genre, location, and campaign mood.

### 1.3 User Authentication

- M - **Account System:** Users can create accounts to save their campaigns.

- S - **Automatic Saving:** Campaigns are saved at predefined intervals or at moments determined optimal by the AI.

# 2. Nonfunctional Requirements

### 2.1 Non-Functional Requirements for the Customer app (client)

**2.1.1 Performance:**

- M - The Customer App must respond to user input (e.g. typing commands, selecting options) with a latency of 2-5 seconds under normal conditions.

- W - The app should provide offline functionality for single-player sessions, allowing users to continue playing without an internet connection, except for account login and progress saving.

**2.1.2 Usability:**

- C - The app should have a user interface that guides new players through the game setup, including character creation, theme selection, and tutorial options.

- M - The app must allow users to customize characters with a variety of options (class, skills, backstory) and display this information in an easy-to-read format.

- C - The App should provide functionality for single-player sessions to convert to online session with friends

- S - The app should include a help page with gameplay instructions and tips for interacting with the AI Dungeon Master.

**2.1.3 Accessibility**

- C - The app must support screen readers for visually impaired users and provide options for text-to-speech narration of in-game events.

- C - The app should include customizable font sizes, color schemes (including dark mode), and contrast settings for better accessibility.

**2.1.4 Reliability**

- M - The app should ensure that saved game progress is persistent and can be loaded at any time from the user's last session.

- M - The app must handle errors gracefully, providing users with clear messages when something goes wrong (e.g., failed login, lost connection).

- S - The app must recover gracefully from crashes, allowing users to resume their session without significant data loss.

**2.1.5 Localization**

- W - The app should support multiple languages, with English as the default, and allow users to select their preferred language.

**2.1.6 Updates and Maintenance**

- M - The app should support automatic updates to ensure users always have the latest features and bug fixes.

- C - The app must notify users of significant updates.

### 2.2 Non-Functional Requirements for the Server

**2.2.1 Scalability**

- C - The server must support up to 50 simultaneous single-player game sessions without degradation in performance.

- C - For multiplayer sessions, the server must be able to host up to 10 active game servers concurrently, each supporting up to 4 players.

- C - The server should be able to scale dynamically to handle varying levels of traffic and demand during peak times.

**2.2.2 Reliability**

- M - The server must maintain 99.9% uptime, ensuring that game sessions are always available, except for scheduled maintenance.

- C - The server must have redundancy and failover mechanisms in place to ensure high availability and minimal downtime.

**2.2.3 Performance**

- M - The server must handle AI Dungeon Master requests and respond to player actions within 2-5 seconds, even during peak load times.

- C - The server should implement load balancing to ensure consistent performance across multiple game sessions.

- C - The server must be capable of supporting real time multiplayer interactions with minimal latency.

**2.2.4 Security**

- C - The server must ensure that user data (e.g., account information, game progress) is stored securely, using encryption and other best practices for data protection.

- S - The app must ensure secure storage of sensitive user information (passwords, personal preferences) through encryption.

- S - The app should implement Secure Sockets Layer (SSL) for all online communications to protect data during transmission.

- M - The server must authenticate users and ensure that only authorized users can access their saved game data.

**2.2.5 Testing and Quality Assurance**

- W - The server must undergo stress testing to simulate high user loads and identify potential bottlenecks.

- W - Both the app and server must be thoroughly tested for edge cases, ensuring stability under unexpected conditions.

- W - Ensure that AI models running on the server can be updated without disrupting active game sessions.

- M - AI-generated content must undergo testing to ensure it aligns with predefined guidelines and does not produce inappropriate or harmful outputs.

# 3 Business Requirements

**3.2 Accessibility and Inclusivity (High Priority)**

S - As a player with disabilities, I want to be able to access all the game features so I can enjoy the game to the fullest extent without limitations.

- Success Criteria: Achieve WCAG 2.2 Level AA compliance across all the platform features
- Measurement : Regular accessibility audits as well as user testing with diverse ability groups

**3.1 New Player Acquistion / Retention (High Priority)**

- C - As a new player, I want to quickly understand and enjoy the game, preferably through a natural onboarding process.

  - Success Criteria: _90%_ of new players make 10 gameplay decisions in less than 30 minutes of starting a new campaign.
  - Measurement: Track completion rates and time spent in onboarding tutorials, also make tutorials available to users at all times.

- S - As a newcomer to D&D, I want access to clear, concise rule explanations so that I can learn the game basics quickly and refer back as I see fit.

  - Success Criteria : Create an in-game glossary and rule guide that is accessible at any time from any menu in the game, including during gameplay.

**3.3 Community Building and Engagement**

- W - As a player, I want to have the ability to connect with others as I play; I want to share experiences and build lasting relationships with other users.

  - Success Criteria : Implement in-game chat, and a friend system
  - Measurement: Number of friend connections made on average per-player

**3.4 Server Maintenance**

- W - As a business owner, I want to have a robust server maintenance strategy with frequent checks so we can identify/address potential issues as needed, so we can make sure disruptions of players' games are to a minimum and maintain player satisfaction.

  - Success Criteria: Implement a scheduled maintenance program with minimal impact on the peak playing hours. We should provide clear communication to players about upcoming maintenance, with at least a day of notice.
  - Measurement: Track player feedback related to server performance and maintenance, rating their satisfaction. Monitor number of player complaints related to any unexpected downtime that may occur.

**3.5 Analytics**

- W - As a game dev, I want to track how often users engage with different features so we can assess their popularity and effectiveness

  - Success Criteria: Implement system to anonymously collect usage data for all of the game features.
  - Measurement : Track frequency of user for each game feature, calculate the percentage of active users engaging with each of the features. Monitor
  changes in feature usage over time to identify growing or declining trends.

- W - As a product manager, I want to use feature usage data to inform development priorities so that we can focus on improving the most impactful aspects of the game.

  - Success Criteria : Establish a process to review analytics data and incorporate insights. Prioritize feature improvements/developments based on this usage data/feedback.

**3.7 Data-Driven Decision Making (Low Priority)**

- W - As a business, we want to stay ahead of market trends so that we can maintain a competitive edge.

  - Success Criteria: Conduct quarterly market analysis and implement features per year based on trends and user feedback
  - Measurement: Feature adoption rates, competitive analysis scores.

- C - As a player, I want my feedback to be heard and implemented so that the game evolves to meet player needs.

  - Success Criteria: Establish a transparent feedback system, allowing users to participate in regular community polls and a public roadmap.
  - Measurement : Number of implemented suggestions, give out community satisfaction surveys to track if user needs are met.

- W - As a business, we want to collect and analyze user data so we can make informed decisions for the game's development and marketing.

  - Success Criteria: Implement a comprehensive analytics system that tracks key performance indicators across all aspects of the platform.
  - Measurement : Data completeness and accuracy audits, ROI on data-driven decisions.

**3.8 Brand Development and Marketing (Low Priority)**

- C - As a business, we want to establish a strong brand identity so we can build recognition and establish loyalty within the market.

  - Success Criteria: Develop a consistent brand voice and visual identity across all platforms and marketing\
  - Measurement : Brand recognition surveys, social media engagement metrics

# 4. User Requirements

Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

**4.1 Game Log In Page**

We want to have a solid entry page with player data saved to make gameplay more adaptable and a better custom fit for the user.

- M - As a user, I start by logging into existing account with saved data for the AI to draw on again.

- C - If I forget my password, then I want to be able to use either my phone number or email to obtain a temporary password or set up a password reset.

- M - If it is my first time playing this game, I would start by making an account with a username and associated password.

**4.2 Loading Screens**

As this game continues we want our users to feel engaged and communicated with during the transition periods of the game.

- W - With that in mind and as a user, there needs to be a few different, designated loading pages rather than just one static page.

- I would want there to be some sort of familiar scene (that aligns with the scenarios of my campaign) as a background within the loading page.

- I would enjoy if there was some sort of gameplay advice that is directly suggested by the AI after it has observed and gathered enough data to accurately assess player skill and comfortability levels.

**4.3 Home Page**

Once the main loading process has finished, there needs to be a main home page for the user to navigate through to provide a cutting-edge gameplay experience.

- W - As an avid gamer, I would want the navigation to include my current progress on the game and what achievements/medals I have earned from my gameplay.

- W - I would need a way to choose whether I was playing solo or inviting others to my host world.

- C - I would need an in-game function that allows me to choose the difficulty setting of the game as well.

- W - I would want an avatar customizer button that takes you to a page that allows you to change your avatar name and appearance.

- S - When I die, I would need an option to start a new campaign or continue from last save.

**4.4 Pause Menu**

Many users play amazing games that have pause menus that allow for more advanced customization.

- M - I would want a pause menu that I could select at any given time.

- C - Within the pause menu, I would want a controller settings option to adjust sensitivity or controller layout for the gameplay itself, so it can be more customizable.

- S - There should also be a way for me to change the voice type of the AI text-to-speech, or even to mute it. And there should be an option for me to toggle the game music and normal sound off for more user preferences to be delivered to the game.

- M - If any changes in the pause menu are made, the changes should be saved for future sessions.

**4.5 In-Game Experience**

This page is the most complex as it is constantly changing based on the player's inputs.

- W - During the beginning of a new session, there should be prompts inquiring what genre and gameplay type is desired by the user at that given time. And if the previous gameplay type and genre are the ones I would like to keep then I should skip the selection by clicking on a skip button or not providing any answer.

- M - I would like a health bar over my avatar and over other players whether they are NPCs or real friends joining me in playing.

- W - I want there to be options when I run into most challenges where I can choose whether to engage or not. There will be some where I am required to engage because of some system or attributes of the quest/enemy.

- W - I want the game to have graphics where my avatar moves 2-dimensionally. My avatar needs to go forward(up), backward(down), left, and right for the bare minimum movement.

- W - I would need a way to track my progress in game: for example, a points system calculated by how difficult the task or by following a linear-path game from start to finish.

- C - I would like to be able to trade weapons or other items between either my friends playing or the AI-generated NPCs.

- M - I would want either a voice or typing input handler for the AI to receive direct user feedback and rerender the game in real time after user confirmation on their command/query to the AI.

- M - I would like to have the option to sleep in the game, possibly to avoid the higher dangers of night-time.

- W - I want there to be certain quests that dictate a recommended level or how many people are recommended in order to pass/complete it. With this, I have a good estimate of what I need to realistically complete it, while also giving me the option to make it more of a challenge by purposefully engaging without having met the recommendations generated by the AI.

# 5. Identification of User Classes

- **New Player:** A new player is just starting their D&D journey, often feeling overwhelmed by the rules. They seek guidance and support, valuing straightforward character creation and easy-to-understand gameplay to explore the game without intimidation.
- **D&D Player:** A D&D player actively participates in campaigns, enjoying storytelling and role-playing. They have a foundational understanding of the game and invest time in character development, seeking meaningful interactions and memorable experiences within the game world.
- **Casual Gamer:** A casual gamer enjoys D&D in a relaxed manner, favoring quick, accessible gameplay. They prefer one-shot adventures or shorter sessions that fit their busy schedules, valuing fun and social interaction over competitive play.
- **Experienced Gamer:** An experienced gamer has a deep understanding of D&D, often playing multiple campaigns. They enjoy complex narratives, character optimization, and advanced strategies, seeking depth in gameplay while mentoring newer players.
- **Developer:** A developer is involved in creating and enhancing the game, focusing on coding, design, and testing. They play D&D to understand user experiences and refine game mechanics, ensuring high-quality content that meets diverse player needs.

# 6. User Stories

### New Player Use Case Stories

- As a new player, I want to receive assistance on gameplay mechanics so that I can learn how to play without feeling overwhelmed.
- As a new player, I want to have access to pre-made characters and campaigns so that I can jump into the game quickly and enjoy the experience without extensive preparation.
- As a new player, I want to ask the AI for rule clarifications during gameplay so that I can understand the game better and make informed decisions.
- As a new player, I want to play this game without needing to know about its mechanics.

### D&D Player Use Case Stories

- As a D&D player, I want this game to mirror the same experience I get while playing it in real life.
- As a D&D player, I want to have the same D&D experience I'm used to.
- As a D&D player, I want to access AI-generated NPC dialogues so that I can interact with characters in a more immersive and varied way.
- As a D&D player, I want to receive personalized quest recommendations based on my character's background so that I can engage in storylines that feel relevant and meaningful to my character.
- As a D&D player, I want to easily access character sheets and stats during gameplay so that I can quickly reference my abilities and make informed decisions in combat.
- As a D&D player, I want to have the option to customize the difficulty of encounters so that I can tailor the challenge to my skill level and group dynamics.
- As a D&D player, I want to be able to save and resume my character's progress easily so that I can pick up where I left off without losing track of my journey.

### Casual Gamer Use Case Stories

- As a casual gamer, I don't want the barrier of entry to be too high, I want to come in and enjoy it.
- As a casual gamer, I want to quickly set up a one-shot adventure so that I can enjoy a fun gaming session without a long commitment.
- As a casual gamer, I want to have simple character creation options so that I can easily create a character without getting bogged down in complex rules.
- As a casual gamer, I want to engage in light-hearted, humorous quests so that I can enjoy a relaxed and entertaining gaming experience with friends.

### Experienced Gamer Use Case Stories

- As an experienced gamer, I want this game to fully realize the AI element, meaning I want it to be different every time I play a campaign.
- As an experienced gamer, I want to customize complex character builds so that I can optimize my character's abilities and strategies for advanced gameplay.
- As an experienced gamer, I want to utilize AI to play with unique magical items and artifacts so that I can be surprised with creative and unexpected rewards.

### Developer Use Case Stories

- As a developer, I want people to experience the fun of fantasy adventure games.
- As a developer, I want to be able to easily add new features.
- As a developer, I want to experiment with different AI models for character and story generation so that I can identify the most effective approaches for enhancing gameplay.
- As a developer, I want to receive real-time analytics on player engagement with AI features so that I can make data-driven decisions to enhance the game’s design and functionality.
- As a developer, I want to create and modify game mechanics so that I can implement new features and ensure they integrate well with existing systems.
- As a developer, I want to document the AI's decision-making processes so that I can better understand its behavior and make informed adjustments to improve player experience.

# 7. Use Case Diagrams

![case diagram](Case_Diagram.png)
