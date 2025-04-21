# Sprint Summaries

# Sprint 0

## Meeting Minutes

### Sunday Jan 19th

Attendees: Everyone

Meeting was to all agree on what the idea was going to be for our project, and then discuss that idea. We agreed that we'd each make a branch of our requirements doc and try to fill it out a little bit. With the idea that we can discuss what different things each person put and then merge our branches back into the master.

### Thursday Jan 23rd

Attendees: Dillon and Carter couldn't make it because of time restraints

Meeting was to read through everyone's different versions of the requirements doc, and then merge them all together into the master. Once this was done, the sections were then assigned to different people to refine and fill out.

### Monday Jan 27th

Attendees: Everyone

During the meeting we proofread the whole document, did the MoSCoW analysis for each requirement, and made the use case diagram. I then took time after the meeting to push our changes and add the use case diagram image.

## Hours Spent

I didn't keep track of the hours spent by each member because I didn't realize that was something I need to do. I apologize if this came up in class, I've been sick and had to miss the past week of school. I would estimate that everyone spent about the same amount of time on this sprint, except for me. I spent the most time because I'm the sprint leader so I spent extra time creating the discord, planning and leading meetings, and doing the sprint summary.

## Tasks Worked on in the sprint

- Functional Requirements: Zane, Parker
- Nonfunctional Requirements: Hans, Eh The Moo Htoo
- Business Requirements: Ryan
- User Requirements: Dillon
- Identification of User Classes/User Stories: Carter
- Use case diagram: Hans

All tasks were completed

## Rejected Tasks

Since this was the first sprint, we weren't very ambitious, so there's no tasks that were rejected.

## Other

Upon final read of the requirements document, there was a lot of unexpected typos and sentences that don't make sense. There was also a bit of miscommunication with some of the members because they weren't able to attend one of the meetings, it wasn't a bit deal and was easily fixed. I'd say that this sprint was pretty successful and I think it gives us a good start to work off of. I'm also confident that all of our members put in equal effort.

# Sprint 1

Our process for design was pretty simple: We split into two teams - frontend and backend
The frontend team was over UI and UX. They answered the following questions: 
- What kinds of pages are needed? 
- What information do users need to see? 
- What kind of info will the user input? 
- What settings and accessibility options should users have access to? 
- What frameworks are we going to use? What actions will the user take?
And so on. 

The backend team had a few more people, and was in charge of the AI and database. They answered questions such as: 
- What data needs to be stored? How will we store it? 
- In what ways will the AI interact with data? 
- How can we ensure that our AI is consistent in responding to the user and performing certain actions? 

Once we were divided into those two teams, we met separately in those teams to continue forward. Each team met individually and divided their work between their team members.
As the high-level deadline approached, we met again as a full team and went over the draft we had. We made some small adjustments there. 

The night it was due, I went in and wrote any missing content and made the structure consistent and more readable.

We then followed a similar process for the low-level design - meeting separately as needed (though most people just did the low-level versions of what they did for the high-level document), then meeting together on Sunday to discuss any snags we came across. Then, we finalized our changes on Monday by merging everybody's content branches and making the content and structure more consistent.

## Victories and Setbacks
The process went relatively smooth, but here are some walls that we hit: Getting our feedback for our requirements document was a pretty big blow. We had a good amount of energy going into the high-level planning and were working hard, but we were starting to hit roadblocks just before we got the feedback. We were already feeling a little stressed, so the news that we were at the bottom hit pretty hard and ended up being more discouraging than motivating.

That being said, I think we've bounced back from that discouragement. We came together pretty well to finish the low-level design, and we had some good meetings together. 

A few expressed that it seems paralyzing to have such an open structure for this project. It's exciting, but also a lot to take in - figuring out our own "requirements" and having the project be whatever we want it to be. 

And I get that - it's hard to know how ambitious we can be, especially considering 1) our collective current experience and 2) the fact that yes, we are full-time students that have a lot of other things to worry about.

## Incomplete Tasks
Speaking of ambition, I do think we all have the feeling that we might be a little in over our heads in leaning into AI so heavily, but we are excited for the challenge. 

