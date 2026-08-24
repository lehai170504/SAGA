import { axiosClient } from "@/lib/axios";
import { AuditLogPageResponse, ApiResponse, AuditLogQueryParams } from "../types";

export const auditLogApi = {
  getAuditLogs: async (params: AuditLogQueryParams = {}) => {
    const queryParams = new URLSearchParams();
    queryParams.append("page", (params.page ?? 0).toString());
    queryParams.append("size", (params.size ?? 20).toString());
    if (params.actionType && params.actionType.trim()) {
      queryParams.append("actionType", params.actionType.trim());
    }
    if (params.actorId && params.actorId.trim()) {
      queryParams.append("actorId", params.actorId.trim());
    }

    const { data } = await axiosClient.get<ApiResponse<AuditLogPageResponse>>(
      `/admin/audit-logs?${queryParams.toString()}`
    );
    return data.data;
  },
};
