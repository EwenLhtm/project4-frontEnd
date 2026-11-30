import { Input } from "../common/Input";
import { PageLayout } from "../common/PageLayout";
import { NoticeMessage } from "../common/NoticeMessage";
import { buttonClass } from "../../utils/styles";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, register } from "../../features/auth/authService";
import type { LoginResponse, RegisterReponse } from "../../features/auth/auth.types";
import type { Notice } from "../../utils/types";

export function AuthForm({
  mode,
}: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const isLogin = mode === "login"

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [notice, setNotice] = useState<Notice | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setNotice(null);
    
    try {
      if (mode == "login") {
        const userData: LoginResponse = await login({
          email,
          password
        });

        const token = userData.token;
        localStorage.setItem("token", token);

        navigate("/dashboard");
      } else if (mode == "register") {
        await register({
          email,
          password,
          passwordConfirmation
        });

        navigate("/login");
      }
    }catch (error: any) {
      setNotice({
        message: error.message,
        variant: "error"
      })
    } finally {

    }

  };

  function onSwitchMode() {
    console.log("test");
    if (mode === "login") {
      navigate('/register');
    } else {
      navigate('/login');
    }
  };

  return (
    <PageLayout>
      <section className="w-full max-w-[440px] rounded-lg bg-white p-5 shadow-[0_8px_28px_rgba(94,48,42,0.12)] sm:p-7">
        <form className="flex flex-col gap-3" onSubmit={onSubmit}>
          <h1 className="mb-1 text-center text-lg font-semibold">
            {isLogin ? "Connexion" : "Créer un compte"}
          </h1>
          <Input
            label="Email"
            type="email"
            placeholder="Saisissez votre email..."
            value={email}
            onChange={setEmail}
            className="gap-1"
          />
          <Input
            label="Mot de passe"
            type="password"
            placeholder="Saisissez votre mot de passe..."
            value={password}
            onChange={setPassword}
            className="gap-1"
          />
          {!isLogin && (
            <Input
              label="Vérification du mot de passe"
              type="password"
              placeholder="Saisissez-le à nouveau"
              value={passwordConfirmation}
              onChange={setPasswordConfirmation}
              className="gap-1"
            />
          )}

          <button
            type="button"
            className="self-center py-1 text-xs text-[#b9784a] hover:underline"
            onClick={onSwitchMode}
          >
            {isLogin ? "Créer un compte" : "J'ai déjà un compte"}
          </button>

          <button type="submit" className={buttonClass}>
            {isLogin ? "Connexion" : "Créer mon compte"}
          </button>

          <NoticeMessage notice={notice} />
        </form>
      </section>
    </PageLayout>
  )
}
