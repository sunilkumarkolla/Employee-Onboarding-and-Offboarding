# Data model: Employee Onboarding and Offboarding

| Table | Type | Fields |
|---|---|---|
| `u_lifecycle_request` | Custom, extends task | u_employee (Reference sys_user), u_type (Choice: join, leave), u_effective_date (Date), u_manager (Reference sys_user) |
| `u_lifecycle_template` | Custom | u_type (Choice), u_title (String), u_group (Reference sys_user_group), u_active (True/False) |
| `u_lifecycle_task` | Custom, extends task | parent (Reference task) |

## Relationships
```mermaid
erDiagram
  sys_user ||--o{ u_lifecycle_request : "subject"
  u_lifecycle_request ||--o{ u_lifecycle_task : "parent of"
  u_lifecycle_template ||--o{ u_lifecycle_task : "generates"
```

