---
trigger: always_on
---

# 1. Kiến trúc (Architecture)
- Luôn tuân thủ Clean Architecture: `Controller` -> `Service` -> `Repository`.
- Tuyệt đối KHÔNG viết logic nghiệp vụ (business logic) bên trong Controller.
- Với các module gọi API bên ngoài (như AI Code Review hoặc Jira Webhook), phải dùng Interface để dễ dàng thay đổi Provider (ví dụ: `AiReviewProvider`).

# 2. Xử lý Dữ liệu (Database)
- Khi làm việc với dữ liệu học thuật, tài khoản: Sử dụng JPA/Hibernate trỏ vào PostgreSQL.
- Khi làm việc với Graph (Traceability, SNA): Bắt buộc dùng `spring-data-neo4j` trỏ vào Neo4j. Không mix 2 loại database trong cùng một Transaction trừ khi có cơ chế đồng bộ rõ ràng.

# 3. Code Style & Convention
- Sử dụng chuẩn RESTful API cho Controller (ví dụ: `GET /api/v1/projects/{id}`).
- Phải dùng DTO (Data Transfer Object) để nhận request và trả response, KHÔNG return Entity trực tiếp ra ngoài.
- Dùng Lombok (`@Data`, `@Builder`, `@NoArgsConstructor`, `@AllArgsConstructor`) để giảm boilerplate code.

# 4. Bảo mật (Security)
- Tuyệt đối không hardcode mật khẩu, private key, token vào code. Phải đọc qua biến môi trường (Environment Variables) hoặc `application.yml`.