There are a lot of aspects of that challenge that I believe are hard because they are difficult to conceptualize without having an extensive prototype. So there are definitely some holes in our design when it comes to that, as the shorter design time didn't give us a ton of room to experiment with that a lot before this development phase. 

That being said, we were able to get a lot of specifics for the other parts of our game sorted out. That way, we should be able to dedicate lots of development resources on fine-tuning the AI prompting and text generation to get it the way we want it.


# Sprint 2

### Dates, Times, and Topics
| Date        | Time   | Attendees                                 | Topics Covered                                        |
|-------------|--------|-------------------------------------------|-------------------------------------------------------|
| Thu, Feb 20 | 8 P.M  | Back-End Team & Front-End Team            | Introductory Meeting                                  |
| Wed, Feb 26 | 9 A.M  | Back-End Team & Front-End Team            | Work Day – Reserved Meeting Room to Collaborate       |
| Sun, Feb 23 | 8 P.M  | Back-End Team & Front-End Team            | Establish & Finalize Very Basic Prototype |

Attendees:
* Eh The Moo
* Ryan
* Zane
* Hans
* Parker
* Carter
* Dillon

> **Note**: We faced some scheduling issues toward the end because my MacBook had to be checked in for repair. Despite this, everyone did their best to coordinate times so that no one fell behind.

---

## Task Assignments

### Back-End Team
**Members**: Carter, Eh the Moo Htoo, Hans, Zane  
**Focus**: 
- Text box functionality.  
- Full A.I. client.  
- Some sort of authentication.

| Task                                                       | Assigned To        | Status   |
|------------------------------------------------------------|--------------------|----------|
| Finalized Stack                                            | Carter, Zane       | Done     |
| Obtain Gemini 2.0 API Key                                  | Hans               | Done     |
| Implement Working Gemini 2.0 Integration in Stack          | Eh the Moo         | Done     |
| User Authentication                                        | Carter, Zane       | Done     |
| Implement Prisma as Game Database                          | Zane               | Done     |
| Train Gemini 2.0                                           | Eh the Moo, Hans   | Done     |
| Explore Feasibility of Partitioning Storage Buckets (Maybe)| Zane               | Tabled   |

### Front-End Team
**Members**: Parker, Ryan, DJ  
**Focus**: 
| Task                                                           | Assigned To       | Status   |
|----------------------------------------------------------------|-------------------|----------|
| Basic Dynamic Game Pages                                       | Parker, Ryan, DJ  | Done     |
| Enhance the CSS and Design of the Game Pages                   | Parker, Ryan,   | Done     |
| Integrate Starting Values (e.g., Character Names) into Database| Parker, Ryan,   | Done     |
| React Components? (Maybe)                                      | All FrontEnd              | Tabled   |


---

## Summary
- **No tasks were left unfinished**—every assigned task was completed.
- **No tasks were particularly difficult** to the point of blocking progress; the main challenge was scheduling meeting times that fit everyone’s availability.  
- My MacBook’s repair at the end of the sprint was an unforeseen issue, but everyone adapted well.  
- The team remained **cooperative, proactive, and not at all lazy**—each member contributed to the final deliverables.


# Sprint 3
## Meeting minutes
### March 5, 2025
Attendees:
* Eh The Moo
* Ryan
* Zane
* Hans
* Parker
* Carter
* Dillon

Topics covered:
* I created a google docs with tasks that I thought would be possible for this sprint.
* Each team member selected tasks to work on based on their skills and availability.

Meeting length:
* 1.5 hours

### March 17, 2025
Attendees:
* Eh The Moo
* Ryan
* Hans
* Parker
* Carter

Topics covered:
* Reviewed progress and discussed completed and in-progress tasks.
* Continued working on assigned tasks and identified any blockers.

Meeting length:
 * 1.5 hours

### March 19, 2025
Attendees:
* Eh The Moo
* Ryan
* Hans
* Parker
* Carter

Topics covered:
* Shared updates on ongoing tasks.
* Discussed next steps and what to focus on for the final push in Sprint 3 Summary.

Meeting length:
* 1.5 hours

### March 23, 2025
Attendees:
* Eh The Moo
* Ryan
* Hans
* Parker
* Carter

