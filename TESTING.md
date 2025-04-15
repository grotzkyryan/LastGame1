# Project Testing Documentation

This document outlines the testing approach for the finalGame project.
[Click this](#login-system-validation) to see what tests we were able to complete!

## 1. Unit Tests Overview

**Testing Overview**

Unit tests will form the backbone of our testing strategy assuring our application works in isolation. We will focus on four main areas:

- **tRPC Testing:**
  Unit tests for tRPC ensure we have type continuity between the client and server of our software

  - We need to verify the input parameters and return types match the expected schema
  - Simulate various success and error scenarios to confirm errors are handled gracefully.
  - Test the API procedures in our app router to ensure they work properly wherever they are used within the application

- **Gameplay Testing**
  Gamplay logic is central to our application, particularly for our dice roller and prompt generation, unit tests here include :

  - Confirm the dice rolls strictly within 1-20 range keeping D&D aspect.
  - Check that game loop calculations (skill checks, XP calculation) are mathematically sound.
  - Validate functions triggering dice rolls are invoked consistently and under the right conditions
  - Simulate different game scenarios to cover potential edge cases and ensure robust handling of in-game events.

- **Frontend Component Testing**
  Unit tests on frontend components are critical for:
  - Verifying that components render correctly with the provided props and state.
  - Testing user interactions (button clicks, form submissions) trigger the correct events.
  - Ensuring components properly integrate with their respective backend calls, an example being the tRPC endpoints.
  - Isolate component behavior to catch UI logic bugs before they propagate into the full application
- **Environment Testing:**
  Environment tests are designed to simulate the actual runtime conditions where our code gets executed. These tests ensure:
  - Validation of configuration, settings, and environment variables to ensure consistent behavior across development, testing, and production.
  - Emulate different runtime scenarios (limited resources, high bandwidth) to see the applications response
  - Serve as a bridge between isolated unit tests and full integration tests by mocking the production environment
  - Ensure all dependencies interact as expected when deployed

## 2. Testing Challenges (Anticipated)

- **tRPC Integration Testing:**
  Given tRPC's compatibility with TypeScript, our tests focus on type-safe contracts between the React frontend and Express.js backend are consistently upheld. Including:

  - Mocking tRPC procedures to simulate realistic API behavior.
  - Validating input and output types remain in sync, thereby preventing type mismatching.
  - Testing error propagation to confirm client and server gracefully handle API failures.

- **Testing Asynchronous Game Logic**:
  Our game logic depends on asynchronous server responses and real-time updates. To ensure reliable behavior:

  - Tests are structured to handle promises, manage timeouts, and maintain the correct sequence of events
  - Simulated delays and network variability are introduced to mimic real-world conditions.
  - Asynchronous nature of the Express.js backend is tested to ensure all game events occur as expected

- **UI Component Interaction:**
  With React, we focus on ensuring every component interacts with the backend:

  - Unit tests validate that React components render the correct game state based on data retrieved via tRPC.
  - Simulated user interactions confirm that these components trigger the appropriate tRPC calls.
  - Also test React's hot reload and component lifecycle methods function seamlessly, ensuring real-time updates without disrupting the user experience

- **End-to-End Test Environment:**  
  Establishing a reliable environment for comprehensive system testing is crucial. Our strategy includes:
  - Running the complete application stack—React frontend, Express.js backend, and tRPC API—concurrently to mimic real-world usage.
  - Seeding initial data and managing test isolation to ensure consistent, reproducible test conditions.
  - Incorporating automated scripts and manual checks to validate the entire user journey, from authentication through to gameplay, ensuring that all components work harmoniously in a production-like environment.

## 3. Problems Uncovered During Development (Manual Testing)

- **Errors to Debug:**

  - **Gameplay:**
    1. Ensure that game calculations for dice rolls are correct and consistently generate values between 1 and 20.
    2. Debug prompts requiring dice rolls to guarantee that they are invoked every time.
    3. Address issues where certain skill checks are not recognized by the dice roll mechanism, resulting in the XP not being updated and disrupting the overall game loop.
    4. Resolve the problem of updating stats and XP—changes in the database are not reflected in the frontend without a manual page reload, which negatively affects the real-time game experience.
  - **Exiting the Game:**

    1. Verify that the user is completely signed out of their account.
    2. Implement a robust redirection page to prevent blank screens upon exit.

  - **Settings:**
    1. Review and adjust the text color contrast based on the background color of containers to ensure readability.
    2. Resolve issues where updates are not hot-loaded, causing users to manually refresh the page to see changes—this leads to unexpected behavior.
    3. Ensure that styling is consistent across all pages, as some pages do not currently display the correct styling.

## 4. Areas of Concern

**Main Area of Concern**

- Our main are of concern is focusing on the gameplay to function properly as a whole.

## 5. Code Coverage

**Code Coverage Estimation**

- We believe these tests will cover anywhere from 70%-80% of our code.
- This is because there is a lot of static code that isn't necessarily testable like styling for instance.

## 6. System-Level (End-to-End) Tests

Below are our system-level tests which simulate complete user journeys through our application. The tests utilize our React/Express.js application routes, ensuring that navigation through pages such as authentication, campaign management, and gameplay occurs as expected.

### Test Case 1: User Authentication

- **Sub-Case 1.1: Sign Up**

  - **Route:** `/create_account`
  - **Steps:**
    1. Navigate to the application URL and go to the `/create_account` page.
    2. Click the "Sign Up" button/link.
    3. Enter a unique username/email and password.
    4. Submit the sign-up form.
  - **Expected Outcome:**
    - The user account is created successfully.
    - The user is automatically logged in.
    - The user is redirected to the main application area `/main_menu`.
    - A success message is displayed.

- **Sub-Case 1.2: Log In**

  - **Route:** `/`
  - **Steps:**
    1. Navigate to the application URL (`/`).
    2. Click the "Log In" button/link if not immediately visible.
    3. Enter credentials for an existing user.
    4. Submit the login form.
  - **Expected Outcome:**
    - The user is logged in successfully.
    - The user is redirected to the main application area (e.g., `/main_menu`).
    - The UI reflects the logged-in state (e.g., displays main menu).

- **Sub-Case 1.3: Log Out**

  - **Route:** Accessible from `/main_menu`
  - **Steps:**
    1. Log in to the application.
    2. Click the "Quit" button/link.
  - **Expected Outcome:**
    - The user is logged out.
    - The user is redirected to the login or home page (e.g., `/`).
    - The UI reflects the logged-out state.

- **Sub-Case 1.4: Access Control**
  - **Steps:**
    1. Log out or open an incognito window.
    2. Attempt to access a protected URL directly (e.g., `/campaign_list` or `/new_game`).
  - **Expected Outcome:**
    - The user is redirected to the login page.
    - An error message or notification indicates that the user must log in.

---

### Test Case 2: Campaign Management

- **Sub-Case 2.1: Create New Campaign**

  - **Route:** `/create_campaign`
  - **Steps:**
    1. Log in to the application.
    2. Navigate to the `/create_campaign` page via the New Game button on `/main_menu`
    3. Enter required campaign details
    4. Submit the campaign creation form.
  - **Expected Outcome:**
    - A new campaign entry is created in the database.
    - The user is redirected to the campaign list (e.g., `/campaign_list`) or directly into the newly created campaign.
    - The new campaign appears in the user's campaign list.

- **Sub-Case 2.2: View Campaign List**

  - **Route:** `/campaign_list`
  - **Steps:**
    1. Log in to the application.
    2. Navigate to the `/campaign_list` page.
  - **Expected Outcome:**
    - All campaigns created by the logged-in user are listed.
    - Relevant details are displayed for each.

- **Sub-Case 2.3: Load Existing Campaign**
  - **Route:** `/load_game`
  - **Steps:**
    1. Log in and navigate to the `/campaign_list` page.
    2. Select or click on an existing campaign.
  - **Expected Outcome:**
    - The main game interface loads
    - The game state (events, context) for the selected campaign is displayed—this may involve fetching the latest state or generating the initial scene if it is the first load.

---

### Test Case 3: Core Gameplay Loop

- **Sub-Case 3.1: Start New Game (First Load)**

  - **Route:** `/new_game`
  - **Steps:**
    1. Create a new campaign (refer to Test Case 2.1).
    2. Load the newly created campaign by navigating to `/new_game`.
  - **Expected Outcome:**
    - The server calls the Gemini AI (`loadMainGame` logic) to generate the initial scene based on campaign settings.
    - The UI displays the initial story context and player options (typically four options based on the prompt).
    - The generated game event is saved to the database.

- **Sub-Case 3.2: Player Turn (Making a Choice)**

  - **Route:** `/new_game` or remains in the current game session
  - **Steps:**
    1. Load an active campaign where options are available.
    2. Read the current context and options.
    3. Click/select one of the available options.
  - **Expected Outcome:**
    - The selected choice (and any previous context) is sent to the server (via the `generateResponse` mutation).
    - The server calls Gemini AI with the updated prompt.
    - A new JSON response containing the next story `context` and new `options` is received.
    - The UI updates to display the new context and options.
    - _(Assumption: The new game event/state is implicitly saved after the AI response—this must be verified.)_

- **Sub-Case 3.3: Continue Game (Subsequent Load)**
  - **Route:** `/load_game`
  - **Steps:**
    1. Play a few turns in a campaign (refer to Sub-Case 3.2).
    2. Log out and log back in (or refresh the page).
    3. Load the same campaign by navigating to `/load_game`.
  - **Expected Outcome:**
    - The game loads reflecting the latest saved state (including context and options from the last turn).

---

### Test Case 4: Error Handling & Edge Cases

- **Sub-Case 4.1: Invalid Campaign Load**
  - **Route:** `/load_game`
  - **Steps:**
    1. Log in.
    2. Manually manipulate the URL or enter an invalid campaign ID in the `/load_game` route.
  - **Expected Outcome:**
    - A user-friendly error message is displayed (e.g., "Campaign not found").
    - The user is either redirected to the campaign list or shown an error state in the UI.
- **Sub-Case 4.2: AI Service Failure**
  - **Route:** `/new_game`
  - **Steps:**
    1. Simulate a scenario where the Gemini API call fails during either the `generateResponse` or `loadMainGame` process.
  - **Expected Outcome:**
    - A user-friendly error message is displayed (e.g., "Failed to generate response, please try again.").
    - The application remains stable and does not crash.
    - The user may be allowed to retry the action, ensuring that failure in the AI service does not halt game progress.

Ryan's part of second draft (note: some are provided in screenshots from user manual, to run tests
go to client and run npm test, otherwise go to finalGame root and run npm run test)

