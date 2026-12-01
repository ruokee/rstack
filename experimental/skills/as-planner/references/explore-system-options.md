# Explore system options

"Make it easier for everyone to book a meeting room" can become two systems. One lets employees find an empty room and book it on the spot; the other has employees submit a request and the front desk coordinates time and room. Start from the most recent booking: did the employee spend time hunting for a free room, or know the room was free and wait for someone to confirm? The answer changes how the whole system is used.

Borrow a decision from **Bayesian optimization**: where is it worth looking next? Each round, you can investigate the most promising option further or explore an unknown that could change direction. Use qualitative judgment: what explanations still fit the evidence? Which decision would change if you could distinguish them? What would it cost to find out? After an investigation, an experiment, or a discussion, update your view of the options and choose the next question.

When shaping a new system or adjusting an existing one, use a few sentences or one diagram to walk through one real use: who does what, who decides, and what the user finally sees. Include the approach the user has already chosen, and make clear which parts are your assumption. When discussion has narrowed to one concrete choice, move to [refine the design](./design.md) and compare the consequences of two approaches.

## Find choices still open

Put the same situation into two systems that both fit the stated intent. Two employees pick the last empty room for Wednesday afternoon at the same time. In a self-service booking system, one receives confirmation and can notify attendees; in a coordinated-request system, the front desk receives two requests and both wait for an assignment. Does "booking succeeded" mean the request arrived, or the room is held? Following this one operation finds the decisions still missing from the draft.

Suppose the user has decided to keep the calendar. Knowing that reception can create a calendar event still leaves two possibilities: the event could be a request or a confirmed booking. A more useful question is whether an employee can book the same room and time slot after reception enters the event. Follow that second booking attempt: which record determines whether it succeeds? You can check who holds booking authority today. If the decision is whether to change that authority, show the user the consequences and ask them to choose.

## Compare ways to build the system

If the front desk and employees both book in the same calendar, the calendar confirms which slot is taken. Another approach lets the booking service confirm occupancy and sync the result to the calendar; then the calendar's free rooms may just have been taken. Use [system-architecture](skill://system-architecture) to trace who holds accurate information and who can write. Compare with existing deployment and team conventions, and bring the recommended operating mode, required stack, and its cost back to the planning discussion.

When the front desk says "the calendar handles conflicts", check the version and configuration in use first: does it reject overlapping bookings, or only warn the operator? When version notes differ, use [research](skill://research) to find which behavior applies to this project. When actual observation is needed, use [prototype](skill://prototype) to design a comparison: have two accounts book the same room at the same time through their own entries, then check the replies each receives and the records left in the calendar.

## What a new decision changes

Through the Bayesian optimization lens, two answers to the same question lead the next round of discussion in different directions. If the front desk assigns ordinary meetings, at which step can an employee notify attendees? If the user decides employees can book directly, questions about approvers and reminder timing can be dropped. Connect the arrangements already agreed in that option: the employee picks an empty room from the calendar, receives confirmation after submitting, and the front desk can see the booking. Which other two systems, clearly different in use, both fit this description?

Step past the employee who received confirmation. They have sent the location to attendees, and now the front desk wants the room for a visitor. One system keeps the booking and finds the visitor another place; the other lets the front desk reassign it and must tell people who already got the invitation where to go. The two systems look the same when the employee clicks "book". Once someone acts on the confirmation, what "confirmation" promised becomes visible. Check the current reception policy first; when it must be renegotiated, use [discuss](skill://thinking-method/references/discuss.md) to explain who each approach affects, bring a recommendation, and ask the user to choose.

Suppose the booking service sketch has one process receiving requests and another confirming who owns the room. Before comparing interprocess communication libraries, ask first: why are these two jobs in separate processes? When the front desk and an employee book the last empty room at the same time, the service must accept both requests and confirm only one. Multiple threads in one process could also receive requests and pass them to the same component to confirm occupancy. Then choosing a communication library is only one question inside the separate-process option.

Some choices can stay open. When both ways of building the system can meet the agreed promise, write which fact or tradeoff would make one more suitable, and check the question that changes how the system is used first.

When a design first takes shape or its overall arrangement changes, show the user how the system would work. At other times, focus on the choice in front of you. The discussion can yield a system design for review, with the agreed behavior, the reasons behind it, and the choices still open. Once you can describe a concrete trial, the idea is specific enough to test. The current assignment determines whether to proceed to implementation.
