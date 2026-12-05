# User Journeys: Rotation V1

These journeys describe the intended user experience for the scope in [PRODUCT.md](./PRODUCT.md). They are workflow-level requirements, not screen designs.

## 1. Create a private group

1. A person creates an account and creates a badminton group.
2. They become the group's owner.
3. The owner invites other players with a private link or code that expires after seven days.
4. An invited player signs in, accepts the invite, and becomes a group member.
5. The owner can appoint or remove admins, revoke invitations, manage the roster, and transfer ownership.

**Expected result:** Only group members can access that group's sessions, roster, and history.

## 2. Plan a session and collect availability

1. An owner or admin creates a session with a date, time, venue, and optional notes.
2. Group members respond Available, Maybe, or Unavailable.
3. The organizer reviews responses and marks who is attending when players arrive.
4. The organizer can still manage attendance if a response changes or someone arrives unexpectedly.

**V1 boundary:** There is no enforced player limit or RSVP deadline.

## 3. Run doubles across courts

1. The organizer opens the session and sees attending players and available courts.
2. For each game, the organizer selects four attending players and a court.
3. The organizer considers the members' working ability levels and confirms the assignment.
4. The app prevents a player from being assigned to overlapping active games.
5. When a game is complete, the organizer records the players who participated.
6. The organizer may correct the record after the session.

**V1 boundary:** The app does not score games or automatically choose teams. Singles are not supported.

## 4. Review player ability

1. A member can submit a Beginner, Intermediate, or Advanced self-assessment.
2. A member can provide feedback about another member using the same scale.
3. The organizer can see the feedback and who submitted it; other members cannot see peer feedback.
4. The organizer sets or updates the working ability level used when manually organizing games.

**Expected result:** Ability information supports organizer decisions without becoming a public rating or automatic team-selection rule.

## 5. Assign and record shuttle contributions

1. For a game, the app considers the session's attending players and their recorded actual shuttle contributions.
2. It assigns a player from those with the fewest recorded contributions; ties are randomized.
3. The organizer can override the assignment.
4. After the game, the organizer records who actually brought the shuttle, or records that no shuttle was brought.
5. The actual contributor count changes only when a contribution is recorded; a no-shuttle record does not count as a contribution.

**Expected result:** The group can compare each member's games played with actual shuttles brought. The assignment history and actual contribution history remain distinct.

## 6. Review group history

1. A group member opens the group dashboard.
2. The dashboard shows each member's games played and actual shuttle contributions.
3. Peer-feedback details remain private to organizers.
4. Organizers can correct session records, and the dashboard reflects the corrected history.

## Workflow rules to validate during implementation

- How the organizer selects or names courts.
- Whether a player may be assigned to consecutive games when other players are waiting.
- How pending shuttle assignments affect fairness when several games are scheduled before contributions are recorded.
- Whether a member can update their own self-assessment at any time or only when prompted.
