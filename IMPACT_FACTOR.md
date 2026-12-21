# Impact Number & Impact Factor — Secure Grocery Inventory & Order Management Platform

**Project Title:** Secure Grocery Inventory & Order Management Platform  
**Repository:** https://github.com/Pravinraj2241/Secure-Grocery-Inventory-Order-Management-Platform  
**Author:** Pravin Raj (Pravinraj2241)  
**Project Type:** Personal / portfolio full-stack application  
**Tech Stack:** Java 17, Spring Boot 3.2.5, Spring MVC, Spring Data JPA, Spring Security, JWT (jjwt 0.11.5), MySQL / H2 in-memory database, Maven, Lombok, Jakarta Bean Validation, HTML/CSS/JavaScript frontend  
**Verified Build:** `mvn compile -DskipTests` → BUILD SUCCESS (Maven 3.9.16); project configured for Java 17  

---

## Impact Number & Impact Factor Summary

| Metric | Value |
|---|---|
| Impact Number (out of 10) | 8.0 / 10.0 |
| Impact Factor Rating | Good |
| Target Impact Number | 9.0 / 10.0 |
| Gap to Target | 1.0 |

---

## Purpose

This document assesses the impact of the Secure Grocery Inventory & Order Management Platform using a 10-condition Impact Factor scoring scale. Each condition is scored as follows:

- **1.0** = Fully met — the condition is completely satisfied by the current implementation
- **0.5** = Partially met — the condition is partly satisfied or has notable gaps
- **0.0** = Not met — the condition is not satisfied

The maximum possible Impact Number is **10.0** (10 conditions × 1.0). The Impact Number is the sum of all condition scores. Impact Factor Rating bands: 9.0–10.0 = Excellent, 7.0–8.9 = Good, 5.0–6.9 = Fair, 0.0–4.9 = Poor.

---

## 10 Impact Factor Conditions

| # | Impact Condition | Score | Factual Result | Supporting Evidence |
|---|---|---|---|---|
| 1 | Core Functional Completeness | 1.0 | Full grocery operations: product/category catalog, inventory tracking, customer directory, order building, billing with line subtotals and totals, real-time stock deduction, auto-restock on order cancellation, printable invoices, low-stock alerts. | README Features; ProductController, OrderController, CustomerController, CategoryController; Product, Order, OrderItem, Customer, Category entities |
| 2 | Security & Role-Based Access Control | 1.0 | JWT-based login/register with ADMIN and STAFF roles; role enforcement on every endpoint; BCrypt password encoding; consistent JSON error responses. | SecurityConfig, JwtAuthFilter, JwtUtil, AuthController, CustomUserDetailsService, Role and User entities |
| 3 | Data Persistence & Modeling | 1.0 | Relational JPA model for Product, Category, Customer, Order, OrderItem, User, Role; MySQL for production/demo and H2 in-memory for zero-setup; automated seeded demo data and default users. | pom.xml (spring-boot-starter-data-jpa, mysql-connector-j, h2); entity package; startup seeder |
| 4 | API Design & Error Handling | 1.0 | Clean REST endpoints (`/api/products`, `/api/customers`, `/api/orders`, `/api/auth`, `/dashboard/summary`) with proper HTTP status codes; Jakarta Bean Validation; GlobalExceptionHandler returns consistent JSON errors. | controller package; GlobalExceptionHandler; dto package; README API reference |
| 5 | Automated Test Coverage | 0.5 | Unit tests present for the service layer (ProductServiceTest) using JUnit 5 + Mockito with mocked repositories. Coverage is limited to the service layer; no integration, controller, or UI tests. | src/test/java/com/grocery/management/service/ProductServiceTest.java; README Testing section |
| 6 | Build & Zero-Setup Runs | 1.0 | Maven build succeeds; H2 in-memory profile lets the app run without installing MySQL; demo data seeds on first run. | pom.xml; compile_output.txt (BUILD SUCCESS); application-h2.properties |
| 7 | Documentation & API Reference | 1.0 | Comprehensive README with features, tech stack, project structure, API endpoint reference, curl examples, frontend guide, testing instructions, and future enhancements; Postman collection provided. | README.md; docs/Grocery-Management-System.postman_collection.json |
| 8 | Frontend Integration | 1.0 | Vanilla HTML/CSS/JS frontend (login, dashboard, products, customers, orders) served directly by Spring Boot from `src/main/resources/static`; JWT stored in localStorage and attached to API calls. | README Frontend section; static resources |
| 9 | Production Readiness & DevOps | 0.0 | No Dockerfile or docker-compose for containerized deployment; no CI/CD pipeline (`.github/workflows` absent on GitHub); not configured for production deployment. | Absence of Dockerfile and `.github/workflows` on GitHub |
| 10 | Extensibility & Roadmap Coverage | 0.5 | Core features complete, but key enhancements are outstanding: pagination & sorting, refresh token / token blacklist, supplier management & purchase orders, sales reports/analytics, role-management UI. | README Future Enhancements |

