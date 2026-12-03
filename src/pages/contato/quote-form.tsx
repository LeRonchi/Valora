import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { buttonClasses } from "../../components/common/button-styles";
import { serviceCategories } from "../../lib/site-config";
import { cn } from "../../lib/utils";
import { buildWhatsAppUrl } from "../../lib/whatsapp";

type FormValues = {
  name: string;
  profile: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = {
  name: "",
  profile: "",
  message: "",
  consent: false,
};

const UNSURE_OPTION = "Ainda não sei";

// As opções vêm do baú: um novo serviço aparece aqui sozinho.
const profileOptions = [
  ...serviceCategories.map((service) => service.title),
  UNSURE_OPTION,
];

const inputClasses =
  "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-ink-foreground placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

function fieldClasses(hasError: boolean) {
  return cn(inputClasses, hasError && "border-red-400");
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Informe o seu nome.";
  }
  if (!values.profile) {
    errors.profile = "Escolha uma opção.";
  }
  if (!values.consent) {
    errors.consent = "Precisamos da sua concordância para continuar.";
  }

  return errors;
}

type FieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
};

function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    const url = buildWhatsAppUrl({
      subject: values.profile === UNSURE_OPTION ? undefined : values.profile,
      lines: [
        `Nome: ${values.name.trim()}`,
        values.message.trim() ? `Mensagem: ${values.message.trim()}` : "",
      ],
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  }

  function reset() {
    setValues(emptyValues);
    setErrors({});
    setWhatsappUrl(null);
  }

  if (whatsappUrl) {
    return (
      <div role="status" className="rounded-2xl border border-primary/30 bg-primary/10 p-8">
        <h2 className="font-display text-2xl font-bold">Quase lá!</h2>
        <p className="mt-3 text-ink-muted">
          Abrimos o WhatsApp com a sua mensagem pronta. É só enviar. Se a janela não abriu,
          use o botão abaixo.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("gold")}
          >
            Abrir o WhatsApp
          </a>
          <button type="button" onClick={reset} className={buttonClasses("outline")}>
            Preencher de novo
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-2xl border border-white/10 p-6 sm:p-8"
    >
      <Field label="Seu nome" htmlFor="name" error={errors.name}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Como podemos te chamar?"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={fieldClasses(Boolean(errors.name))}
        />
      </Field>

      <Field label="Sobre o que você quer falar?" htmlFor="profile" error={errors.profile}>
        <select
          id="profile"
          value={values.profile}
          onChange={(event) => update("profile", event.target.value)}
          aria-invalid={Boolean(errors.profile)}
          aria-describedby={errors.profile ? "profile-error" : undefined}
          className={fieldClasses(Boolean(errors.profile))}
        >
          <option value="" className="bg-ink">
            Selecione uma opção
          </option>
          {profileOptions.map((option) => (
            <option key={option} value={option} className="bg-ink">
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Mensagem (opcional)" htmlFor="message">
        <textarea
          id="message"
          rows={4}
          placeholder="Conte rapidamente o que você precisa."
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={inputClasses}
        />
      </Field>

      <div>
        <label htmlFor="consent" className="flex items-start gap-3 text-sm text-ink-muted">
          <input
            id="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>
            Li e concordo com a{" "}
            <Link
              to="/politica-de-privacidade"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              Política de Privacidade
            </Link>
            . Os dados informados só servem para montar a mensagem de contato: este
            formulário não guarda nada em servidor.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-sm text-red-400">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        className={buttonClasses("gold", "w-full sm:w-auto sm:self-start")}
      >
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}