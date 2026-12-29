# Project 04: Employee Onboarding and Offboarding

HR, IT and Facilities need coordinated tasks when an employee joins or leaves.

> **Status:** example code, syntax-checked only. It has **not** been run or tested in a ServiceNow instance. Record your own results.

**MVP:** Custom lifecycle request table; a script creates tasks from templates for Join or Leave.

**Capability class:** A (Flow Designer, sc_task) + B (custom tables). C: HR Service Delivery is a licensed product and is not used.
(A native, B custom, C licensed, D external. See [the legend](../../docs/common-setup.md).)

## Documents
| File | Content |
|---|---|
| [requirements.md](requirements.md) | Requirements and limitations |
| [architecture.md](architecture.md) | Diagrams |
| [data-model.md](data-model.md) | Tables, fields, relationships |
| [implementation-guide.md](implementation-guide.md) | Build steps and security |
| [test-cases.md](test-cases.md) | Positive and negative tests |
| [interview-questions.md](interview-questions.md) | Practice questions |
| [resume-bullets.md](resume-bullets.md) | Example bullets |
| [screenshots/](screenshots/README.md) | Evidence checklist |

## Demonstration (5 minutes)
1. State the business problem.
2. Show the data model.
3. Run one positive test: Submit a join request.
4. Run one negative test: Close request with open task.
5. Explain one script and one limitation.