Topics covered:
* Shared updates on ongoing tasks.
* Discussed next steps and what to focus on for the final push in Sprint 3 Summary.
* Discussed what to do for the presentation.

Meeting length:
* 30 minutes

## Number of hours spent by each team member per task
* NavDrawer:
    * Parker
    * 1 hour

* Icon library setup:
    * Parker
    * 20 minutes

* Multiple drawers for differnt menus:
    * Parker
    * 2 hours

* User authentication:
    * Carter
    * 2 hours

* Debugging:
    * Carter
    * 4+ hours

* Helped with TypeScript:
    * Carter
    * 4+ hours

* Create Campiagn:
    * Zane/Parker
    * 3 hours

* Create the create account page (frontend):
    * Ryan
    * 30 minutes

* Create the create account page (backend):
    * Zane
    * 1 hour

* Create the show campaign page (frontend):
    * Ryan
    * 1 hour

* Redid css to match Figma presentation for game page and sign in page:
    * Ryan 
    * 6 hours

* Json, 4 options for player:
    * Ryan
    * 6 hours

* Memory Management:
    * Hans
    * 6 hours

* lazy-loading function loadGeminiClient():
    * Hans
    * 2 hour

* Stats page componenet, update css:
    * Ryan
    * 30 minutes

* DND contexts for AI:
    * Eh The Moo
    * 3 hours

* campaign load to main game page:
    * Eh The Moo
    * 2 hours

* main game page chat auto scroll:
    * Eh The Moo
    * 30 minutes

* edits main game page so that the chat and 4 options don't overlap:
    * Eh The Moo 
    * 1 hour

* create a function that sends the ai endpoint the setting and caracter from the campaign model:
    * Eh The Moo
    * 2 hours

* Dice roll:
    * Dillon
    * Still in progress

## Rejected tasks (if any)
* None

## The disposition of incomplete tasks:
* User roll dice based on the scenario given by the AI:
    * We did not have time to work on this task, we decided it was best to push it to the next sprint

* Backend Integration (Stats and Inventory)
    * We got the campaign working, but saving functionality and full backend integration remains incomplete.
    * Will be prioritized in the next sprint

* Text-to-Speech (with John Cena as the Dungeon Master)
    * Didn't have time for but will push to next sprint.

* Save game
    * We were not able to get the campaign to start working till the later half of the sprint.
    * Will be prioritized in the next sprint.


## Interesting notes about your work, funny anecdotes, victories, setbacks, etc.
* Setbacks:
    * Late functionality with campaign saving delayed progress on some backend tasks.
    * Debugging and ensuring the AI endpoint handled complex D&D context required more time than anticipated.


# Sprint 5


## 1. Hours Spent per Task by Team Member

| **Team Member / Task** | **Task Description**                                                                                           | **Hours Spent**  |
|------------------------|---------------------------------------------------------------------------------------------------------------|------------------|
| **Ryan**               | - Creating the React component testing<br>- Fixing errors in code/testing<br>- Fixing UI elements<br>- Quit button functionality (unauthenticate and return to login)<br>- Simpler settings page update         | 5 + 2 + 1 + 0.5 + 0.5 = **9 hours** |
| **Eh The Moo**         | - Dice roller bug<br>- Test Case 2<br>- Test Case 3                                                           | 2 + 2 + 2.5 = **6.5 hours** |
| **Hans**               | - Manual Testing (Tests 1 & 4) *(Completed)*<br>- Fixing dice roller modifier display                          | **6 hours** |
| **Parker**             | - Theming & initial points functionality *(previous work)*<br>- Continued integration of themes/color schemes and ensuring WCAG accessibility compliance                  | **5 hours** |
| **Carter**             | - Bug Fix: Ensure authorized users do not become unauthorized on protected pages <br>- End-to-end testing and fixed session storage                                            |  **5 hours** |
| **Zane**               | - Documentation (User’s Manual and Testing Design Report Second Draft)<br>- Additional document updates (documentation, planning docs, manual)                                    | 2 + **3 hours**  |
| **Dillon**             | - More prominent error messaging on log-in page **<br>- Error handling improvements                                             | **5 hours**  |