## Login System Validation

- Verified authentication flows with both valid and invalid credentials
- Tested error messaging and form validation for login/registration
- Confirmed proper state management between authenticated/unauthenticated states

## Game Flow and Navigation

- Tested the entire user journey from login through campaign creation, gameplay, and saving progress
- Validated that critical game components like the dice roller and action selection functioned correctly
- Ensured navigation between different game sections (main menu, campaign list, gameplay) worked seamlessly

## UI Component Behavior

- Implemented comprehensive tests for the Settings page with theme switching functionality
- Verified that the "Quit" button properly unauthenticates users and returns them to the login screen
- Enhanced error message display with animations and styling for improved user feedback

## Modal Interactions

- Tested complex modal interactions including dice rolling popups and level-up notifications
- Verified that modals could be dismissed and wouldn't interfere with core gameplay

## What We Learned

Through our testing process, several important insights emerged:

## Modal Handling Challenges

- Discovered that modal overlays could intercept click events, preventing proper test execution
- Learned that DOM structure and z-index management are critical for reliable UI testing

## Error Messaging Effectiveness

- Found that default browser alerts provided insufficient user feedback for authentication failures
- Determined that styled, in-context error messages significantly improved user experience

## State Management Complexities

- Identified potential race conditions when loading saved games with asynchronous data
- Discovered edge cases where component state wasn't properly refreshed when navigating between pages

