# 🚀 Building with Fastify: 7-Day Challenge

> A hands-on engineering sprint dedicated to mastering **Fastify**—from foundational routing and schema validation to scalable, production-ready APIs.

![Node.js](https://shields.io)
![Fastify](https://shields.io)
![Bun](https://shields.io)
![License](https://shields.io)

---

## 📖 What is Fastify?

**Fastify** is a super-fast, low-overhead web framework for Node.js designed to build APIs and backend servers with minimal friction. At its peak, it serves as a high-speed engine capable of handling thousands of requests per second while keeping code organized, validated, and easy to maintain.

### 🧠 Explain It Like I'm 5
Imagine your favorite restaurant:
* **The Frontend (The Menu & Dining Room):** The website or app you see and tap on your phone.
* **The Database (The Kitchen Fridge):** Where all the ingredients (user profiles, photos, and messages) are stored.
* **Fastify (The Super-Speedy Waiter):** When you tap *"Show my profile,"* you place an order. Fastify is the waiter who sprints to the kitchen, grabs the exact ingredients, plates them, and zooms back to your table before you can blink.

Other frameworks (like Express) are reliable waiters too—**but Fastify wears roller skates**, carries a strict checklist (JSON Schema) to ensure no order is missing anything, and never trips over its own shoelaces.

---

## 💡 The Backstory

On **November 30, 2026, around 10AM**, I spotted `Node.js (Fastify)` listed as a requirement in a job description. After seeing and hearing about Fastify across the ecosystem for a while, I decided to stop putting it off and start building immediately. 

Within an hour, I dove into the [official documentation](https://fastify.dev/docs/latest/Guides/Getting-Started/), built my first working Fastify web server, and unpacked core differences from Express—like swapping `(req, res)` for Fastify's `(request, reply)` and native JSON serialization.

---


## What Makes Fastify Special "At Its Peak"?

When developers use Fastify at full power in production, they rely on three main superpowers:
* Blazing Speed: Fastify is built from the ground up to squeeze every drop of performance out of Node.js. It packs data (JSON) up to 2–3 times faster than older frameworks.
* Built-in Bouncer (Schema Validation): You can give Fastify a strict checklist of what incoming data should look like (e.g., "An email must be a string, and age must be a number"). If someone sends junk data, Fastify blocks it at the door before it ever touches your main code.
* Plugin Architecture: Everything in Fastify—like database connections, authentication, or routes—is built as an isolated "plugin." This makes it easy to split a massive app into clean, reusable Lego blocks without parts accidentally breaking each other.


---
## 🗺️ The Roadmap & Progress Log

**Current Milestone:** 🎯 **7 Days of Fastify** *(First checkpoint before scaling to 21, 30, and 100 days)*

| Day | Focus Area / Mini-Project | Key Concepts Learned | Status |
| :--- | :--- | :--- | :--- |
| **Day 1** | First Fastify Web Server | Setup with Bun, `fastify.get()`, `(request, reply)` vs. Express `(req, res)` | ✅ Completed |
| **Day 2** | *Upcoming* | Route parameters, query strings, & request body parsing | ⏳ Pending |
| **Day 3** | *Upcoming* | Built-in JSON Schema validation & fast serialization | ⏳ Pending |
| **Day 4** | *Upcoming* | Fastify's plugin architecture & encapsulation (`fastify.register`) | ⏳ Pending |
| **Day 5** | *Upcoming* | Lifecycle hooks, custom decorators, & error handling | ⏳ Pending |
| **Day 6** | *Upcoming* | Database integration (MongoDB / PostgreSQL) | ⏳ Pending |
| **Day 7** | *Upcoming* | Capstone mini-API + testing with `fastify.inject()` | ⏳ Pending |

---

## 🛠️ Tech Stack & Tools

* **Framework:** [Fastify](https://fastify.dev/)
* **Package Manager / Tooling:** [Bun](https://bun.sh)
* **Editor & Terminal:** VS Code & Git Bash
* **Version Control:** Git & GitHub
* **Reference:** [Fastify Getting Started Docs](https://fastify.dev/docs/latest/Guides/Getting-Started/) [0.1.1]

---

## 🏃‍♂️ Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/dynasty-dev-241
   cd learning-fastify

2. Check-in into any of the projects you want to run, for example, project-1
    ```bash
    cd project-1-webserver-with-fastify

3. Install dependencies
    ```bash
    bun install

4. Start the server
    ```bash
    bun run index.js

## 📄 License

This project is open-source and available under the MIT License.

## 📬 Connect With Me

• GitHub: @Emzzy241
• X (Twitter): @EmmanuelMojiboy
• LinkedIn: Emmanuel Mojiboye



<!-- ## Learning Fastify
### Fastify is a super-fast, lightweight web framework for Node.js.

## Description
_Fastify is a super-fast, lightweight web framework for Node.js designed to build APIs and backend servers with minimal overhead. At its peak, it serves as the high-speed engine that handles thousands of internet requests per second while keeping your code organized, validated, and easy to maintain._

## More Explanations about Fastify
1. Explain It Like I'm 5

Imagine your favorite restaurant.
* The Frontend (The Menu & Dining Room): This is the website or app you see and tap on your phone.
* The Database (The Kitchen Fridge): This is where all the ingredients (your user info, photos, and messages) are stored.
* Fastify (The Super-Speedy Waiter): When you tap "Show my profile" on your phone, you are placing an order. Fastify is the waiter who sprints to the kitchen, grabs the exact ingredients, puts them on a plate, and zooms back to your table before you can even blink.
Other waiters (like Express) are great and friendly, too, but Fastify wears roller skates, carries a checklist to make sure your order isn't missing anything, and never trips over its own shoelaces.

## Journey
_Over the next couple of days, I would be building tiny little apps all the way to advanced applications with fastify to gain more knowledge of this tool_

## A little backstory here
_Today is November 30th, 2026. And I saw exactly this: Node.js (Fastify) in a job description, I have been seeing fastify for a while and hearing about it, an hour later, I took it upon myself to begin learning it right away, I watched a couple of Youtube shorts on it and I already built a webserver with fastify learning the difference between req, res from express and request, reply from fastify_

## Technologies and Tools Used:
* bun
* Git Bash
* VsCode
* GitHub
* Fastify Documentation: https://fastify.dev/docs/latest/Guides/Getting-Started/

## License
MIT

## Contact:
* GitHub: @Emzzy241
* Twitter @EmmanuelMojiboy
* LinkedIn: https://www.linkedin.com/in/emmanuel-mojiboye/ -->