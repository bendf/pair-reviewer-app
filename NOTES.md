Notes on implementation.


I decided to go with a basic Next.js app because its familiar and lets me setup an React App with routes without getting stuck in the weeds of serving http.


I assumed:
- The JSON data would have a consistent format. If this were the real world I'd have used a parsing library like zod.js or pydantic to make sure the data had the expected shape.
- 



A few features are missing:

- The workflow actions aren't appropriately disabled when they should be.
- There should be more info on both the list items and the detail items.
- The list is not correctly ordered.



I ran out of time implementing it, so Its rather ugly. All the css was hand-rolled with 'style' attributes. I deferred sorting it out until the end, but hit the 90 minute mark.

I chose not to use AI simply because of the tight time requirement. I didn't want to risk it creating something incorrect and having to spend extra time fixing it. In retrospect I imagine that it would've helped me keep to the time if I had used it.


Were I to do this again, or iterate on it:
- I'd probably stick with next.js, its an internal tool that could run in firebase or elsewhere with a SSO login.
- I'd use a third party UI library.