## Testing Resilience Requirements

- Recognized the need for multiple fallback approaches in test selectors to handle UI variations
- Found that direct DOM manipulation sometimes provides more reliable test automation than standard selectors

# What Was Fixed

Based on our testing insights, we implemented several important fixes:

## Enhanced Error Handling

- Replaced basic browser alerts with styled, theme-aware error messages for login failures
- Added shake animations to draw attention to error states, improving user experience
- Implemented proper error state management with automatic clearing on retry

### **Dice Roll Modifier Display**

- **Issue**: The dice roll result text and the actual modifier used in calculations could mismatch. Previously, the result message fell back to `diceRollResult.modifier || 0`, while the real math used `currentModifier`. This caused confusion for players trying to understand how the final roll total was computed.
- **Fix**: We replaced references to `(diceRollResult.modifier || 0)` with the correct `currentModifier`, ensuring the displayed roll total and the computed total both match. Now, the user can clearly see `diceRollResult.value + currentModifier` in the game log/message.
- **Result**: Players now see consistent, accurate totals on every dice roll, preventing confusion and maintaining transparency in gameplay outcomes.

## Improved Test Resilience

- Developed sophisticated modal detection and dismissal logic for automated tests
- Implemented multi-layered selector strategies with progressive fallbacks for UI interactions
- Added direct DOM manipulation capabilities to bypass overlay issues during testing

## Edge Case Management

- Added robust fallback options for campaign loading when data is partially available
- Ensured proper game state initialization even when backend responses are incomplete
- Improved key prop usage in React components to force proper re-rendering when needed

