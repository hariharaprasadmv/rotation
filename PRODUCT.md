# Product Brief: Rotation

**Status:** V1 scope defined; key product decisions captured
**Working name:** Rotation  
**Product type:** Mobile-first web app

## Product vision

Help badminton groups move beyond coordinating attendance in chat: plan who is coming, run games smoothly, and share the work and cost of bringing shuttles fairly.

## Problem

Groups currently use messaging apps to collect availability, but those conversations do not help organizers manage players and games once people arrive. Game participation and shuttle contributions are also difficult to track over time. This can leave organizers doing the coordination manually and some players carrying more of the shuttle burden than others.

## Intended users

- **Group organizer:** Creates and manages a group, prepares sessions, assigns doubles games, and reviews player and shuttle history.
- **Group member:** Joins a group, responds to availability requests, plays in sessions, and contributes player feedback and shuttle history.

Groups are private and invite-only. A group has one owner and may have multiple admins. Owners and admins manage the roster and invite members with links or codes that expire after seven days and can be revoked. Owners can appoint and remove admins or transfer ownership.

## Product goals

1. Make group membership and session attendance easy to manage.
2. Help organizers run doubles games as the session happens.
3. Keep game assignments under organizer control while making participation history visible.
4. Make shuttle contributions transparent and distribute assignments fairly over time.
5. Provide a mobile-friendly experience suitable for use courtside.

## V1 scope

### Groups and players

- Create a private badminton group and maintain its member roster.
- Let the group owner or an admin invite members and manage the roster.
- Let invited members join through a private invite link or code that expires after seven days and can be revoked.
- Support one owner and multiple admins; the owner can appoint or remove admins and transfer ownership.
- Keep each group's members, sessions, and history associated with that group; members should only access groups they belong to.

### Availability and sessions

- Create a session with a date, time, venue, and optional notes.
- Let members respond Available, Maybe, or Unavailable.
- Show the organizer responses and let them manage attendance as players arrive.

### Doubles game management

- Focus on doubles in v1; keep singles as a later product phase.
- Let the organizer manually assign four players to a doubles game and record who played.
- Support multiple courts and games in a session, associating each game with its court.
- Record each member's games played and show the count in group history.
- Do not automatically create teams or assign players based on ability in v1.

### Player ability

- Let players provide a self-assessment and private feedback about other players.
- Use Beginner / Intermediate / Advanced levels.
- Make feedback visible to the organizer, including who submitted it; other members do not see peer feedback.
- Let the organizer set the working ability level and consider it when manually assigning games.
- Do not publish player ratings or use them to automatically assign teams.

### Shuttle assignment and history

- Assign one player to bring a shuttle for each game.
- Select from players present who have the fewest recorded shuttle contributions; randomize when players are tied.
- Let the organizer override an assignment and record both the assigned player and who actually brought the shuttle.
- If no shuttle was brought, let the organizer record that outcome; it does not count as a contribution.
- Let the organizer correct session records after a session.
- Show actual shuttle contributions alongside games played for each member.

## V1 acceptance criteria

- An owner or admin can create a private group and manage its roster; the owner can manage admins and transfer ownership.
- An owner or admin can issue a revocable invitation link or code that expires after seven days.
- A member can submit an availability response for a session.
- An organizer can create a session, see responses, and manage attendance.
- An organizer can manage multiple courts, assign four players to a doubles game on a court, and record participation.
- Members can provide self- and peer-feedback on a Beginner / Intermediate / Advanced scale; only the organizer can see peer-feedback and its submitter.
- The app assigns a shuttle-bringer from attending players with the fewest recorded contributions, randomizing ties, and lets the organizer change the assignment and record the actual contributor or that no shuttle was brought.
- The group can see each member's games played and actual shuttle contributions.
- An organizer can correct game and shuttle records after a session.
- Sessions have no enforced player limit or RSVP deadline in v1.

## Initial success measures

Instrument these measures before setting numerical targets:

- Groups created and sessions run.
- Share of session members who submit availability.
- Share of sessions with attendance, games, and actual shuttle contributions recorded.
- Whether members and organizers can see the per-member games-played and shuttle-contribution history.
- Distribution of shuttle contributions across active members over time.

## Out of scope for V1

- Session player limits and RSVP deadlines.
- Singles game management.
- Automatic team or player assignment.
- Match scoring, rankings, or tournament management.
- Public group discovery.
- Installable Progressive Web App features; v1 is a responsive mobile website.
- Replacing general-purpose group chat.

## Product principles

- **Organizer-led:** The app supports the organizer's decisions rather than taking control of game assignments.
- **Fair and transparent:** Explain how shuttle assignments are made and let groups see the recorded history.
- **Mobile-first:** Optimize the core session workflow for a phone at the court.
- **Private by group:** Members should only access the groups and histories they are authorized to see.

## Deferred product decisions

- Session player limits and RSVP deadlines may be added after v1.
- Detailed UI behavior, error handling, and reporting will be specified during implementation planning.

## Delivery direction

This brief defines the product, not the technical design. See [USER_JOURNEYS.md](./USER_JOURNEYS.md) for user workflows and [TECHNICAL_DESIGN.md](./TECHNICAL_DESIGN.md) for the proposed architecture and deployment approach using Supabase, Netlify, and GitHub.
