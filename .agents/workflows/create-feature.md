---
description: Generate a complete feature including Controller, Service, and Repository.
---

Khi được yêu cầu tạo một feature mới, hãy thực hiện tuần tự các bước sau:
1. Hỏi tôi tên Entity và Module chứa nó (ví dụ: `Task` thuộc module `project`).
2. Tạo Entity class (JPA hoặc Neo4j tùy vào yêu cầu) với Lombok annotations.
3. Tạo Repository interface.
4. Tạo Request DTO và Response DTO.
5. Tạo Service interface và Service Impl class, inject Repository.
6. Tạo Controller class, inject Service, định nghĩa các endpoint CRUD cơ bản.
7. Cung cấp hướng dẫn ngắn gọn cách test API.