---

## Score Tally

| Condition | Score |
|---|---|
| 1. Core Functional Completeness | 1.0 |
| 2. Security & Role-Based Access Control | 1.0 |
| 3. Data Persistence & Modeling | 1.0 |
| 4. API Design & Error Handling | 1.0 |
| 5. Automated Test Coverage | 0.5 |
| 6. Build & Zero-Setup Runs | 1.0 |
| 7. Documentation & API Reference | 1.0 |
| 8. Frontend Integration | 1.0 |
| 9. Production Readiness & DevOps | 0.0 |
| 10. Extensibility & Roadmap Coverage | 0.5 |
| **Total Impact Number** | **8.0 / 10.0** |

---

## Impact Factor Interpretation

An Impact Number of **8.0 / 10.0** corresponds to a **"Good"** Impact Factor Rating. The platform delivers a complete, secure, and well-documented grocery management system with strong core functionality, role-based JWT security, relational data modeling, a working browser frontend, and a zero-setup demo mode. It is a solid portfolio-quality application.

The score is held back by limited automated test coverage (service layer only), the absence of containerization (Docker), no CI/CD pipeline, and missing production-grade enhancements such as pagination, refresh tokens, supplier management, and sales analytics.

---

## Gap Analysis / Path to Target Score

**Target Impact Number: 9.0 / 10.0**  
**Current Impact Number: 8.0 / 10.0**  
**Gap to Target: 1.0**

To close the 1.0 gap and reach the target score:

| Priority | Action | Expected Effect |
|---|---|---|
| High | Add Dockerfile and docker-compose for one-command containerized setup | Improves Condition 9 |
| High | Add a GitHub Actions CI workflow (build and test on push) | Improves Condition 9 |
| Medium | Expand automated tests to controllers and the integration layer | Moves Condition 5 from 0.5 to 1.0 |
| Medium | Implement pagination and sorting on list endpoints | Advances Condition 10 |
| Low | Add refresh token / token blacklist and supplier and purchase-order management | Advances Condition 10 |

Implementing the two High-priority DevOps items (Docker plus CI) moves Condition 9 from 0.0 toward 1.0, which raises the Impact Number to **9.0 / 10.0** and meets the target.

---

## Supporting Files

| File / Path | Purpose |
|---|---|
| README.md | Project overview, features, tech stack, API reference, frontend guide, testing, future enhancements |
| pom.xml | Maven build configuration (Spring Boot 3.2.5, Java 17, dependencies, compiler setup) |
| src/main/java/com/grocery/management/ | Backend source: controllers, services, repositories, entities, DTOs, config, security, exceptions |
| src/test/java/com/grocery/management/service/ProductServiceTest.java | JUnit 5 + Mockito service-layer unit tests |
| src/main/resources/static/ | Frontend HTML/CSS/JS (login, dashboard, products, customers, orders) |
| src/main/resources/application-h2.properties | H2 in-memory zero-setup demo profile |
| docs/Grocery-Management-System.postman_collection.json | Postman collection for all API endpoints |
| compile_output.txt | Prior build evidence (BUILD SUCCESS) |

---

## Verification

| Check | Status | Evidence |
|---|---|---|
| Build | Verified | `mvn compile -DskipTests` → BUILD SUCCESS (Maven 3.9.16); compile_output.txt records BUILD SUCCESS |
| Tests | Present | ProductServiceTest (JUnit 5 + Mockito) exists; service-layer unit tests only |
| CI | None | No `.github/workflows` configured on GitHub |
| Release Tag | None | No git tags present in the repository |

---

**Document maintained by:** Cline (AI coding agent), for project author Pravin Raj  
**Last updated:** 21 December 2026  
**Next review:** 21 March 2027