import { useQuery } from "@tanstack/react-query";
import { auditLogApi } from "./auditLogApi";
import { AuditLogQueryParams } from "../types";

export const useAuditLogs = (params: AuditLogQueryParams = {}) => {
  return useQuery({
    queryKey: ["admin-audit-logs", params.page, params.size, params.actionType, params.actorId],
    queryFn: () => auditLogApi.getAuditLogs(params),
  });
};
