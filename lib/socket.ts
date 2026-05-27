import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getOperationsSocket() {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? "ws://localhost:4000", {
      autoConnect: false,
      transports: ["websocket"]
    });
  }

  return socket;
}
