# 🏦 Dynamic Web Application for BIAT Client Onboarding

[![Spring Boot](https://img.shields.io/badge/Spring--Boot-3.x-brightgreen)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-20-red)](https://angular.io/)
[![Java](https://img.shields.io/badge/Java-17-orange)](https://www.oracle.com/java/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-blue)](https://www.mysql.com/)

> **Engineering Internship @ BIAT Innovation & Technology (BIAT IT)**  
> **Project Scope:** Digitize the complete client journey for secure online account opening without physical branch visits.

---

## 🏗️ System Architecture & Data Flow

The system follows a stateless, secure, and transactional architecture using Spring Boot and Angular.

### Sequence Diagram (Mermaid syntax for documentation)

```
sequenceDiagram
    participant Client as Client (Angular 20)
    participant API as Spring Boot API
    participant Auth as Spring Security (JWT)
    participant DB as MySQL Database
    participant Ext as External Services

    Client->>Ext: Fetch country and flag data
    Client->>API: Submit multi-step onboarding form
    API->>Auth: Validate JWT and role
    Auth-->>API: Authorized
    API->>Ext: Send verification email
    API->>DB: Persist client, account and document data
    DB-->>API: Success
    API-->>Client: Status and tracking ID

    Note over Client,Ext: KYC, electronic signature and product selection
```

---

## 🔑 Key Features

- Multi-step account opening form
- Secure KYC document upload
- Electronic signature integration
- Banking product selection
- JWT-based authentication
- Role-based access control (Client / Admin)
- Admin dashboard for validation and rejection
- Automated email verification using SendGrid

---

## 🛠️ Technical Stack

### Backend

| Component | Technology |
|---------|------------|
| Language | Java 17 |
| Framework | Spring Boot |
| Security | Spring Security + JWT |
| ORM | Spring Data JPA / Hibernate |
| Database | MySQL |

---

### Frontend

| Component | Technology |
|---------|------------|
| Framework | Angular 20 |
| UI | Angular Material |
| Forms | Reactive Forms |
| Language | TypeScript / SCSS |
| External API | REST Countries API |

---

## 🏗️ Design & Architecture

- Use Case Diagram:
  - Open account
  - Upload documents
  - Select banking products
  - Electronic signature
  - Request validation

- Class Diagram:
  - Client
  - Admin
  - Address
  - Account (CurrentAccount / SavingsAccount)
  - Document
  - BankingProduct

---

## 🚀 Running the Project

### Frontend (Angular)

```
npm install
ng serve
```

Application available at:
http://localhost:4200

---

### Backend (Spring Boot)

```
mvn spring-boot:run
```

Backend API available at:
http://localhost:8080

---

## ⚙️ Configuration Notes

- Recommended IDE: IntelliJ IDEA
- Ensure MySQL is running
- Configure database credentials in application.properties
- Add a valid SendGrid API key

---

## 👤 Author

Wahbi Soussi  
Software Architecture Engineering Student  
BIAT Innovation & Technology  

- Internship duration: 8 weeks  
- Internship supervisor: Mr. Mohammed Anouar Amlouk
