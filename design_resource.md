# Design Resource (DR): Custom Survey & Analytics Platform

## System Architecture

The proposed system architecture relies on a decoupled, highly scalable approach to ensure continuous availability and low latency, particularly during traffic spikes associated with mass survey distribution windows.

- **Frontend (Client Layer)**
  - **Respondent Interface:** A lightweight, edge-rendered or statically generated application optimized for rapid loading and seamless completion across all device form factors.
  - **Admin Dashboard:** A responsive Single Page Application (SPA) facilitating survey creation, management, and robust data analysis.
- **Backend (API Layer)**
  - A RESTful or GraphQL API serving as the intermediary between the client applications and the data layer.
  - Horizontally scalable, stateless server instances deployed via container orchestration (e.g., Kubernetes) to process submissions, execute validation rules, and handle authentication.
- **Data Layer**
  - **Primary Datastore:** A relational database optimized for complex aggregations and strict referential integrity.
  - **Caching Layer:** An in-memory data grid (e.g., Redis cluster) to cache active survey configurations for respondents and cache aggregate analytics queries, significantly reducing primary database load.
  - **Message Broker (Optional for High-Scale):** For massive traffic surges, incoming responses can be ingested by a message queue (e.g., Kafka or RabbitMQ) for asynchronous processing before writing to the primary database, eliminating lock contention.

## Tech Stack Recommendations

A modern, performant stack tailored for real-time data processing, developer velocity, and robust analytical capabilities.

- **Frontend:** **Next.js (React)**
  - *Justification:* Next.js provides hybrid rendering strategies. We can utilize Static Site Generation (SSG) for lightning-fast respondent survey loads and Server-Side Rendering (SSR) or Client-Side Rendering (CSR) for the complex admin dashboard. React's component ecosystem is perfectly suited for building the interactivity required for a drag-and-drop survey builder and dynamic charting.
- **Backend:** **Node.js (NestJS or Express)**
  - *Justification:* Node.js features a non-blocking, event-driven architecture highly adept at handling concurrent I/O operations, such as thousands of simultaneous incoming survey submissions. NestJS introduces enterprise-grade structural rigor and TypeScript support natively.
- **Database:** **PostgreSQL (via `pg` pool with raw SQL)**
  - *Justification:* Relational databases excel with highly structured, relational data architectures (`Users` -> `Surveys` -> `Questions` -> `Responses`). As requested, we will exclusively use the `pg` pool directly with raw SQL queries—avoiding query builders or ORMs—to guarantee high performance and exact control over query execution. PostgreSQL offers powerful indexing, robust transaction mechanics, and native `JSONB` support to handle unstructured or polymorphic question configurations flexibly.
- **Caching & Rate Limiting:** **Redis**
  - *Justification:* Essential for caching frequently accessed survey definitions and enforcing rate limiting on submission endpoints to mitigate DDoS attacks and survey spam.

## Data Schema

The relational schema represents the core entities and their dimensional associations.

```mermaid
erDiagram
    USER ||--o{ SURVEY : creates
    QUESTION_TYPE ||--o{ QUESTION : categorizes
    SURVEY ||--|{ QUESTION : contains
    SURVEY ||--o{ RESPONSE : receives
    RESPONSE ||--|{ ANSWER : includes
    QUESTION ||--o{ ANSWER : "answered by"

    USER {
        uuid id PK
        string email
        string password_hash
        timestamp created_at
    }

    QUESTION_TYPE {
        int id PK
        string name "e.g., text, multiple_choice"
        string description
    }

    SURVEY {
        uuid id PK
        uuid user_id FK
        string title
        string description
        string unique_slug
        boolean is_active
        timestamp created_at
    }

    QUESTION {
        uuid id PK
        uuid survey_id FK
        int question_type_id FK
        jsonb config "Options, validations, metadata"
        int order_index
    }

    RESPONSE {
        uuid id PK
        uuid survey_id FK
        timestamp submitted_at
        string respondent_hash "anonymized identifier"
    }

    ANSWER {
        uuid id PK
        uuid response_id FK
        uuid question_id FK
        jsonb value "Dynamic answer payload"
    }
```

## Feature Roadmap

### Phase 1 (MVP)
- **Survey Builder:** Intuitive drag-and-drop UI for structuring primitive question types (`Text`, `Multiple Choice`, `Checkbox`).
- **Distribution Module:** Secure, unique URL generation mechanism (e.g., `app.domain/s/[unique-slug]`).
- **Collection Engine:** Basic, robust submission flow capable of recording verified respondent answers.

### Phase 2 (Analytics)
- **Individual Review:** Granular, per-respondent drill-down view to analyze individual submission paths and qualitative text feedback.
- **Aggregate Visualization:** Implementation of an analytics engine leveraging charting libraries (e.g., Recharts or Chart.js) to display statistical distribution charts:
  - Bar charts for categorical multiple-choice distributions.
  - Pie charts for proportional data representation.
  - Normal distribution visualizations for continuous or Likert scale queries.

### Phase 3 (Advanced)
- **Dynamic Routing:** Implementation of conditional branch/skip-logic (e.g., "If Q1=A, dynamically skip to Q5").
- **Data Export Pipelines:** Secure background jobs generating downloadable CSV and JSON exports mapping complex relational data into flat, compliant datasets for external crunching.

## Security & Privacy

- **Data Sanitization & Validation:** All incoming payloads must be strictly typed and validated against predefined schemas (e.g., using Zod). Text responses require rigorous sanitization (DOMPurify/validator.js) to neutralize XSS payloads and SQL injection vectors.
- **Respondent Anonymity Toggles:**
  - Surveys feature a configurable "Strictly Anonymous" mode.
  - When active, no Personally Identifiable Information (PII) is stored. Ephemeral identifiers (like IP addresses) are mathematically hashed using a rotating, cryptographic salt, effectively preventing individual identification while still restricting duplicate submissions.
- **Abuse Prevention:** API endpoints enforcing localized and globalized rate limiting.
- **Access Control:** Implementation of discrete Role-Based Access Control (RBAC) ensuring users maintain isolated access strictly to their configured organizational surveys and analytics namespaces.
