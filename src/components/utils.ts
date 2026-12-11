import * as model from "../model.js"

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function formatString(str: unknown): string {
  return String(str)
    .replace(/[^a-z0-9\-\(\)]/ig, " ")
    .replace(/\b([a-zÁ-ú]{3,})/g, capitalize);
}

export function formatModScore(n: number): string {
  return (n < 0 ? "-" : "+") + Math.abs(n)
}

export function formatAbilityScore(score: number) {
  return model.modToAbilityScore(score) +
    " (" + formatModScore(score) + ") "
}