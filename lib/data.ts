import * as Papa from 'papaparse';

export interface Company {
  id: number;
  company_name: string;
  name_normalized: string;
  classification: string;
  badge_classification: string;
  is_exhibitor: boolean;
  booth_number: number;
  location_city: string;
  location_country: string;
  domain: string;
  linkedin_url: string;
  primary_fit: string;
  scale: string;
  company_size: string;
  one_liner: string;
  message_ideas: string;
  attendee_count: number;
  attendee_names_with_titles: string;
  attendee_emails: string;
  attendee_linkedin_profiles: string;
  fa_match_type: string;
  fa_total_revenue: number;
  needs_review_reason: string;
}

let _cache: Company[] | null = null;

export async function loadCompanies(): Promise<Company[]> {
  if (_cache) return _cache;
  return new Promise((resolve) => {
    Papa.parse("/data/cpma_flat.csv", {
      download: true,
      header: true,
      complete: (results) => {
        const raw = results.data as Record<string, unknown>[];
        _cache = raw.map((r) => ({
          id: Number(r.id) || 0,
          company_name: String(r.company_name || ''),
          name_normalized: String(r.name_normalized || ''),
          classification: String(r.classification || ''),
          badge_classification: String(r.badge_classification || ''),
          is_exhibitor: r.is_exhibitor === true || r.is_exhibitor === "true" || r.is_exhibitor === 1 || r.is_exhibitor === "1",
          booth_number: parseInt(String(r.booth_number || "0"), 10),
          location_city: String(r.location_city || ''),
          location_country: String(r.location_country || ''),
          domain: String(r.domain || ''),
          linkedin_url: String(r.linkedin_url || ''),
          primary_fit: String(r.primary_fit || ''),
          scale: String(r.scale || ''),
          company_size: String(r.company_size || ''),
          one_liner: String(r.one_liner || ''),
          message_ideas: String(r.message_ideas || ''),
          attendee_count: parseInt(String(r.attendee_count || "0"), 10),
          attendee_names_with_titles: String(r.attendee_names_with_titles || ''),
          attendee_emails: String(r.attendee_emails || ''),
          attendee_linkedin_profiles: String(r.attendee_linkedin_profiles || ''),
          fa_match_type: String(r.fa_match_type || ''),
          fa_total_revenue: parseFloat(String(r.fa_total_revenue || "0")),
          needs_review_reason: String(r.needs_review_reason || ''),
        }));
        resolve(_cache!);
      },
    });
  });
}
