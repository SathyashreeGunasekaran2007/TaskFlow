# TaskFlow – Full Stack Task Management Application

TaskFlow is a full-stack task management application designed to help users organize, track, and manage their daily tasks efficiently. It provides an interactive dashboard with task statistics, search, filtering, and task management features.

## Features

- **Add Tasks:** Create new tasks with a title, description, due date, and status.
- **View Tasks:** Display all saved tasks on the dashboard.
- **Edit Tasks:** Update existing task information.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Search Tasks:** Search tasks by title.
- **Filter Tasks:** Filter tasks based on their status.
- **Dashboard Statistics:** View total, pending, in-progress, and completed task counts.
- **Database Integration:** Store task information persistently using PostgreSQL.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- RESTful APIs
- Maven

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- VS Code Live Server

## Project Structure

```text
Task-Management-App/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── test-api.html
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/taskmanager/task_manager/
│   │   │   │       ├── controller/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── service/
│   │   │   │       └── TaskManagerApplication.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
└── README.md
```

## REST API Endpoints

Base URL: `http://localhost:8080/api/tasks`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/{id}` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update an existing task |
| DELETE | `/api/tasks/{id}` | Delete a task |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SathyashreeGunasekaran2007/TaskFlow.git
```

Navigate to the project directory:

```bash
cd TaskFlow
```

### 2. Configure PostgreSQL

- Install PostgreSQL.
- Create a database named `task_manager_db`.
- Configure your database username and password.

### 3. Configure Backend

Open the `backend/src/main/resources/application.properties` file.

Configure the following properties:

```properties
spring.application.name=task-manager

server.port=8080

spring.datasource.url=jdbc:postgresql://localhost:5432/task_manager_db
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set the `DB_PASSWORD` environment variable to your local PostgreSQL password.

### 4. Run the Backend

Open a terminal inside the backend folder:

```bash
cd backend
mvn spring-boot:run
```

The backend will run at:

`http://localhost:8080`

### 5. Run the Frontend

- Open the `frontend` folder in Visual Studio Code.
- Open `index.html`.
- Right-click and select **Open with Live Server**.
- The TaskFlow dashboard will open in your browser.

## Application Workflow

1. The user interacts with the TaskFlow dashboard.
2. JavaScript sends HTTP requests using the Fetch API.
3. Spring Boot REST controllers receive the requests.
4. The service layer handles task operations.
5. Spring Data JPA communicates with PostgreSQL.
6. The backend returns JSON responses to the frontend.
7. The dashboard updates to display the latest task information.

## Future Enhancements

- User authentication and authorization.
- Task priority management.
- Task deadline reminders.
- Improved responsive design.
- Deployment to a cloud platform.

## Author

**Sathyashree Gunasekaran**

GitHub: [SathyashreeGunasekaran2007](https://github.com/SathyashreeGunasekaran2007)

---

If you find this project useful, feel free to explore the repository and share your feedback!
