# Task Management API

A Spring Boot REST API for projects and tasks with in-memory H2 persistence and HTTP Basic role-based access.

## Run

```bash
cd task-management-api
& "C:\Tools\apache-maven-3.9.9\bin\mvn.cmd" spring-boot:run
```

The API runs at `http://localhost:8080`.

## Demo login

After startup, open `http://localhost:8080/login.html`.

This is a demo-only login page for the included API accounts:

- `user / password`
- `admin / admin`

Do not enter real or reused passwords. On successful login, the demo dashboard loads projects from `/api/projects`. The login page and dashboard are static demo UI; they are not a production authentication system.

## Credentials

| Role | Username | Password |
|---|---|---|
| USER | `user` | `password` |
| ADMIN | `admin` | `admin` |

- USER and ADMIN can read and update task status.
- Only ADMIN can create, update, or delete projects/tasks.

## Examples

Create a project (ADMIN):

```bash
curl -u admin:admin -H "Content-Type: application/json" -d "{\"name\":\"Website\",\"description\":\"Portfolio work\"}" http://localhost:8080/api/projects
```

List projects:

```bash
curl -u user:password http://localhost:8080/api/projects
```

Create a task for project 1 (ADMIN):

```bash
curl -u admin:admin -H "Content-Type: application/json" -d "{\"title\":\"Create README\",\"description\":\"Document setup\"}" http://localhost:8080/api/projects/1/tasks
```

Update task status (USER or ADMIN):

```bash
curl -u user:password -X PATCH "http://localhost:8080/api/tasks/1/status?status=IN_PROGRESS"
```

Valid statuses: `TODO`, `IN_PROGRESS`, `DONE`.

## Library Management System console code

The Library Management System from the supplied Java code is included at:

`src/main/java/com/vikash/taskapi/library/LibraryManagementSystem.java`

Create the MySQL schema using `library_schema.sql`, then set environment variables without putting the password in source code:

```powershell
$env:LIBRARY_DB_URL = "jdbc:mysql://localhost:3306/library_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:LIBRARY_DB_USER = "root"
$env:LIBRARY_DB_PASSWORD = "your_local_mysql_password"
.\mvnw.cmd exec:java "-Dexec.mainClass=com.vikash.taskapi.library.LibraryManagementSystem"
```
