# Dynamic Web Application for BIAT Client Account Management

## Project Title  
**Development of a Dynamic Web Application for Online Account Opening and Management for BIAT Clients (2025-2026)**

---

## 🚀 Overview

This project was developed during an 8‑week Summer Engineering Internship at **BIAT Innovation & Technology (BIAT IT)**.

The main objective was to **digitize the complete client journey** for opening a new bank account, offering a **fast, simple, and fully secure online solution** with no need to visit a physical branch.  
The platform supports both **clients** (submission, tracking) and **administrators** (review, validation).

---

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
