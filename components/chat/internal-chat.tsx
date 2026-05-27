"use client";

import { Paperclip, Search, Send } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { conversations } from "@/lib/mock-data";
import type { ChatMessage, Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";

export function InternalChat() {
  const [conversationList, setConversationList] = useState<Conversation[]>(conversations);
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [message, setMessage] = useState("");
  const activeConversation = conversationList.find((conversation) => conversation.id === activeId) ?? conversationList[0];

  const sendMessage = () => {
    if (!message.trim()) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `M-${Date.now()}`,
      sender: "Ops",
      body: message,
      timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
      isMine: true
    };

    setConversationList((current) =>
      current.map((conversation) =>
        conversation.id === activeConversation.id
          ? { ...conversation, messages: [...conversation.messages, newMessage], unread: 0 }
          : conversation
      )
    );
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-normal">Internal Chat</h2>
        <p className="text-sm text-muted-foreground">Coordinate one-to-one worker updates and task-specific dispatch rooms.</p>
      </div>
      <Card className="grid min-h-[680px] overflow-hidden lg:grid-cols-[320px_1fr]">
        <aside className="border-r bg-card">
          <div className="border-b p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search conversations" />
            </div>
          </div>
          <div className="divide-y">
            {conversationList.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setActiveId(conversation.id)}
                className={cn("flex w-full items-start justify-between gap-3 p-4 text-left hover:bg-secondary", activeId === conversation.id && "bg-secondary")}
              >
                <div>
                  <p className="font-medium">{conversation.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{conversation.subtitle}</p>
                </div>
                {conversation.unread > 0 && <Badge variant="default">{conversation.unread}</Badge>}
              </button>
            ))}
          </div>
        </aside>
        <section className="flex min-w-0 flex-col">
          <div className="border-b p-4">
            <p className="font-semibold">{activeConversation.title}</p>
            <p className="text-sm text-muted-foreground">{activeConversation.subtitle}</p>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto bg-muted/30 p-4">
            {activeConversation.messages.map((chatMessage) => (
              <div key={chatMessage.id} className={cn("flex", chatMessage.isMine ? "justify-end" : "justify-start")}>
                <div className={cn("max-w-[78%] rounded-lg border bg-card p-3 shadow-sm", chatMessage.isMine && "bg-primary text-primary-foreground")}>
                  <div className="mb-1 flex items-center justify-between gap-4 text-xs opacity-80">
                    <span>{chatMessage.sender}</span>
                    <span>{chatMessage.timestamp}</span>
                  </div>
                  <p className="text-sm">{chatMessage.body}</p>
                  {chatMessage.attachmentName && (
                    <div className="mt-2 inline-flex items-center gap-2 rounded-md bg-background/70 px-2 py-1 text-xs text-foreground">
                      <Paperclip className="h-3 w-3" />
                      {chatMessage.attachmentName}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t bg-card p-4">
            <Button variant="outline" size="icon" aria-label="Attach file">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Input
              placeholder="Message worker or task room"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  sendMessage();
                }
              }}
            />
            <Button size="icon" aria-label="Send message" onClick={sendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </Card>
    </div>
  );
}
