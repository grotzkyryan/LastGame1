# **High Level Design**

## Outline

_Introduction_

_Architecture_

- Platform
- Technologies

_User Interface_

- Branding
- Flow of data

_Components_

- Interactions between front-end and backend
- Pieces of the project that can be worked on concurrently

_Internal Interfaces_

_External Interfaces_

\*Data design\*

## Introduction

This high-level design document serves as a design outline for the upcoming adventure game ????. It will be used by developers during the development process to keep the bigger picture in mind. It will also be used by stakeholders to have a reference point in the progress of development.

## Architecture

### Overview

This is a client-server architecture, where the client is a web application that will render the game for the user and the server is a game engine that will handle the logic of the game.

### Technology Stack

- ReactJS with TypeScript (Client)
  - Popular front-end library for building user interfaces.
  - Many packages are available as well as lots of documentation.
- ExpressJS with TypeScript (Server)
  - Popular back-end framework for building APIs.
  - Many packages are available as well as lots of documentation.
- DATABASE?
- AI?

### Strengths and Weaknesses

#### Strengths

- Using TypeScript for both the client and server allows for strong type safety up and down the stack. There is also no need to change your thinking model based on langauge if switching between the frontend and backend.
- Modern stack with a lot of documentation and packages available for both the client and server.

#### Weaknesses

- Typescript is doesn't have as much tooling for AI tuning and optimization as python does.
- Many features do have to be implemented manually not coming prebuilt.

## Modules

### User Management Module

- Manges registration, login, and authentication/authorization of users.
- Responsiblities:
  - User registration
  - User login
  - User authentication/authorization
  - Profile management
- Components:
  - Authentication Service: Handles user registration, login, and authentication/authorization.
  - User Service: Handles user profile management.

### Game Management Module

- Manges game creation, choices, and progress.
- Responsiblities:
  - Game creation
  - Character creation
  - Game retrieval
  - Game choice management
  - Game progress management
  - Game saving
- Components:
  - Game Service: Handles game creation, character creation, choices, progress, retrieval, and saving.

## Data Design

### Database Design

#### User Table

- Stores information about each user.

| Field     | Type      | Description                           |
| --------- | --------- | ------------------------------------- |
| id        | string    | Unique identifier for the user        |
| name      | string    | Name of the user                      |
| email     | string    | Email of the user                     |
| googleId  | string    | Unique Google identifier for the user |
| createdAt | timestamp | Time the user was created             |
| updatedAt | timestamp | Time the user was last updated        |

#### Game Table

#### Item Table

#### Character Table

#### Enemy Table
