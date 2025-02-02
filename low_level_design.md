# **Low-Level Design - Text-Based DnD Game**

## **1. Introduction**
This document details the low-level design of the text-based Dungeons & Dragons (DnD) game, outlining the specific components and their interactions within the system.

## **2. Backend Components**
### **2.1 AI Processing**
- **Model:** R1 AI fine-tuned for game-specific logic.
- **Processing:** Python-based configurations and rule-based decision trees.
- **Interaction:** AI handles narrative generation and player interactions.

### **2.2 Web Server**
- **Framework:** Django (Python)
- **Port:** HTTPS (8000)
- **Routes:**
  - `/start_game/` - Initializes a new game session.
  - `/continue_game/` - Retrieves saved progress.
  - `/send_command/` - Processes player input and updates game state.
- **Session Management:**
  - Uses Django’s built-in authentication.

### **2.3 Data Storage**
- **Database:** PostgreSQL or SQLite for storing game states.
- **File Storage:** XML for structured data and logs.
- **Data Models:**
  - `Player` (id, name, stats, inventory)
  - `GameSession` (id, player_id, state_data)
  - `NPC` (id, name, role, dialogue)

## **3. Frontend Components**
### **3.1 UI Implementation**
- **Technologies:** HTML, CSS, JavaScript
- **Dynamic Rendering:** Django Templates
- **Interactive Elements:**
  - Command input box.
  - Text-based adventure logs.
  - AI-generated responses displayed dynamically.

### **3.2 Communication**
- **Client to Server:** Poetry (python extension) for HTTP requests.
- **Real-Time Updates (Optional):** WebSockets for event-driven interactions.

## **4. Security Considerations**
- **Authentication:** Secure login and session management.
- **AI Content Filtering:** Ensuring AI-generated text remains appropriate.(python func?)

## **5. Deployment Details**
- **Operating System:** Ubuntu
- **Hardware:** RTX 3050 (8GB) GPU for AI acceleration. --> USE R1 Model from Github to save time
- **Hosting:** On-premise
- **CI/CD Pipeline:** Automated testing and deployment strategies.

## **6. Conclusion**
This low-level design provides a detailed breakdown of each component, ensuring clarity in the implementation phase.
