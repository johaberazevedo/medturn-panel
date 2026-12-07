"use client";

import React, { useMemo, useState } from "react";

export default function SolicitarImplantacaoPage() {
  const [responsavel, setResponsavel] = useState("");
  const [cargo, setCargo] = useState("");
  const [emailContato, setEmailContato] = useState("");
  const [telefone, setTelefone] = useState("");
  const [organizacao, setOrganizacao] = useState("");
  const [cidade, setCidade] = useState("");
  const [qtdServicos, setQtdServicos] = useState("");
  const [qtdProfissionais, setQtdProfissionais] = useState("");
  const [mensagemExtra, setMensagemExtra] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const supportEmail = "anestplus@outlook.com";

  const payload = useMemo(() => {
    const parts = [
      "Pedido de proposta do MedTurn",
      "",
      `Responsável: ${responsavel.trim()}`,
      `Função: ${cargo.trim()}`,
      `E-mail de contato: ${emailContato.trim()}`,
      `Telefone/WhatsApp (opcional): ${telefone.trim() || "-"}`,
      "",
      `Grupo médico ou hospital: ${organizacao.trim()}`,
      `Cidade/UF: ${cidade.trim()}`,
      `Serviços com escala própria: ${qtdServicos}`,
      `Profissionais nas escalas (aproximado): ${qtdProfissionais}`,
      "",
      "Observações:",
      mensagemExtra.trim() || "-",
    ];
    return parts.join("\n");
  }, [responsavel, cargo, emailContato, telefone, organizacao, cidade, qtdServicos, qtdProfissionais, mensagemExtra]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent("Pedido de proposta — MedTurn");
    const body = encodeURIComponent(payload);
    return `mailto:${supportEmail}?subject=${subject}&body=${body}`;
  }, [payload, supportEmail]);

  async function copiarMensagem(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(payload);
      setCopyStatus("copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = payload;
      document.body.appendChild(ta);
      try {
        ta.select();
        setCopyStatus(document.execCommand("copy") ? "copied" : "error");
      } catch {
        setCopyStatus("error");
      } finally {
        ta.remove();
      }
    }
  }

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <header style={{ marginBottom: 16 }}>
          <div style={styles.badge}>MedTurn</div>
          <h1 style={styles.title}>Solicitar proposta</h1>
          <p style={styles.subtitle}>
            Conte como o seu grupo médico ou hospital organiza as escalas. Use os dados abaixo para preparar o pedido de proposta do MedTurn.
          </p>
        </header>

        <form style={styles.form} onChange={() => {
          if (copyStatus !== "idle") setCopyStatus("idle");
        }} onSubmit={(event) => {
          event.preventDefault();
          window.location.href = mailtoHref;
        }}>
          <Field label="Nome do responsável" required>
            <input
              style={styles.input}
              required
              pattern={".*\\S.*"}
              value={responsavel}
              onChange={(e) => setResponsavel(e.target.value)}
              placeholder="Ex: Maria Souza"
              autoComplete="name"
            />
          </Field>

          <Field label="Função" required>
            <input
              style={styles.input}
              required
              pattern={".*\\S.*"}
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Ex: Coordenação de Escalas / Direção"
              autoComplete="organization-title"
            />
          </Field>

          <Field label="E-mail de contato do responsável" required>
            <input
              style={styles.input}
              type="email"
              required
              value={emailContato}
              onChange={(e) => setEmailContato(e.target.value)}
              placeholder="Ex: responsavel@email.com"
              autoComplete="email"
              inputMode="email"
            />
          </Field>

          <Field label="Telefone/WhatsApp (opcional)">
            <input
              style={styles.input}
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="Ex: (71) 9XXXX-XXXX"
              inputMode="tel"
              autoComplete="tel"
            />
          </Field>

          <Field label="Grupo médico ou hospital" required>
            <input
              style={styles.input}
              required
              pattern={".*\\S.*"}
              value={organizacao}
              onChange={(e) => setOrganizacao(e.target.value)}
              placeholder="Ex: Grupo de anestesia ou Hospital Geral"
              autoComplete="organization"
            />
          </Field>

          <Field label="Cidade/UF" required>
            <input
              style={styles.input}
              required
              pattern={".*\\S.*"}
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Ex: Salvador/BA"
            />
          </Field>

          <Field label="Quantos serviços têm escala própria?" required>
            <input
              style={styles.input}
              type="number"
              min={1}
              step={1}
              required
              value={qtdServicos}
              onChange={(e) => setQtdServicos(e.target.value)}
              placeholder="Ex: 2"
              inputMode="numeric"
            />
          </Field>

          <Field label="Quantos profissionais participam das escalas? (aproximado)" required>
            <input
              style={styles.input}
              type="number"
              min={1}
              step={1}
              required
              value={qtdProfissionais}
              onChange={(e) => setQtdProfissionais(e.target.value)}
              placeholder="Ex: 35"
              inputMode="numeric"
            />
          </Field>

          <Field label="Observações (opcional)">
            <textarea
              style={{ ...styles.input, minHeight: 90, resize: "vertical" as const }}
              value={mensagemExtra}
              onChange={(e) => setMensagemExtra(e.target.value)}
              placeholder="Ex: Queremos iniciar pelo mês X, com regras de feriado e relatórios de pagamento."
            />
          </Field>

          <div style={styles.actions}>
            <button type="submit" style={styles.primaryBtn} aria-describedby="proposal-email-help">
              Preparar pedido de proposta por e-mail
            </button>

            <button type="button" onClick={(event) => void copiarMensagem(event.currentTarget.form)} style={styles.secondaryBtn}>
              Copiar mensagem
            </button>
          </div>

          <div style={styles.helperRow}>
            <p id="proposal-email-help" style={styles.helper}>
              O botão abre seu aplicativo de e-mail com o pedido preenchido. Revise e toque em Enviar.
              Se preferir, copie a mensagem e envie para {supportEmail}.
            </p>
            <p role="status" style={styles.ok}>
              {copyStatus === "copied" && "Mensagem copiada. Cole e envie pelo seu e-mail para concluir o pedido."}
              {copyStatus === "error" && "Não foi possível copiar. Use o botão para preparar o e-mail."}
            </p>
          </div>

          <hr style={styles.hr} />

          <p style={styles.footer}>
            Após receber o pedido, nossa equipe entra em contato para alinhar a proposta e os primeiros passos da implantação.
          </p>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label style={styles.field}>
      <div style={styles.labelRow}>
        <span style={styles.label}>{label}</span>
        {required ? <span style={styles.req}>Obrigatório</span> : null}
      </div>
      {children}
    </label>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 18,
    background: "#f6f7fb",
  },
  card: {
    width: "100%",
    maxWidth: 720,
    background: "white",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    border: "1px solid rgba(0,0,0,0.06)",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    background: "rgba(0, 122, 255, 0.10)",
    color: "#0a66ff",
    width: "fit-content",
    marginBottom: 10,
  },
  title: { fontSize: 28, margin: 0, fontWeight: 800, letterSpacing: -0.2 },
  subtitle: { margin: "8px 0 0 0", color: "rgba(0,0,0,0.65)", lineHeight: 1.4 },
  form: { marginTop: 12 },
  field: { display: "block", marginTop: 14 },
  labelRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  label: { fontSize: 14, fontWeight: 700, marginBottom: 6 },
  req: {
    fontSize: 12,
    padding: "2px 8px",
    borderRadius: 999,
    background: "rgba(255, 149, 0, 0.12)",
    color: "#b45d00",
    fontWeight: 700,
  },
  input: {
    width: "100%",
    padding: "12px 12px",
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.12)",
    outline: "none",
    fontSize: 14,
    background: "#fff",
  },
  actions: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 14px",
    borderRadius: 12,
    background: "#0a66ff",
    color: "white",
    fontWeight: 800,
    cursor: "pointer",
    textWrap: "balance",
    textDecoration: "none",
    border: "1px solid rgba(0,0,0,0.06)",
  },
  secondaryBtn: {
    padding: "12px 14px",
    borderRadius: 12,
    background: "rgba(0,0,0,0.04)",
    border: "1px solid rgba(0,0,0,0.08)",
    fontWeight: 800,
    cursor: "pointer",
  },
  helperRow: { marginTop: 10, minHeight: 22 },
  helper: { fontSize: 13, color: "rgba(0,0,0,0.60)" },
  ok: { fontSize: 13, fontWeight: 800, color: "rgba(0,0,0,0.75)" },
  hr: { margin: "18px 0", border: "none", borderTop: "1px solid rgba(0,0,0,0.08)" },
  footer: { margin: 0, fontSize: 13, color: "rgba(0,0,0,0.60)" },
};
