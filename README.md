## AI-Assisted Development

AI was used as a development assistant throughout the implementation of NextStepGermany. I used AI to explore the existing project structure, plan the application architecture, create React components, implement form validation, design the readiness assessment flow, add the AI integration, improve accessibility, and create automated tests.

### Prompts Used

Some of the main prompts used during development included:

1. "Build a settings form for my capstone project."
2. "Build a small, production-ready NextStepGermany frontend application using the existing React, Vite, Express, and MongoDB project."
3. "Create an accessible readiness assessment form for students planning to study in Germany."
4. "Add an AI-powered readiness analysis that returns a readiness score, strengths, missing requirements, and recommended next steps."
5. "Add a rule-based fallback so the application continues working when the AI API is unavailable."
6. "Add tests for the readiness form, validation, and result rendering."
7. "Review the application for accessibility, loading states, error handling, and production readiness."

### How AI Assisted

AI helped accelerate implementation by suggesting the application structure, React components, API flow, validation logic, accessibility patterns, testing approach, and AI response structure. The existing round-two settings implementation was reused rather than rebuilt from scratch.

The AI integration was designed so that the API key remains on the server. When an AI API key is unavailable or an AI request fails, the application uses a rule-based fallback instead of leaving the user with a broken experience.

### Manual Review and Improvements

After reviewing the generated implementation, I manually checked and improved the project structure, documentation, validation behavior, accessibility attributes, error and loading states, and Git configuration.

One important issue identified during review was that relying only on an AI service could make the application unusable when the API key was missing or the service failed. This was addressed by keeping the rule-based fallback, allowing the readiness assessment to continue working without the external AI service.

I also reviewed the generated code against the project's requirements and kept the application intentionally small rather than adding unnecessary features such as complex authentication, university search, or an administrative dashboard.

### Development Approach

The project followed an iterative AI-assisted workflow:

**Explore → Plan → Implement → Review → Test → Refine**

AI generated implementation suggestions, while the final decisions, review, corrections, and project scope were controlled by the developer.
