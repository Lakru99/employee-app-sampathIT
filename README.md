# Employee Management Backend
---

## 🛠 Technology Stack

- **Java 17+**
- **Spring Boot**
  - Spring Web
  - Spring Data JPA
- **MySQL**
- **Lombok**
- **Springdoc OpenAPI (Swagger UI)**
- **Maven**

---

## ⚙️ Configuration

### Database Configuration

The database is configured in `application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/smpnew
    username: root
    password: 12345

  jpa:
    hibernate:
      ddl-auto: create

springdoc:
  swagger-ui:
    enabled: true


### API Documentation
http://localhost:8080/swagger-ui.html
