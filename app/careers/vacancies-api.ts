// Client helpers for the core banking HR API (open vacancies and applications).
const API = 'https://core-banking-api.vapicha.com/api/hr';

export type Vacancy = {
 id: number; ref: string; title: string; department: string | null; employment_type: string | null;
 openings: number; description: string | null; closing_date: string | null; branch_name: string | null;
};

export type Application = { vacancyId: number; fullName: string; email: string; phone: string; profileUrl: string; motivation: string };

async function post(path: string, body: unknown, signal?: AbortSignal) {
 const response = await fetch(`${API}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal });
 const data = await response.json().catch(() => null);
 if (!response.ok) throw new Error((data && (data.message || data.error)) || 'Something went wrong. Please try again.');
 return data;
}

export async function listVacancies(signal?: AbortSignal): Promise<Vacancy[]> {
 const data = await post('listOpenVacancies', {}, signal);
 return Array.isArray(data?.vacancies) ? data.vacancies : [];
}

export async function applyForVacancy(application: Application) {
 await post('applyForVacancy', application);
}

/** "full_time" → "Full-time" */
export function formatEmploymentType(type: string | null) {
 if (!type) return '';
 const text = type.replace(/_/g, ' ').toLowerCase().replace(/^(full|part) time$/, '$1-time');
 return text.charAt(0).toUpperCase() + text.slice(1);
}

/** "2026-12-18" → "Closes 18 Dec 2026" */
export function formatClosingDate(date: string | null) {
 if (!date) return '';
 const parsed = new Date(`${date.slice(0, 10)}T00:00:00`);
 if (Number.isNaN(parsed.getTime())) return '';
 return `Closes ${parsed.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`;
}
