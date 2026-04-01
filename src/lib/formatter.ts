export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString()
}

export function formatMoney(value: string) {
  return Number(value).toLocaleString("en-IN")
}
