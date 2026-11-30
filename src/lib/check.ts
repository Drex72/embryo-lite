import { evaluate } from "mathjs";
import type { Check } from "@/quiz/baseline";

// Turn what a student types ("x = 3 or -1/2", "(3+√5)/2", "12x²−12x+5") into something mathjs can read.
export function normalize(raw: string) {
  return raw.toLowerCase()
    .replace(/[−–]/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").replace(/½/g, "(1/2)")
    .replace(/√\s*(\([^)]*\)|\d+(?:\.\d+)?|[a-z])/g, "sqrt($1)")
    .replace(/sqrt\s*(\d+(?:\.\d+)?)/g, "sqrt($1)")
    .replace(/km|units?|°/g, "")
    .trim();
}

const num = (s: string) => { try { const v = evaluate(s); return typeof v === "number" && Number.isFinite(v) ? v : NaN; } catch { return NaN; } };
const at = (s: string, x: number) => { try { const v = evaluate(s, { x }); return typeof v === "number" ? v : NaN; } catch { return NaN; } };
const XS = [0.7, 1.3, 2.9, -1.1, 4.2];
const rhs = (s: string) => s.split("=").pop()!.trim(); // "dy/dx = 12x^2..." → right-hand side

export function isCorrect(input: string, check: Check): boolean {
  const s = normalize(input);
  if (!s) return false;
  switch (check.kind) {
    case "num": {
      if (check.exact && !/sqrt/.test(s)) return false;
      const got = s.split(/,|;|\bor\b|\band\b/).map((p) => num(rhs(p))).filter((v) => !Number.isNaN(v));
      const tol = check.tol ?? 1e-6, want = [...check.values];
      if (got.length !== want.length) return false;
      return got.every((g) => { const i = want.findIndex((w) => Math.abs(w - g) <= tol); return i >= 0 && !!want.splice(i, 1); });
    }
    case "expr":
      return XS.every((x) => Math.abs(at(rhs(s), x) - at(normalize(check.expr), x)) < 1e-6);
    case "ineq":
      return check.accept.includes(s.replace(/\s+/g, ""));
    case "factors": {
      const prod = s.split(/,|;|\band\b/).map((p) => `(${p.trim()})`).join("*"), want = normalize(check.expr);
      const sameSign = XS.every((x) => Math.abs(at(prod, x) - at(want, x)) < 1e-6);
      return sameSign || XS.every((x) => Math.abs(at(prod, x) + at(want, x)) < 1e-6);
    }
  }
}
