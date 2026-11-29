import { Input } from "./Input"
import { PageLayout } from "./PageLayout"
import { NoticeMessage } from "./NoticeMessage"
import { buttonClass } from "../../utils/styles"

export function AuthForm({
  mode,
}: { mode: "login" | "register" }) {
  const isLogin = mode === "login"

  const email = "";
  const password = "";
  const passwordConfirmation = "";
  const notice = null;

  function onEmailChange() {};
  function onPasswordChange() {};
  function onPasswordConfirmationChange() {};
  function onSubmit() {};
  function onSwitchMode() {};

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
            onChange={onEmailChange}
            className="gap-1"
          />
          <Input
            label="Mot de passe"
            type="password"
            placeholder="Saisissez votre mot de passe..."
            value={password}
            onChange={onPasswordChange}
            className="gap-1"
          />
          {!isLogin && (
            <Input
              label="Vérification du mot de passe"
              type="password"
              placeholder="Saisissez-le à nouveau"
              value={passwordConfirmation}
              onChange={onPasswordConfirmationChange}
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
          <p className="text-center text-[10px] text-[#777]">
            Mode démonstration : aucune authentification serveur.
          </p>
        </form>
      </section>
    </PageLayout>
  )
}
