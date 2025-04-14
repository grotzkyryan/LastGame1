# User Manual

## **Overview**

The Ultimate Last Game is an online Dungeons & Dragons experience that allows players to create and level up their own characters and play campaigns of any genre with infinite storylines. The game is designed to be easy to use and accessible to players of all skill levels, so no previous D&D experience is needed!

This manual will help you through the steps to make an account and start a game so you can start playing right away. It will also help you with any issues you may encounter while playing the game.

### Table of Contents

- [Logging in/Signing up](#logging-insigning-up)
- [Main Menu](#main-menu)
- [New Game](#new-game)
- [Load Game](#load-game)
- [Gameplay](#gameplay)
- [Settings](#settings)
- [Help](#help)
- [Quit](#quit)

## **Features and Functions**

## **FAQs**

1. Can I play the game offline?
   - No, this game does all of it's AI processing so it requires you to be online.
2. Are there any system requirements?
   - No, the game is designed to run on any computer with a web browser.
3. Can I play with friends?
   - Currently, the game is single player only. However, we are working on adding multiplayer functionality in the future.
4. How do I save my game?
   - See the [Gameplay](#gameplay) section for information on saving your game.
5. Can I play on my phone?
   - Possibly, this game has been exclusively tested on a computer. However, it should work on any device with a web browser.
6. What do I do if I forget my password?
   - At the moment there's no functionality to recover/reset your password.
7. How do I report a bug?
   - See the [Contact Us](#contact-us) section for contact information. Send us a message with a description of the bug and any steps to reproduce it. We will get back to you as soon as possible.

## **Troubleshooting**

1. **Game Won't Load**

   - Ensure you have a stable internet connection.
   - Clear your browser cache and refresh the page.
   - Try using a different browser.

2. **Login Issues**

   - Double-check your username and password.
   - Ensure Caps Lock is off.
   - If you suspect an account issue, contact support.

3. **Game Freezes or Crashes**

   - Refresh the browser tab.
   - Close other tabs or applications to free up system resources.
   - Restart your browser or device.

4. **Graphics or Display Issues**

   - Adjust your browser zoom settings.
   - Switch between Light and Dark mode in the Settings menu.
   - Update your browser to the latest version.

5. **Other Issues**
   - Restart the game and try again.
   - If the issue persists, contact support with a detailed description.

## **Getting Started**

### Logging In/Signing Up

// Login screen image

This is the first screen you will see when you open the game. If you have an account, enter your username and password to log in. If you do not have an account, click on the "Don't have an account?" button.

// create account screen image

When on the create account screen, enter your desired username, email, password, and enter your password again to make sure it's exactly what you want. Click the "Create Account" button to create your account. You will be automatically logged in and taken to the main menu.

### Main Menu

Once you're logged in you'll be taken to the main menu. Here you can choose to start a new game, load a saved game, or access the settings and help menu.

#### New Game

This is where you prompt how you want your campaign to be and create your character. You can give your campaign a name, and then give a description of the location and genre you'd like your campaign to be in.

For your character, you give a description and are given x amount of points. With these points you can allocate them however you want between the different stats. This means that you could spread them evenly between the stats, or you could put all of them into one stat. Go to the [Gameplay](#gameplay) section to learn what the stats do.

#### Load Game

Here you will see a list of all your saved campaigns. Click on the one you want to load and it will take you to the game. If you have no saved campaigns, the list will be empty.

#### Gameplay

#### Settings

Currently the only setting available is Light/Dark mode. Click on which you prefer, light mode will give a white background to the rest of the game, and dark mode will give a black background.

#### Help

#### Quit

This button will sign you out and bring you back to the login screen.

## **Installation**

1. Clone the repo and navigate to the directory `project`
2. In your terminal, run `$ npm install` in the following directories:
   - `project/finalGame/apps/server`
   - `project/finalGame/apps/client`
   - `project/finalgame`
3. In `project/finalgame/apps/server`, run `$ npx prisma generate`
4. In `project/finalGame/apps/server`, create a `.env` file and add the following lines:
5. Run `$ npm run dev` in the `project/finalgame` directory to run the client and server concurrently.
6. Open your browser browser of choice and navigate to `http://localhost:5173` to access the game.

## **Contact Us**

Email: <zanebennion@gmail.com>
