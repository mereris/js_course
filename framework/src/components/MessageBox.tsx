import { useAuthStore } from "../store/authStore";

export function MessageBox() {
  const message = useAuthStore((state) => state.message);
  const className = message === null ? "message-box" : `message-box ${message.type}`;

  return (
    <div id="message-box" className={className} role="alert" aria-live="assertive">
      {message?.text}
    </div>
  );
}