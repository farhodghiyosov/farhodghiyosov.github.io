import { profile } from "../profile";
import WeChatCard from "./wechat-card";

export const metadata = {
  title: `${profile.name} — WeChat`,
  description: `QR-код для добавления ${profile.name} в WeChat`,
};

export default function WeChatPage() {
  return <WeChatCard />;
}
