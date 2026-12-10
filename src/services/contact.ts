export function normalizeContactEmail(value: unknown):string|null{
  if(typeof value!=='string')return null;
  const email=value.trim();
  return email.length<=254&&/^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(email)?email:null;
}
export const contactEmail=normalizeContactEmail(import.meta.env?.VITE_GLARICA_CONTACT_EMAIL);
