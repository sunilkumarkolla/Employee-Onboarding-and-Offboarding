# Technical architecture

The diagrams below are the architecture diagrams supplied with this project.

# Architecture: Employee Onboarding and Offboarding

## System
```mermaid
flowchart LR
  U["User or agent"] --> UI["Form, portal or catalog"]
  UI --> L["Server logic and flows"]
  L --> DB[("ServiceNow tables")]
  L --> N["Notifications and logs"]
  SEC["Roles and ACLs"] -.-> DB
```

## Data Flow
```mermaid
flowchart LR
  I["Input"] --> V["Validate"]
  V -->|valid| P["Process"]
  V -->|invalid| E["Error message"]
  P --> T[("u_lifecycle_request")]
  T --> R["Lists, reports, notifications"]
```

## Tables
```mermaid
erDiagram
  sys_user ||--o{ u_lifecycle_request : "subject"
  u_lifecycle_request ||--o{ u_lifecycle_task : "parent of"
  u_lifecycle_template ||--o{ u_lifecycle_task : "generates"
```

## Workflow
```mermaid
flowchart TD
  S0["HR submits request"]
  S1["Templates read by type"]
  S2["Tasks created"]
  S3["Teams complete tasks"]
  S4["All closed?"]
  S5["Request closed"]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
  S4 --> S5
```


## Modules involved
- Custom applications
- Task
- Roles

## Technologies used
- Custom tables
- Task extension
- Script Includes
- Business Rules
- Roles
- ServiceNow Personal Developer Instance
- JavaScript
- Mermaid
- Git and GitHub