*Note: Hours listed for previous contributions are maintained; the additional hours in each row reflect the new tasks added to the sprint.*

---

## 2. Tasks Worked on in the Sprint

### 2.1 Bug Fixes
- **Ensure authorized users do not become unauthorized at authorized pages**  
  - *Accepted by:* Carter  
  - *Status:* Completed ✅

- **Dice roll not triggered due to not picking up keywords**  
  - *Accepted by:* Eh The Moo  
  - *Status:* Completed ✅

- **Fixing dice roller modifier display**  
  - *Accepted by:* Hans  
  - *Status:* Completed ✅

- **Theming Consistency & Display of Initial Points**  
  - *Accepted by:* Parker (theming) and Ryan (initial points functionality)  
  - *Status:* Completed ✅

- **Quit Button Functionality (unauthenticate and return to login screen)**  
  - *Accepted by:* Ryan  
  - *Status:* Completed ✅

- **More Prominent Error Messaging (Log-in page with incorrect credentials)**  
  - *Accepted by:* Dillon  
  - *Status:* Completed ✅

- **Error Handling Improvements**  
  - *Accepted by:* Dillon  
  - *Status:* Completed ✅

- **Simpler Settings Page Update**  
  - *Accepted by:* Ryan  
  - *Status:* Completed ✅

### 2.2 Testing Tasks

#### Manual Testing
- **Test First-Time User Experience**  
  - *Details:* User signs up, starts the game, and goes through the testing workflow  
  - *Accepted by:*  
    - Eh The Moo (Test Cases 2 & 3)  
    - Hans (Tests 1 & 4)  
  - *Status:* Completed ✅

#### Unit Testing (React Components)
- **React Component Tests**  
  - *Accepted by:* Carter & Ryan  
  - *Status:* Completed ✅  
- **React Component Install Review**  
  - *Note:* Adjustments to package configuration (see branch for details)  
  - *Status:* Completed ✅

#### End-to-End Testing
- **Vite Test – Running the Entire Application**  
  - *Accepted by:* Dillon and Carter  
  - *Status:* Completed ✅

- **Session Storage Fixes**  
  - *Accepted by:* Carter  
  - *Status:* Completed ✅

#### Documentation & Code Fixes
- **Documentation Updates (User’s Manual, Testing Design Report Second Draft, planning docs)**  
  - *Accepted by:* Zane  
  - *Status:* Completed ✅
- **General Code Polish and Error Corrections**  
  - *Accepted by:* Everyone (collaborative effort)  




---

## 3. Rejected Tasks

- **Ensure unauthorized access triggers proper tRPC error messages**  
- **Add regression tests for past bugs (e.g., XP not updating on skill check failure)**  
- **Test rendering with missing or malformed props to ensure graceful fallback behavior**

**Reasoning:**  
These tasks were not chosen for this sprint because the team determined that the time and complexity involved outweighed the immediate benefit. In light of the sprint’s high-priority fixes and testing coverage, these tasks were set aside for future consideration.

---

## 4. Disposition of Incomplete Tasks

- **Pending Tasks:**
  - **Help Page Small Version Integration:**  
    - *Disposition:* Waited for Zane to complete the corresponding documentation; to be revisited once the documentation is finalized.
  - **More Prominent Error Messaging & Error Handling Improvements:**  
    - *Disposition:* Work remained in progress over sprint with iterative improvements planned in the current sprint.

- **Task Organization:**  
  - No incomplete tasks were further broken down into smaller tasks during this sprint.
  - No tasks have been formally pushed off to the next sprint or canceled; the incomplete items continue to be prioritized based on resource availability.

---

## 5. Additional Notes

- **Team Observations:**  
  - The interconnected nature of our backend and frontend modules made testing particularly challenging; isolating individual components for thorough testing remains an ongoing struggle.

- **Victories:**  
  - Successful resolution of key bug fixes and robust collaboration on manual, unit, and end-to-end testing tasks.
  - The addition of session storage fixes and enhanced testing coverage improved overall system stability.

- **Setbacks:**  
  - The error handling improvements and major code refactoring required more time than initially anticipated.  
  - Some tasks were deprioritized as their implementation complexity did not justify their impact on the current sprint goals.

---
