# 🏦 Dynamic Web Application for BIAT Client Onboarding

[![Spring Boot](https://img.shields.io/badge/Spring--Boot-3.x-brightgreen)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-20-red)](https://angular.io/)
[![Java](https://img.shields.io/badge/Java-17-orange)](https://www.oracle.com/java/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-blue)](https://www.mysql.com/)

> **Engineering Internship @ BIAT Innovation & Technology (BIAT IT)**  
> **Project Scope:** Digitize the complete client journey for secure online account opening, eliminating physical branch visits.

---

## 🏗️ System Architecture & Data Flow

The system is designed with a stateless and secure architecture using Spring Boot and Angular.

```mermaid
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



## 🔑 Key Features

- **Multi-Step Account Opening Form**  
  Intuitive and structured form for client information.

- **Document Upload (KYC)**  
  Secure tele-upload for identity and supporting documents.

- **Electronic Signature**  
  Full digital signing process integrated into the workflow.

- **Product Selection**  
  Clients select eligible banking products (cards, savings accounts, credits).

- **Security & Compliance**  
  Automated verification against the national blacklist.

- **Admin Dashboard**  
  Real-time dashboard for admins to review, verify, validate/reject requests.

- **Email Verification (SendGrid)**  
  Automated emails for account verification and status updates.

---

## 🛠️ Technical Stack (Full Stack)

### Backend

| Component     | Technology                    | Description |
|--------------|--------------------------------|-------------|
| **Language** | Java 17                        | Core business logic |
| **Framework** | Spring Boot                   | RESTful API development |
| **Database** | MySQL                           | Relational DB for client data |
| **ORM**      | Spring Data JPA / Hibernate     | DB interaction & mapping |
| **Security** | Spring Security (JWT)           | Role-based access control (Client/Admin) |

### Frontend

| Component      | Technology           | Description |
|----------------|----------------------|-------------|
| **Framework**  | Angular 20           | Modern and responsive UI (upgraded from Angular 14) |
| **UI Library** | Angular Material     | Professional and responsive components |
| **Forms**      | Reactive Forms       | Multi-step form handling & validation |
| **Languages**  | TypeScript, HTML5, SCSS | Frontend development |
| **API**        | Rest Countries API   | Dynamic country and flag fetching |

---

## 🏗️ Design and Architecture

The project uses **UML modeling** for clean architecture planning:

- **Use Case Diagram:**  
  Open Account, Select Products, Upload Documents, E‑Sign, Validate Request.

- **Class Diagram:**  
  Includes entities like `Client`, `Admin`, `Address`, `Account` (with inheritance `CurrentAccount` / `SavingsAccount`), `Document`, `BankingProduct`.

### ✔️ Architectural Challenges Solved

- **Dependency Management**  
  Managing compatibility between Angular 14/20, Node.js, Maven, and JDK versions.

- **CORS Handling**  
  Secure communication between Angular (frontend) and Spring Boot (backend).

- **Data Persistence Issues**  
  Resolved null DTO values and ensured stable data flow across multi-step forms.

---

## 👤 Author

- **Name:** Wahbi Soussi  
- **Specialty:** Software Architecture Engineering (SAE)  
- **Internship Supervisor:** Monsieur Mohammed Anouar Amlouk  
- **Duration:** 8 Weeks  
- **Institution:** BIAT Innovation & Technology  

---

## 🚀 Running the Project

### Frontend (Angular)

Install dependencies:

```bash
npm install
---bash
Run the Angular server:

ng serve


Access the app at:

http://localhost:4200

Backend (Spring Boot)

Run from IntelliJ or via Maven:

mvn spring-boot:run


Backend will be available at:

http://localhost:8080

⚙️ Notes

Project developed using IntelliJ IDEA (recommended).

Ensure MySQL is running with correct credentials in application.properties.

Configure a valid SendGrid API key for email verification.