## Authentication Flow Refinement

- Ensured the "Quit" button properly clears authentication state and redirects users
- Improved form validation to prevent invalid submission attempts
- Enhanced the visual feedback cycle during authentication attempts

# Eh The Moo's part of second draft

## What I Did: Campaign Management Testing

### Sub-Case 2.1: Create new Campaign

- Logged into the application successfully.

![Login Screen](./screenshots/login.png)

- Navigated to /create_campaign via the New Game button on the /main_menu.

- Filled out all required fields in the campaign creation form (e.g., campaign name, description, etc.).

![Create Campaign Screen](./screenshots/campaign.png)

![Create Character Screen](./screenshots/character.png)

- Submitted the form.
- Verified that:
  - A new campaign was created and stored in the database.
  - I was redirected appropriately (to /campaign_list).
  - The new campaign appeared in the campaign list.

### Sub-Case 2.2: View Campaign List

- Logged in and navigated to /campaign_list.
- Confirmed that all previously created campaigns (including the newly created one) were visible.
- Verified that relevant campaign details (e.g., title, creation date, etc.) were displayed correctly.

![Load Game Screen](./screenshots/loadGame.png)

### Sub-Case 2.3: Load Existing Campaign

- Logged in and accessed /campaign_list.
- Clicked on an existing campaign entry.
- Confirmed that:
  - The main game interface loaded successfully.
  - The correct campaign data was loaded—either the most recent state or an initial state if the campaign was being loaded for the first time.
  - The campaign context (e.g., story intro, character setup, etc.) was displayed as expected.

## What I Did: Core Gameplay Loop Testing

### Sub-Case 3.1: Start New Game (First Load)

- Created a new campaign successfully (per Test Case 2.1).
- Navigated to /new_game to begin the campaign.
- Verified the following:
  - The server called the Gemini AI (loadMainGame logic) to generate the initial scene.
  - The initial story context was displayed with a clear narrative and multiple player choices (four options).
  - The generated event was successfully stored in the database.

![Gameplay](./screenshots/gameplay.png)

### Sub-Case 3.2: Player Turn (Making a Choice)

- Loaded an active campaign session on /new_game.
- Read the displayed story context and reviewed the player options.
- Selected an option to proceed with the next action in the story.
- Confirmed that:
  - The selected choice and prior context were sent to the server via the generateResponse mutation.
  - The Gemini AI was invoked with the updated prompt.
  - A new story event (JSON response) was received and rendered.
  - The UI updated properly with the new context and a fresh set of choices.
  - The updated game state appeared to be saved automatically (further backend verification recommended for confirmation).

### Sub-Case 3.3: Continue Game (Subsequent Load)

- Played several turns in the campaign.
- Logged out and logged back in.
- Navigated to /load_game and selected the previously played campaign.
- Verified that:
  - The game resumed from the most recent saved state.
  - The story context and options from the last played turn were loaded correctly.
  - Gameplay continued seamlessly from where it left off.

![Skill Check](./screenshots/roll.png)

![Level Up](./screenshots/levelUp.png)

### Additional Validations

- Tested dice roller and ensured randomness and range were consistent.
- Confirmed action selection was responsive and updated the game state.
- Verified that the Level Up window triggered once the XP threshold was reached.
- Confirmed that player stats updated correctly post-level-up (e.g., Stats increase, ability point allocation, etc.).

### What Bug Was Fixed?

Dice Roller Triggering:

- Fixed an issue where the dice roll mechanic wasn't being activated consistently. The trigger now correctly responds to specific keywords or story events that require a dice roll, ensuring game mechanics are respected.
  Character Context Passing to AI:

- Resolved a bug where the character name and description were not being properly included in the prompt sent to the Gemini AI. This fix ensures the AI now receives full context, leading to more personalized and coherent story generation.

## What Carter Did

- Completed the [System-Level (End-to-End) Tests](#6-system-level-end-to-end-tests)
  - To run these tests yourself, go to `project/finalGame` and run the command `$ npm run tests`
- Fixed session storage

## What Parker Did

- Ensured themes and color schemes were consistent throughout the entire application.
- Ensured WCAG accessibility standards were met for all text and UI elements.
- Graceful error handling for API calls and user interactions.

## What Dillon Did

- Tested light and dark mode to make sure they were consistent throughout the application.
- Made sure help-page endpoint worked properly.
- Tested Quit Game endpoint

### Examples of Light/Dark Mode

![themeMenu](./screenshots/themeMenu.png)
![themeCampaign](./screenshots/themeCampaign.png)
