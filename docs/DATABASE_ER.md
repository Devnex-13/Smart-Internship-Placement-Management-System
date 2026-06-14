# Database ER Diagram

```mermaid
erDiagram
    USER ||--o| STUDENT : has
    USER ||--o| RECRUITER : has
    STUDENT ||--o{ STUDENT_SKILL : owns
    SKILL ||--o{ STUDENT_SKILL : tagged
    STUDENT ||--o{ PROJECT : builds
    STUDENT ||--o{ CERTIFICATION : earns
    STUDENT ||--o{ EDUCATION : studies
    STUDENT ||--o{ EXPERIENCE : works
    RECRUITER ||--o{ JOB : posts
    RECRUITER ||--o{ INTERNSHIP : posts
    JOB }o--o{ SKILL : requires
    INTERNSHIP }o--o{ SKILL : requires
    STUDENT ||--o{ APPLICATION : submits
    JOB ||--o{ APPLICATION : receives
    INTERNSHIP ||--o{ APPLICATION : receives
    USER ||--o{ NOTIFICATION : receives
```

## Relationship Summary

| Relationship | Cardinality | Description |
|--------------|-------------|-------------|
| User → Student | 1:1 | Student account profile |
| User → Recruiter | 1:1 | Recruiter account profile |
| Student → Application | 1:M | Multiple applications |
| Job/Internship → Application | 1:M | Role-specific applications |
| Student ↔ Skill | M:M | Proficiency via `StudentSkill` |
| Recruiter → Job/Internship | 1:M | Posting ownership |

## Indexing Recommendations (MySQL)

- `applications(status, applied_at)`
- `jobs(is_active, category, posted_at)`
- `internships(is_active, category, posted_at)`
- `users(role, email)` (unique email already indexed)
