# Learn Platform

A comprehensive online learning platform.

## Personal Use Only (Non-Commercial)

This codebase is customized and tested for personal learning/experimentation/internal validation only.
Commercial publication/deployment/distribution/monetization is strictly prohibited.
See [PERSONAL_USE_NOTICE.md](file:///e:/项目学习/trae/01/learn-platform/PERSONAL_USE_NOTICE.md).

## Modules

- **learn-common**: Common utilities, exceptions, and constants.
- **learn-system**: User management, Authentication, Authorization.
- **learn-course**: Course management (Course, Chapter, Lesson), Content delivery.
- **learn-gateway**: API Gateway, Request routing, Global Auth filter.
- **learn-ui**: Frontend Web Application (React + Vite).

## Prerequisites

- JDK 17+
- Node.js 18+
- MySQL 8.0+
- Redis 6.0+
- Maven 3.8+

## Quick Start

### Backend

1.  **Database Setup**:
    - Create database `learn_platform`.
    - Run SQL scripts from `learn-system/src/main/resources/schema.sql` and `learn-course/src/main/resources/schema.sql`.

2.  **Configuration**:
    - Update `application.yml` in each module with your DB/Redis credentials.

3.  **Build & Run**:
    ```bash
    mvn clean install
    # Run Gateway
    java -jar learn-gateway/target/learn-gateway-1.0-SNAPSHOT.jar
    # Run System Service
    java -jar learn-system/target/learn-system-1.0-SNAPSHOT.jar
    # Run Course Service
    java -jar learn-course/target/learn-course-1.0-SNAPSHOT.jar
    ```

### Frontend

```bash
cd learn-ui
npm install
npm run dev
```

## Development Standards

### Backend
- **Style**: Google Java Style (enforced by Checkstyle).
- **Framework**: Spring Boot 3, MyBatis Plus.

### Frontend
- **Style**: ESLint + Prettier.
- **Framework**: React 19, TailwindCSS.
- **Hooks**: Husky pre-commit hooks enabled.

## API Documentation
- Gateway: http://localhost:8080
- System: http://localhost:8081
- Course: http://localhost:8082
