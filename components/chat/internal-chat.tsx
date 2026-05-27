"use client";

import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { apiClient } from "@/lib/api-client";
import type { Conversation } from "@/lib/types";

export function InternalChat() {
  const conversationsQuery = useQuery({
    queryKey: ["chat"],
    queryFn: async () => (await apiClient.get<Conversation[]>("/chat")).data
  });

  const conversations = conversationsQuery.data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Internal Chat</h2>
        <p className="text-sm text-muted-foreground">Coordinate one-to-one worker updates and task-specific dispatch rooms.</p>
      </div>
      <Card className="grid min-h-[620px] overflow-hidden lg:grid-cols-[320px_1fr]">
        <aside className="border-r bg-card">
          <div className="border-b p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search conversations" />
            </div>
          </div>
          <div className="p-4 text-sm text-muted-foreground">
            {conversations.length === 0 ? "No conversations yet." : `${conversations.length} conversations`}
          </div>
        </aside>
        <section className="flex items-center justify-center p-8 text-center text-sm text-muted-foreground">
          Chat will populate when worker messages are connected to the database.
        </section>
      </Card>
    </div>
  );
}
