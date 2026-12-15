# Be concise

Write concise error messages. Emphasize what's important. Cut unnecessary text. See [Short sentences](../one/short-sentences.md) for tips on reducing sentence length.

Not recommended

> Unable to establish connection to the SQL database. _\[Explanation of how to fix the issue.\]_

Recommended

> Can't connect to the SQL database. _\[Explanation of how to fix the issue.\]_

Not recommended

> The resource was not found and cannot be differentiated. What you selected doesn't exist in the cluster. _\[Explanation of how to find valid resources in the cluster.\]_

Recommended

> Resource \<name\> isn't in cluster \<name\>. _\[Explanation of how to find valid resources in the cluster.\]_

Switching from [passive to active voice](../one/active-voice.md) often makes sentences shorter and easier to understand:

Not recommended

> The Froobus operation is no longer supported by the Frambus app.

Recommended

> The Frambus app no longer supports the Froobus operation.

In your enthusiasm to be concise, don't remove so many words that the resulting error message becomes cryptic. For example, don't reduce the preceding error message down to the following:

Not recommended

> Unsupported.

### Shorter start for a SiteID error

The following example shows the start of an error message.

- Before: `The SiteID <SiteID> you have entered is invalid.`
- After: `Invalid SiteID <SiteID>.`
