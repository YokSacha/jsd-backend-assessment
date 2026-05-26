# My Understanding

## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer — it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

*Your answer:*

GET - getting data
POST - sending new data
PUT/PATCH - updating data
DELETE - removing data

We don't use POST because it means we're sending   new data.
---

**2. What is `express.json()` and what would happen if you left it out?**

*Your answer:*

It's a translator or a teacher who simplifies complicated languages (in this case, the code) and turn them into simple and neat languages easier to understand.

---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

*Your answer:*

req.params - This is for specific things. (Label)
req.query - This is like showing things as requested. (Filter)
req.body - This is a whole collection. (Box)

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

*Your answer:*

200 OK
201 Created
400 Bad Request
404 Not Found
500 Internal Server Error

---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

*Your answer:*

It's a middle man between the clients in restaurant (user) and the chef (server). It helps checking and screening the request.

---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

*Your answer:*

it's screening the requests and if there is a wrong order, the error could occurs.

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

*Your answer:*

1. The request was sent to the server
2. express.json helps turning the request/message into readable messages
3. The middleware screens the request before directing to the right route
4. The request goes through the route
5. The request was checked by the controller
6. The response was sent back to the client

---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

*Your answer:*

Create - POST
Read - GET
Update - PUT/PATCH
Delete - DELETE


---

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

*Your answer:*

API will show error responses based on the types of errors.

---

**10. What was the hardest part of building this API and what did you do to get past it?**

*Your answer:*

Debug - because I am always confident with every sentence I type in so that it becomes difficult to identify any mistakes.