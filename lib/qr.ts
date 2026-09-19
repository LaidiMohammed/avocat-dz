import { customAlphabet } from "nanoid";

const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const nanoid8 = customAlphabet(alphabet, 4);

export function generateDossierId() {
  return `ADV-${nanoid8()}`;
}

export function buildQrPayload(input: {
  id: string;
  avocat: string;
  tribunalFr: string;
  tribunalAr: string;
  statut: string;
}) {
  const verifyUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/verify/${input.id}`
      : `/verify/${input.id}`;
  return JSON.stringify({ ...input, verifyUrl, v: 1 });
}
