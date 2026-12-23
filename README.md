# 🏦 Dynamic Web Application for BIAT Client Onboarding

[![Spring Boot](https://img.shields.io/badge/Spring--Boot-3.x-brightgreen)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular-19-red)](https://angular.io/)
[![Java](https://img.shields.io/badge/Java-17-orange)](https://www.oracle.com/java/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-blue)](https://www.mysql.com/)

Engineering Internship at the Tunisian Bank BIAT Innovation & Technology (BIAT IT) - Technological Departement
Project Scope: Digitize the complete client journey for secure online account opening without physical branch visits.

---

## 🏗️ System Architecture & Data Flow

The system follows a stateless, secure, and transactional architecture using **Spring Boot** and **Angular**.

![System Architecture](Seq_Diagram_BIAT_IT.png)

---

## 🔑 Key Features

- Multi-step account opening form
- Secure KYC document upload
- Electronic signature integration
- Banking product selection
- JWT-based authentication
- Role-based access control (Client / Admin)
- Admin dashboard for request validation and rejection
- Automated email verification using SendGrid

---

## 🛠️ Technical Stack

Backend:
- Java 17
- Spring Boot
- Spring Security (JWT)
- Spring Data JPA / Hibernate
- MySQL

Frontend:
- Angular 19
- Angular Material
- Reactive Forms
- TypeScript / SCSS
- REST Countries API

---

## 🏗️ Design & Architecture

Use Case Diagram:
- Open account
- Upload documents
- Select banking products
- Electronic signature
- Request validation

Class Diagram:
- Client
- Admin
- Address
- Account (CurrentAccount / SavingsAccount)
- Document
- BankingProduct

---

## 💻 Installation and Local Setup (Windows)

### 1. Install the prerequisites

Install the following tools:

- [Git for Windows](https://git-scm.com/download/win) to clone the project.
- [Java JDK 17](https://www.oracle.com/java/technologies/downloads/#java17) to run the backend.
- [Node.js 20 LTS](https://nodejs.org/) (npm is included) to install and run the frontend.
- [XAMPP](https://www.apachefriends.org/download.html) to provide the local MySQL-compatible database. Apache is optional; start it only if you want to use phpMyAdmin.

After installing Java and Node.js, open a new Command Prompt and check that they are available:

```bat
java -version
node --version
npm --version
git --version
```

### 2. Download the project

The backend and frontend are both included in this repository; you do not need to download them separately. The current backend configuration also refers to files under `D:\ProjetBIAT`, so clone to that location for the default configuration:

```bat
cd /d D:\
git clone https://github.com/wahbisoussi/Biat-kyc-onboarding-platform.git ProjetBIAT
```

If you clone to another location, update the `D:/ProjetBIAT/...` paths in `Back/ProjetBiatBackend/src/main/resources/application.properties` and `Back/ProjetBiatBackend/src/main/java/org/ms/apigateway/projetbiatbackend/config/FileServerConfig.java` to match your project location.

### 3. Start and configure the database

1. Open the XAMPP Control Panel and click **Start** next to **MySQL**. Apache is only needed to open phpMyAdmin from XAMPP.
2. The backend connects to MySQL at `localhost:3306` as `root` with an empty password by default. If your MySQL credentials differ, update `spring.datasource.username` and `spring.datasource.password` in `Back/ProjetBiatBackend/src/main/resources/application.properties`.
3. The backend creates the `projetbiat` database if it does not exist and updates its tables on startup; no SQL import is required.

### 4. Configure and run the backend

For email verification and other email features, add your SendGrid API key as `spring.mail.password` in `Back/ProjetBiatBackend/src/main/resources/application.properties`. Keep this key private and do not commit it. Email features will not work until valid SMTP credentials are configured.

Open a Command Prompt in the backend folder and start Spring Boot:

```bat
cd /d D:\ProjetBIAT\Back\ProjetBiatBackend
mvnw.cmd spring-boot:run
```

The API runs at [http://localhost:8081](http://localhost:8081). The repository includes the Maven wrapper, so a separate Maven installation is not needed.

### 5. Install and run the frontend

Open a second Command Prompt:

```bat
cd /d D:\ProjetBIAT\Front\main
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser. The frontend is already configured to call the backend at `http://localhost:8081`.

Leave both terminal windows and XAMPP's MySQL service running while using the application. If you cloned the repository somewhere other than `D:\ProjetBIAT`, use your actual folder paths in the commands above.

---

## 👤 Author

**[Wahbi Soussi](https://www.linkedin.com/in/wahbisoussi/)**
Software Engineer
BIAT Innovation & Technology  

Internship duration: 8 weeks  
Internship supervisor: Mr. Mohammed Anouar Amlouk
