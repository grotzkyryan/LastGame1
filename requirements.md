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

### 2.1 Non-Functional Requirements for the Customer app
**2.1.1 Performance:** 
- The Customer App must respond to user input (e.g. typing commands, selecting options) with a latency of 2-5 seconds under normal conditions.

 - The app should provide offline functionality for single-player sessions, allowing users to continue playing without an internet connection, except for account login and progress saving.

 - Offline play should not degrade app performance, ensuring AI actions and game mechanics remain responsive.


**2.1.2 Usability:**
- The app should have a user interface that guides new players through the game setup, including character creation, theme selection, and tutorial options.

- The app must allow users to customize characters with a variety of options (class, skills, backstory) and display this information in an easy-to-read format.

 - The App should provide functionality for single-player sessions to convert to online session with friends

- The app should include a help page with gameplay instructions and tips for interacting with the AI Dungeon Master.

- The app should provide an onboarding flow that adapts based on the user’s prior gameplay experience 

**2.1.3 Accessibility**
- The app must support screen readers for visually impaired users and provide options for text-to-speech narration of in-game events.

- The app should include customizable font sizes, color schemes (including dark mode), and constrast settings for better accessibility.

**2.1.4 Reliability**
- The app should ensure that saved game progress is presistent and can be loaded at any time from the user's last session.

- The app must handle errors gracefully, providing users with clear messages when something goes wrong (e.g., failed login, lost connection).

- The app must recover gracefully from crashes, allowing users to resume their session without significant data loss.

**2.1.5 Localization**
- The app should support multiple languages, with English as the default, and allow users to select their preferred language.

**2.1.6 Updates and maintenance**
- The app should support automatic updates to ensure users always have the latest features and bug fixes.

- The app must notify users of significant updates and provide an option to delay installation.

### 2.2 Non-Functional Requirements for the Server
**2.2.1 Scalability**
- The server must support up to 50 simultaneous single-player game sessions without degradation in performance.

- For multiplyaer sessions, the server must be able to host up to 10 active game servers concurrently, each supporting up to 4 players.

- The server should be able to scale dynamically to handle varying levels of traffic and demand during peak times.

**2.2.2 Reliability**
- The server must maintain 99.9% uptime, ensuring that game sessions are always available, except for shceduled maintenance.

- The server must have redundancy and failover mechanisms in place to ensure high availability and minimal downtime.

**2.2.3 Performance**
- The server must handle AI Dungeon Mater requests and rspond to player actions within 2-5 seconds, even during peak load times.

- The server should implement load balancing to ensure consistent performance across multiple game sessions.

- The server msut be capable of supporting real time multiplayer interactions with minimal latency.

**2.2.4 Security**
- The server must ensure that user data (e.g., account information, game progress) is stored securely, using encryption and other best practices for data protection.

- The app must ensure secure storage of sensitive user information (passwords, personal preferences) through encryption.

- The app should implement Secure Sockets Layer (SSL) for all online communications to protect data during transmission.

- The server must authenticate users and ensure that only authorized users can access their saved game data.

**2.2.5 Testing and Quality Assurance**
- The server must undergo steress testing to simulate high user loads and indetify potential bottlenecks.

- Both the app and server must be thoroughly tested for edge cases, ensuring stability under unexpected conditions.

- Ensure that AI models running on the server can be updated without disrupting acrtive game sessions.

- AI-generated content must undergo testing to ensure it aligns with predefined guidelines and does not produce inappropriate or harmful outputs.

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

**3.1 New Player Acquistion / Retention (High Priority)**

As a new player, I want to quickly understand and enjoy the game, preferably through a natural onboarding process.

- Success Criteria: _80%_ of new players complete the onboarding process within 15 minutes.
- Measurement: Track completion rates and time spent in onboarding tutorials, also make tutorials available to users at all times

As a newcomer to D&D, I want access to clear, concise rules explanations so that I can learn the game basics quickly and refer back as I see fit.

- Success Criteria : Create an in-game glossary and rule guide that is accessible at any time from any menu in the game, including during gameplay.

**3.2 Community Building and Engagement(High Priority)**

As a player, I want to have the ability to connect with others as I play; I want to share experiences and build lasting relationships with other users.

