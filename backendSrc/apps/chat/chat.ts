import {
  DurableObjectNamespace,
  DurableObjectState,
  Request,
  WebSocket,
} from "@cloudflare/workers-types";

declare const WebSocketPair: {
  new (): {
    0: WebSocket;
    1: WebSocket;
  };
};

interface WebSocketResponseInit extends ResponseInit {
  webSocket: WebSocket;
}

interface ChatMessage {
  user: string;
  text: string;
  id: string;
}

export class ChatDO {
  state: DurableObjectState;
  clients: Map<string, WebSocket>;

  constructor(state: DurableObjectState) {
    this.state = state;
    this.clients = new Map();
  }

  async fetch(request: Request) {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket", { status: 400 });
    }

    const [client, server] = Object.values(new WebSocketPair());
    this.handleSession(server);
    return new Response(null, {
      status: 101,
      webSocket: client,
    } as unknown as WebSocketResponseInit);
  }

  handleSession(socket: WebSocket) {
    socket.accept();

    const clientId = crypto.randomUUID();
    this.clients.set(clientId, socket);

    socket.addEventListener("message", async (event) => {
      const msg: ChatMessage = JSON.parse(event.data)
      const savedMsg = await this.saveMessage(msg);
      this.broadcast(JSON.stringify(savedMsg));
    });

    socket.addEventListener("close", () => {
      this.clients.delete(clientId);
    });
  }

  broadcast(message: string) {
    for (const client of this.clients.values()) {
      try {
        client.send(message);
      } catch (e) {
        console.error("Failed to send message", e);
      }
    }
  }

  async saveMessage(message: ChatMessage) {
    try {
      await this.state.storage.put(message.id, JSON.stringify(message));
    } catch (e) {
      console.error("D1 save failed", e);
    }
    return message;
  }
}

export async function ChatWebSocketHandler(
  request: Request,
  env: { CHAT_DO: DurableObjectNamespace }
) {
  const id = env.CHAT_DO.idFromName("MAIN_CHAT_DO");
  const stub = env.CHAT_DO.get(id);
  return stub.fetch(request);
}
