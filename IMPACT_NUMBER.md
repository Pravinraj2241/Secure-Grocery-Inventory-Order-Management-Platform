Impact Number: 70/100

## Top 5 Most Important Impact Number Explanation Points

1. **Broad Business Value** – The system covers end-to-end grocery operations: product catalog, inventory tracking, customer billing, order processing, low-stock alerts, and real-time stock deduction. This addresses multiple pain points for store owners and retailers, delivering significant operational efficiency and revenue protection.

2. **Role-Based Security & JWT Authentication** – Two distinct roles (`ADMIN`, `STAFF`) with secure JWT tokens, role checks on every endpoint, and proper HTTP status codes. Enhances data integrity and compliance, making the platform suitable for internal corporate tools.

3. **Zero-Setup Demo Mode (H2 In-Memory)** – Allows immediate running without installing MySQL, reducing barrier to entry and enabling rapid prototyping / learning. Seeded demo data speeds up onboarding.

4. **Comprehensive Testing & Documentation** – Unit tests (JUnit 5 + Mockito) for the service layer, plus detailed README covering features, API endpoints, getting started, and a Postman collection. Improves maintainability, confidence in production, and ease of adoption.

5. **Modern Tech Stack & Best Practices** – Spring Boot 3.2.5, Maven, Lombok, Jakarta Bean Validation, JDK 17 patch builds, explicit compiler flags for module encapsulation. These choices ensure long-term stability, security hardening, and compatibility with newer Java versions.

### Factors That Lower the Score
- Missing advanced features: pagination & sorting, token refresh/blacklist, supplier management & purchase orders, sales reports/analytics, Docker support.
- Frontend assets were stripped from the repository; some references remain in docs.
- Project is a personal portfolio piece rather than an enterprise-grade deployment, limiting scalability and integration potential.

Overall, the project delivers a solid, fully functional full-stack application with strong security, testing, and documentation, scoring 70 out of 100 — high value but leaving room for future enhancements.