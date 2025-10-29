import { RouterType } from "../../router";
import { ChatWebSocketHandler } from "./chat";

export default function registerChatRoutes(router: RouterType) {
  router.get("/ws/chat/", ChatWebSocketHandler);
}
