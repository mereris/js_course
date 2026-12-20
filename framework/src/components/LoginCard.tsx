import { LoginForm } from "./LoginForm";
import { SocialButtons } from "./SocialButtons";

export function LoginCard() {
  return (
    <div className="card">
      <h1 id="form-title">Вход в аккаунт</h1>
      <h2 className="card-header">Войти через соцсети</h2>
      <SocialButtons />
      <h2 className="card-header">Вход по логину и паролю</h2>
      <LoginForm />
    </div>
  );
}
