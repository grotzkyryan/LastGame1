# **1. Functional Requirements**
Describe what the system should do, such as features and functionalities.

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

### **3.1 Analytics**
- **Features:** Keep track of how often users use different features to see how good they are.

# **4. User Requirements**
Describe how the system will be used by end-users. May capture what the eventual system will do without getting into how it may be achieved.

### **4.1 Accounts**
- **Sign-Up:** Users can easily sign up to play and save their progress.
- **Sign-In:** Users will remain signed in to easily continue their campaigns.

### **4.2 Playing**
- **Campaign:** Users can quickly start a new campaign or continue an old one.
- **AI:** The AI generated content is good enough to get users immersed in the experience.
- **Multiplayer:** Users can easily get into lobbies with their friends to play together.

# **5. Identification of User Classes**
Clearly define the different classes of users who will interact with the system.
- **D&D player**
- **New player**
- **Developer**

# **6. User Stories**
- **As a D&D player,** I want to have the same D&D experience I'm used to.
- **As a new player,** I want to play this game without needing to know about its mechanics.
- **As a developer,** I want to be able to easily add new features.
