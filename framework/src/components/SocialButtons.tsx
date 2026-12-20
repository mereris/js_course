import { SocialButton } from "./SocialButton";

function handleTelegramClick(): void {
  alert("Переход в Telegram...");
}

function handleGoogleClick(): void {
  alert("Переход в Google...");
}

export function SocialButtons() {
  return (
    <div className="social-btns">
      <SocialButton
        className="tg"
        label="Войти через Telegram"
        onClick={handleTelegramClick}
      />
      <SocialButton
        className="ggl"
        label="Войти через Google"
        onClick={handleGoogleClick}
      />
    </div>
  );
}
