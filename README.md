# 🥗 Smart Pantry Inventory Manager

### Eat Smarter. Waste Less.

Smart Pantry Inventory Manager is a full-stack web application designed to help users efficiently manage household food inventory, track expiration dates, organize shopping lists, and reduce food waste.

The application combines an interactive frontend with a Java Spring Boot backend, session-based authentication, and user-specific inventory management.

## 🌐 Live Demo

[Launch Smart Pantry Inventory Manager](https://smart-pantry-inventory-manager.onrender.com/)

## 📌 Project Objectives

- Simplify household food inventory management.
- Reduce unnecessary food waste.
- Track product expiration dates.
- Encourage smarter grocery shopping.
- Provide personalized pantry management.
- Protect user accounts and personal inventory data.

## ✨ Key Features

### User Authentication and Authorization

- User registration and login.
- OTP verification functionality.
- Secure server-side session-based authentication.
- Password hashing using PBKDF2.
- Session fixation protection.
- CSRF protection.
- Protected REST API endpoints.
- Individual user data isolation.
- Secure logout functionality.

### Pantry Inventory Management

- Add new food items.
- View and manage pantry inventory.
- Update product information.
- Delete pantry items.
- Track available quantities.
- Organize products by category.
- Monitor food consumption.

### Expiry Tracking

- Track product expiration dates.
- Identify expired and soon-to-expire food items.
- Improve food utilization.
- Reduce household food waste.

### Smart Shopping List

- Create personalized grocery shopping lists.
- Organize required food items.
- Track shopping requirements.
- Avoid unnecessary purchases.

### Recipe Suggestions

- Explore recipe suggestions.
- Encourage the utilization of available ingredients.
- Support better meal planning.

### User Interface

- Modern and user-friendly interface.
- Interactive pantry dashboard.
- Multilingual interface support.
- Organized navigation.
- Responsive layout design.

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java 25, Spring Boot |
| Security | Spring Security |
| Authentication | Server-side HTTP sessions |
| Password Hashing | PBKDF2 |
| Authorization | Resource ownership and authenticated API access |
| Database | H2 Database |
| ORM | Spring Data JPA, Hibernate |
| API Architecture | REST APIs |
| Build Tool | Apache Maven |
| Containerization | Docker |
| Cloud Deployment | Render |
| Version Control | Git and GitHub |
| Development Environment | Visual Studio Code |

## 🏗️ System Architecture

```text
             User / Web Browser
                     |
                     v
          HTML + CSS + JavaScript
                     |
                     v
                REST APIs
                     |
                     v
              Spring Security
        Authentication & Authorization
                     |
                     v
           Spring Boot Application
                     |
                     v
              Service Layer
                     |
                     v
           Spring Data JPA / ORM
                     |
                     v
               H2 Database
```

The application follows a layered architecture that separates presentation, business logic, security, and database operations.

## 🔐 Authentication and Authorization

Smart Pantry uses server-side session-based authentication rather than JWT.

The security architecture includes:

- PBKDF2 password hashing using Spring Security's Pbkdf2PasswordEncoder.
- Email and password authentication using AuthenticationManager.
- Server-side HTTP session management.
- Security context persistence.
- Session ID rotation to prevent session fixation attacks.
- Cookie-based CSRF token validation.
- Authentication requirements for protected API endpoints.
- Resource ownership validation to prevent unauthorized access to another user's pantry items.

Each user's pantry data is associated with their authenticated account. Users can only retrieve, modify, or delete inventory records that they own.

## 📂 Project Structure

```text
Smart-Pantry-Inventory-Manager/
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |   |   |-- java/
|   |   |   |   |-- com/smartpantry/
|   |   |   |       |-- config/
|   |   |   |       |-- controller/
|   |   |   |       |-- domain/
|   |   |   |       |-- dto/
|   |   |   |       |-- exception/
|   |   |   |       |-- repository/
|   |   |   |       |-- security/
|   |   |   |       |-- service/
|   |   |   |
|   |   |   |-- resources/
|   |   |       |-- application.properties
|   |   |
|   |   |-- test/
|   |
|   |-- pom.xml
|
|-- frontend/
|   |-- index.html
|   |-- pantry.html
|   |-- languages.html
|   |-- app.js
|   |-- api.js
|   |-- config.js
|   |-- dashboard.js
|   |-- styles.css
|   |-- dashboard.css
|
|-- Dockerfile
|-- .gitignore
|-- README.md
```

## ⚙️ Installation and Local Setup

### Prerequisites

Ensure the following software is installed:

- Java Development Kit 25
- Apache Maven
- Git
- Visual Studio Code or another IDE
- Docker (optional)

### Step 1: Clone the repository

```bash
git clone https://github.com/Rupesh789-vv/Smart-Pantry-Inventory-Manager-Clean.git
```

### Step 2: Navigate to the project

```bash
cd Smart-Pantry-Inventory-Manager-Clean
```

### Step 3: Navigate to the backend

```bash
cd backend
```

### Step 4: Build the application

```bash
mvn clean package
```

### Step 5: Start the backend

```bash
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

For separate frontend development, configure the frontend API base URL and local CORS settings appropriately.

## 🐳 Run Using Docker

Build the Docker image from the project root:

```bash
docker build -t smart-pantry .
```

Start the Docker container:

```bash
docker run -p 8080:8080 -e PORT=8080 smart-pantry
```

Open the application:

```text
http://localhost:8080
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/v1/auth/csrf | Retrieve CSRF token |
| POST | /api/v1/auth/register | Register a new user |
| POST | /api/v1/auth/login | Authenticate a user |
| GET | /api/v1/auth/me | Retrieve authenticated user information |

Additional inventory, OTP, and account endpoints are implemented through the Spring Boot controllers.

Protected endpoints require an authenticated session. State-changing requests must include a valid CSRF token where required.

## ☁️ Cloud Deployment

The application is deployed using Render and Docker.

### Deployment Configuration

| Setting | Value |
|---|---|
| Platform | Render |
| Service Type | Web Service |
| Runtime | Docker |
| Java Version | 25 |
| Git Branch | main |
| Dockerfile | ./Dockerfile |
| Application Port | Environment variable PORT |

The deployment packages the frontend and backend into a single application.

Environment variables are used for deployment-specific configuration. Sensitive credentials must not be committed to the repository.

## 🧪 Testing

The project includes Java-based backend tests for application behavior and authentication integration.

Run the automated test suite:

```bash
cd backend
mvn test
```

Suggested additional testing areas:

- User registration and login.
- OTP verification.
- Session expiration.
- CSRF protection.
- Inventory CRUD operations.
- Cross-user access prevention.
- Expiry tracking.
- Mobile responsiveness.
- Database persistence.

## 📈 Future Enhancements

- Migration from H2 to PostgreSQL.
- Persistent production database storage.
- AI-powered recipe recommendations.
- Barcode scanning and automatic product lookup.
- Automated expiry notifications.
- Advanced food waste analytics.
- Email and mobile notifications.
- Google Sign-In.
- Multi-factor authentication.
- Role-based administrative access.
- Secure password recovery.
- Advanced authentication rate limiting.
- Progressive Web App support.
- Improved multilingual accessibility.

## ⚠️ Current Limitations

- H2 is primarily suitable for development and demonstration environments.
- Data stored locally on a free Render instance may be lost during restarts or redeployment.
- Production OTP delivery requires appropriate provider configuration.
- Advanced AI recommendations and automatic barcode lookup require additional integrations.

## 🤝 Contributions

Contributions, suggestions, bug reports, and feature requests are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Run the automated tests.
5. Submit a pull request.

Please preserve existing contributor acknowledgments and applicable license requirements.

## 👨‍💻 Developer

**Rupesh**

GitHub: [Rupesh789-vv](https://github.com/Rupesh789-vv)

## 🌱 Project Vision

Smart Pantry aims to promote sustainable living by combining technology, intelligent inventory management, and better food consumption habits.

**Track Better. Shop Smarter. Waste Less.**
