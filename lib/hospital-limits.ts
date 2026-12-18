"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Slots = Readonly<Record<"manha" | "tarde" | "noite", number>>;
const legacy: Slots = { manha: 8, tarde: 8, noite: 4 };

type Limits = {
  slots: Slots | null;
  configured: boolean;
  notice?: string;
};

async function readSlots(hospitalId: string): Promise<Limits> {
  try {
    const { data, error } = await supabase
      .from("hospital_limits")
      .select("hospital_id, max_day_slots, max_night_slots, enforce_limits")
      .eq("hospital_id", hospitalId)
      .maybeSingle();

    if (error) throw error;
    // A RLS também pode tornar uma configuração existente invisível.
    if (!data) {
      return {
        slots: legacy,
        configured: false,
        notice: "Sem configuração visível para esta unidade. Usando a referência 8/8/4.",
      };
    }
    if (data.hospital_id !== hospitalId) throw new Error("Unidade divergente");
    if (data.enforce_limits === false) return { slots: legacy, configured: false };

    const { max_day_slots: day, max_night_slots: night } = data;
    if (
      data.enforce_limits !== true ||
      !Number.isInteger(day) || day < 0 ||
      !Number.isInteger(night) || night < 0 ||
      day + night === 0
    ) {
      throw new Error("Limites inválidos");
    }
    return { slots: { manha: day, tarde: day, noite: night }, configured: true };
  } catch {
    return {
      slots: null,
      configured: false,
      notice: "Não foi possível consultar os limites. Recarregue a página antes de adicionar vagas.",
    };
  }
}

export function useHospitalLimits(hospitalId: string | null): Limits | null {
  // A → B → A exige uma nova leitura de A, mesmo que B ainda esteja pendente.
  const selection = useMemo(() => ({ hospitalId }), [hospitalId]);
  const [loaded, setLoaded] = useState<{
    selection: typeof selection;
    result: Limits;
  } | null>(null);

  useEffect(() => {
    const id = selection.hospitalId;
    if (!id) return;
    let current = true;
    readSlots(id).then((result) => {
      if (current) setLoaded({ selection, result });
    });
    return () => { current = false; };
  }, [selection]);

  return loaded?.selection === selection ? loaded.result : null;
}

type Period = keyof Slots;
type PlannedSlot = { date: string; period: Period };
type SavedDay = { date: string; rows: readonly { period: Period | "24h" }[] };

export async function capacityIssue(
  hospitalId: string,
  planned: readonly PlannedSlot[],
  savedDay?: SavedDay,
): Promise<string | null> {
  // Somente o salvamento do próprio dia admite manter ou reduzir um excesso.
  const counts = new Map<string, { date: string; period: Period; total: number }>();
  for (const { date, period } of planned) {
    const key = date + "/" + period;
    const item = counts.get(key);
    if (item) item.total++;
    else counts.set(key, { date, period, total: 1 });
  }

  const toCheck = [...counts.values()].filter(({ date, period, total }) =>
    savedDay?.date !== date ||
    total > savedDay.rows.filter((r) => r.period === period).length
  );
  if (savedDay && toCheck.length === 0) return null;

  const { slots, configured } = await readSlots(hospitalId);
  if (!slots) return "Não foi possível confirmar a capacidade da unidade. Tente novamente.";
  if (!configured) return null;

  const label = { manha: "manhã", tarde: "tarde", noite: "noite" };
  for (const { date, period, total } of toCheck) {
    const max = slots[period];
    if (total > max) {
      const day = date.split("-").reverse().join("/");
      return `Capacidade excedida em ${day} (${label[period]}). A escala tem ${total} e o limite é ${max}. Nenhuma alteração foi enviada.`;
    }
  }
  return null;
}