- Success Criteria : Implement in-game chat, and a friend system
- Measurement: Number of friend connections made on average per-player

As an experienced player, I want to mentor new players so that I can help grow the community and improve my own leadership skills.

- Success Criteria : Develop mentor-mentee matching system with reputation rewards.
- Measurement : Number of successful mentorship relationships, surveying by the mentors discussing their satisfication levels.

As a creative player, I want to create/share my custom content with the game's community so I can contribute to its ecosystem
- Success Criteria : _25%_ of active players create and share at least one piece of custom content within the first six months.



**3.3 Accessibility and Inclusivity (High Priority)**

As a player with disabilites, I want to be able to access all the game features so I can enjoy the game to the fullest extent without limitations.

- Success Criteria: Achieve WCAG 2.2 Level AA compilance across all the platform features
- Measurement : REgular accessibility audits as well as user testing with diverse ability groups

**3.4 User Security and Privacy (High Priority)** 
As a user, I want my personal information to be encrypted so that I can trust the platform with my data.

- Success Criteria: Implement industry-standard encryption for all user data.
- Measurement : Conduct quarterly security audits to verify encryption protocols.

As a user, I want my sensitive data and analytics to be only accessed by authorized personnel so my privacy remains protected.

- Success Criteria : Implement role-based access control for sensitive data, locked behind an authorization thoroughly
- Measurement : Conduct regular access audits, keep logs of all instances of access to sensitive information.

**3.5 Server Maintenance and Reliability (High Priority)**

As a player, I want the game to be consistently available and perform smoothly so that I can play the game uninterrupted at any time I'd like.

- Success Criteria: Achieve a _99.9%_ uptime for game servers (preferably no more than 8.76 hours of downtime per year). We want to resolve any critical server issues 
within 2 hours of detection.

- Track server uptime and downtime incidents, monitor responsetimes to server issues.

As a business owner, I want to have a robust server maintenance strategy with frequent checks so we can identify/address potential issues as needed, so we can make sure disruptions of players' games are to a minimum and maintain player satisfication.

- Success Criteria: Implement a scheduled maintenance program with minimal impact on the peak playing hours. We should provide clear communication to players 
about upcoming maintenance, with at least a day of notice.

- Measurement: Track player feedback related to server performance and maintenance, rating their satisfication. Monitor number of player complaints
related to any unexpected downtime that may occur. 


**3.6 Analytics (Medium Priority)**

As a game dev, I want to track how often users engage with different features so we can assess their popularity and effectiveness
- Success Criteria: Implement system to anonymously collect usage data for all of the game features. 
- Measurement : Track frequency of user for each game feature, calculate the percentage of active users engaging with each of the features. Monitor 
changes in feature usage over time to identify growing or decling trends.

As a product manager, I want to use feature usage data to inform development priorities so that we can focus on improving the most impactful aspects 
of the game. 
- Success Criteria : Establish a process to review analytics data and incorporate insights. Prioritize feature improvements/developments based on this usage data/feedback.

**3.7 Business Growth**

As a business, we want to expand our user based so that we can increase market share and revenue.

- Success Criteria: Achieve a 20% year-over-year growth in active users for the first three years. 
- Measurement : Track user acquistion rates, retention rates, and market penetration metrics.

**3.8 Data-Driven Decision Making (Low Priority)**

As a business, we want to stay ahead of market trends so that we can maintain a competitive edge.

- Success Criteria: Conduct quarterly market analysis and implement features per year based on trends and user feedback
- Measurement: Feature adoption rates, competitive analysis scores.

As a player, I want my feedback to be heard and impleemnted so that the game evolves to meet player needs.

- Success Criteria: Establish a trasparent feedback system, allowing users to participate in regular community polls and a public roadmap.
- Measurement : Number of implemented suggestions, give out community satisfaction surveys to track if user needs are met.

As a business, we want to collect and analyze user data so we can make informed decisions for the game's developement and the marketing.

- Success Criteria: Implement a comprehensive analytics system that tracks key performance indicators accross all aspects of the platform.

- Measurement : Data completeness and accuracy audits, ROI on data-driven decisions.

**3.9 Brand Development and Marketing (Low Priority)**

