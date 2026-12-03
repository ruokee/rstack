# Tool Description

A **Tool Description** helps an Agent choose an operation, supply values it accepts, and use the result. Write it from the caller's side of the interface. Which fact would change the caller's next decision?

## Read the Existing Contract

Compare the registered tool and its parameter schema with the behavior callers actually get. Use the implementation, a documented interface, or a representative call and its result. Check which parts the Harness shows before selection, when it asks for arguments, and after the call.

When revising an existing description, write the replacement in the fields the caller will see. If the implementation disagrees with the schema or omits a result the task requires, report the discrepancy to the interface owner. Keep the description accurate to today's behavior.

## Guide the Call

State the operation and the condition for choosing it in the tool description. Name an adjacent tool when callers could confuse the two, and give each one's condition. If the catalog shows only a short line before selection, put that distinction in the short line. A fuller description can carry the rest after selection.

The callable name identifies the tool. A display title may differ, and some interfaces accept a display name as a parameter value. Check the implementation for what each field accepts. When a field takes an internal id, say where the id comes from. When it accepts a display name, say so. Give an example for a value whose shape is easy to get wrong.

Put value-specific guidance beside the parameter when the interface supports it. Explain a default or format when it changes the choice of value. The schema can carry the type and required flag.

For example, `submit_typeset_job` takes a manuscript path and the template name shown in the template list. A caller looking at a template file needs to know where to find its registered name.

## Explain the Result

Describe what happens on a successful call, including any effect that matters before choosing it. For example, each submission creates a separate typesetting job. Submitting the same manuscript twice puts two jobs in the queue. The returned ticket confirms acceptance and identifies the job for a status check. Completion is a later event.

Tell the caller how to interpret the result it can actually see. If a search returns a partial page, say which value retrieves the rest. Explain an empty result or an error when the distinction changes what the caller should do next. A value available only in a server log is outside the caller's result.

## Test Against the Real Tool

Give a fresh caller the description in its intended interface. Try a task that calls for the tool and a nearby one better served by a different action. Use existing call records or an isolated copy for operations with external effects. Compare the selected tool, actual arguments, returned content, and any resulting change with what each request authorized.

Use a miss to locate the next edit. For a rejected identifier, check the value the caller received and how the field described it. For an unexpected write, check which distinction was visible when the caller chose the operation. Revise the wording when it accounts for the mistake. Report missing data or an interface defect to its owner.
