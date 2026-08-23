---
description: Implement logic to parse webhook payloads and sync with Neo4j/Postgres.
---

Khi tôi cần code xử lý Webhook:
1. Yêu cầu tôi cung cấp JSON payload mẫu từ Jira hoặc GitHub.
2. Viết DTO để parse JSON payload đó.
3. Viết logic trong Service để:
   - Cập nhật thông tin vào PostgreSQL (nếu là Task).
   - Cập nhật/Tạo mới `Node` và thiết lập `Relationship` trong Neo4j (để vẽ Traceability Graph).
4. Đảm bảo có bắt Exception và trả về HTTP Status phù hợp cho phía Webhook provider.