As a business, we want to establish a strong brand identity so we can build recognition and establish loyalty within the market.

- Success Criteria: Develop a consistent brand voice and visual identity across all platforms and marketing

- Measurement : Brand recognization surveys, social media engagement metrics

# 4. User Requirements

Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

**4.1 Game Log In Page**

As a high-quality video game, we want to have a solid entry page with player data saved to make gameplay more adaptable and a better custom fit for the user. 

- As a user, I start by logging into existing account with saved data for the AI to draw on again.

- If I forget my password, then I want to be able to use either my phone number or email to obtain a temporary password or set up a password reset. 

- If it is my first time playing this game, I would start by entering in a username and an associated password. 

**4.2 Loading Screens** 

As this game continues we want our users to feel engaged and communicated with during the transition periods of the game. 

- With that in mind and as a user, I would say that there needs to be a few different, designated loading pages rather than just one static page. 

- I would need for there to be some sort of familiar background within the loading page. 

- I would enjoy if there was some sort of gameplay advice that is directly suggested by the AI after it has observed and gathered enough data to accurately assess player skill.

**4.3 Home Page** 

Once the main load up process has finished, there needs to be a main home page for the user to navigate through to provide a cutting-edge gameplay experience. 

- As an avid gamer, I would want the navigation to include my current progress on the game and what achievements/medals I have earned from my gameplay. 

- I would need a way to choose whether I was playing solo or inviting others to my host world.

- I would need an in-game function that allows me to choose the difficulty setting of the game as well.

- I would want an avatar customizer button that takes you to a page that allows you to change your avatar name and appearance.

- I would need a play button to select for when I choose to play game again.

- I would need a start over button for a selection option if I wanted to as well.

**4.4 Pause Menu**

All great users play amazing games that have pause menus that allow for more advanced customization and nice background music to go with it. 

- I would want a pause menu that I could select at any given time. 

- Within the pause menu, I would want a controller settings option to adjust sensitivity or controller layout for the gameplay itself, so it can be more customizable. 

- There should also be a way for me to change the voice type of the AI text-to-speech, or even to mute it. And there should be an option for me to toggle the game music and normal sound off for more user preferences to be delivered to the game. 

- If any changes in the pause menu are made, there should be a save button that automatically pops up for selection. That way the AI can remember those preferences for subsequent log-ins and gameplay.

- I need a quit or a log out button within the pause menu that ensures my progress is saved, so that I can easily exit the game and not need to backtrack to the main page to save my progress. 

**4.5 In-Game Experience**
This page is the most complex as it is ever changing in the background and renders the game in real time for the current player.

- As a video game critic, I would like to see how the AI can adapt to the user's desired preferences and specific skills as well. 

- I would want either a voice or typing input handler on for the AI to receive direct user feedback and rerender the game in real time after user confirmation on their command/query to the AI. 

- During the beginning of a new session, there should be prompts inquiring regarding what genre and gameplay type is desired by the user at that given time. And if the previous gameplay type and genre are the ones I would like to keep then I should skip the selection by clicking on a skip button or not providing any answer.

- I need the game to have graphics where my avatar moves 2-dimensionally. My avatar needs to go forward(up), backward(down), left, and right for the bare minimum movement. 

- I would like a health bar over my avatar and over other players whether they are NPCs or real friends joining me in playing. 

- I need there to be options for when I run into most monsters/challenges where I can choose whether to engage or escape from them. There will be some where I am required to fight against them because of using all of my escapes too quickly and not letting them recharge for a cooldown or for monsters with special abilities.

- I would want a copy ability where if I see a generated character's appearance or a friend's avatar's appearance I like, I can have my character's skin be identical to the other player. 

- I would need a way to track my progress in game by either a points system calculated by how difficult the task or by following a linear-path game from start to finish. 

- I would like to add weapon or food trades into the game between either myself and my friends playing or us and the NPCs that are AI-generated.  

- I would like to have the option to sleep in the game to avoid the higher dangers that would come with night in the gameplay. 

- I want there to be certain missions that dictate how many people are recommended in order to pass/complete said objective. By doing this, I have a good estimate of what I need realistically achieve the goal, while also giving me the option to make it more of a challenge by not bringing a party equal to the recommended number generated by the AI in advance. 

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
