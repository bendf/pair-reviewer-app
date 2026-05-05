# Thoughts during dev go here.


Reading scenario, feels like a few UI routes

- The active queue
- Item details (maybe this could be a popup visually, but permanent links are useful)
  - Controls go here, presumably with feedback on the buttons, or a toaster?

Oh, the next bit suggests this :D

Actions are:

- Claim
- Approve
- Reject
- Escalate


unassigned - [claim {reviewer}] -> in_review

in_review - [approve] -> approved
in_review - [reject] -> rejected
in_review - [escalate] -> escalated

Reject invalid actions.

Hardcode reviewer.


Active queue is all non-terminal items:
 - unassigned
 - in-review



- Order by urgency, which is :
 - risk-level, then priority over standard, then old over new.



 I could spin up next.js but they're not interested in framework specific patterns.


 Ok, lets have a think:

 - Spin up next.js app? Two routes, load data from json file. Only have an hour so getting fancy with dev seems silly.
 - How to store persistent state? Simplest solution would be just serialize back to JSON file. OR store in browser local storage? File storage is better approximation to how we'd really do it with some backing db.


Some tests would be nice, but probably no time. Maybe some units?

Normally I'd spin up a storybook to play with components, but I don't wanna faff around if theres some issue setting it up, so I'll just play with the components as I go.


Ok, got some UI set up.