# Project Testing Documentation

This document outlines the testing approach for the finalGame project.

## 1. Unit Tests Overview

**Testing Overview**

- tRPC Testing will ensure that we have type continuity between both the client and server parts of our software.
- Gameplay Testing will help us catch any unforseen bugs that could occur since this is the most recently developed portion of our project.
- Frontend Component Testing will be critical to seeing the UX is taken care of and the backend is supporting properly.
- Environment Testing will be the most comprehensive and the best gauge at the overall quality of the code achieving its functionality. 

## 2. Testing Challenges (Anticipated)

- **tRPC Integration Testing:** Ensuring the type-safe contract between the client and server is correctly implemented and handled during tests. This includes mocking tRPC procedures effectively and testing error propagation across the API boundary.
- **Testing Asynchronous Game Logic:** Game events and server responses are often asynchronous. Writing tests that reliably handle promises, timeouts, and the order of events requires careful test structure.
- **UI Component Interaction:** Testing frontend components to ensure they correctly display game state received from the server and properly trigger tRPC calls based on user interaction.
- **End-to-End Test Environment:** Setting up a reliable environment for end-to-end tests that includes running both the client and server, seeding initial data, and managing test isolation.

## 3. Problems Uncovered During Development (Manual Testing)

- **Errors to Debug:** 
  - **Gameplay:**
    1. Ensure that game calculations for dice roll is correct and between 1-20. 
    2. Debug prompts that require dice roll to ensure they are called every time.
  - **Exiting the Game:**
    1. Make sure the user is signed out of their account
    2. Have a solid redirection page and not a blank screen
  - **Settings:**
    1. Look over having differing color of text based on bg color of containers

## 4. Areas of Concern

**Main Area of Concern**

- Our main are of concern is focusing on the gameplay to function properly as a whole. 

## 5. Code Coverage

**Code Coverage Estimation**

- We believe these tests will cover anywhere from 70%-80% of our code. 
- This is because there is a lot of static code that isn't necessarily testable like styling for instance. 

## 6. System-Level (End-to-End) Tests

**Test Case 1: User Authentication**

- **Sub-Case 1.1: Sign Up**
  - **Steps:**
    1.  Navigate to the application URL.
    2.  Click the "Sign Up" button/link.
    3.  Enter a unique username/email and password.
    4.  Submit the sign-up form.
  - **Expected Outcome:**
    - User account is created successfully.
    - User is automatically logged in and redirected to the main application area (e.g., campaign list or dashboard).
    - A success message might be displayed.
- **Sub-Case 1.2: Log In**
  - **Steps:**
    1.  Navigate to the application URL.
    2.  Click the "Log In" button/link.
    3.  Enter credentials for an existing user.
    4.  Submit the login form.
  - **Expected Outcome:**
    - User is logged in successfully.
    - User is redirected to the main application area.
    - UI reflects logged-in state (e.g., shows username, logout button).
- **Sub-Case 1.3: Log Out**
  - **Steps:**
    1.  Log in to the application.
    2.  Click the "Log Out" button/link.
  - **Expected Outcome:**
    - User is logged out.
    - User is redirected to the login/home page.
    - UI reflects logged-out state.
- **Sub-Case 1.4: Access Control**
  - **Steps:**
    1.  Log out (or open an incognito window).
    2.  Attempt to access a protected URL directly (e.g., the main game interface or campaign list).
  - **Expected Outcome:**
    - User is redirected to the login page.
    - An error message might indicate the need to log in.

**Test Case 2: Campaign Management**

- **Sub-Case 2.1: Create New Campaign**
  - **Steps:**
    1.  Log in to the application.
    2.  Navigate to the "Create Campaign" section/page.
    3.  Enter required campaign details (e.g., theme/setting like "Dark Fantasy", character description).
    4.  Submit the creation form.
  - **Expected Outcome:**
    - A new campaign entry is created in the database for the user.
    - The user is redirected to the campaign list or directly into the newly created campaign.
    - The new campaign appears in the user's campaign list.
- **Sub-Case 2.2: View Campaign List**
  - **Steps:**
    1.  Log in to the application.
    2.  Navigate to the page displaying the user's campaigns.
  - **Expected Outcome:**
    - All campaigns created by the logged-in user are listed.
    - Relevant details (e.g., campaign name/theme) are displayed for each.
- **Sub-Case 2.3: Load Existing Campaign**
  - **Steps:**
    1.  Log in and navigate to the campaign list.
    2.  Select/click on an existing campaign.
  - **Expected Outcome:**
    - The main game interface loads.
    - The game state (events, context) for the selected campaign is displayed, potentially fetching the latest state or generating the initial scene if it's the first load.

**Test Case 3: Core Gameplay Loop**

- **Sub-Case 3.1: Start New Game (First Load)**
  - **Steps:**
    1.  Create a new campaign (Test Case 2.1).
    2.  Load the newly created campaign (Test Case 2.3).
  - **Expected Outcome:**
    - The server calls the Gemini AI (`loadMainGame` logic) to generate the initial scene based on campaign settings.
    - The initial story context and player options (likely 4 options based on prompt) are displayed in the UI.
    - The generated event is saved to the database.
- **Sub-Case 3.2: Player Turn (Making a Choice)**
  - **Steps:**
    1.  Load an active campaign where the player has options.
    2.  Read the current context and options.
    3.  Click/select one of the available options.
  - **Expected Outcome:**
    - The selected choice (and potentially previous context) is sent to the server (`generateResponse` mutation).
    - The server calls Gemini AI with the updated prompt.
    - A new JSON response containing the next story `context` and new `options` is received from the server.
    - The UI updates to display the new context and options.
    - _(Assumption: The new game event/state is implicitly saved after the AI response - verify this)_
- **Sub-Case 3.3: Continue Game (Subsequent Load)**
  - **Steps:**
    1.  Play a few turns in a campaign (Sub-Case 3.2).
    2.  Log out and log back in (or refresh the page).
    3.  Load the same campaign again (Test Case 2.3).
  - **Expected Outcome:**
    - The game loads reflecting the latest saved state (the context and options from the last turn played).

**Test Case 4: Error Handling & Edge Cases**

- **Sub-Case 4.1: Invalid Campaign Load**
  - **Steps:**
    1.  Log in.
    2.  Attempt to load a campaign ID that doesn't exist or doesn't belong to the user (e.g., by manipulating the URL if possible).
  - **Expected Outcome:**
    - A user-friendly error message is displayed (e.g., "Campaign not found").
    - The user is likely redirected or the UI shows an error state.
- **Sub-Case 4.2: AI Service Failure**
  - **Steps:**
    1.  (Difficult to reliably reproduce) Simulate a scenario where the Gemini API call fails during `generateResponse` or `loadMainGame`.
  - **Expected Outcome:**
    - A user-friendly error message is displayed (e.g., "Failed to generate response, please try again.").
    - The application remains stable and doesn't crash. The player might be allowed to retry the action.
