'use client';

import { Company } from '@/lib/data';
import { MapPin, Globe, Link2, Mail, Users, DollarSign, AlertTriangle, Building } from 'lucide-react';

const BADGE_COLORS: Record<string, string> = {
  Customer: 'bg-green-600 text-white',
  Vendor: 'bg-blue-600 text-white',
  Incidental: 'bg-gray-500 text-white',
  'Needs Review': 'bg-amber-500 text-white',
};

const BADGE_BG_LIGHT: Record<string, string> = {
  Customer: 'bg-green-100 text-green-800',
  Vendor: 'bg-blue-100 text-blue-800',
  Incidental: 'bg-gray-200 text-gray-700',
  'Needs Review': 'bg-amber-100 text-amber-800',
};

interface CompanyCardProps {
  company: Company;
  compact?: boolean;
}

export default function CompanyCard({ company, compact = false }: CompanyCardProps) {
  const badgeColor = BADGE_COLORS[company.classification] || BADGE_COLORS['Incidental'];
  const badgeBgLight = BADGE_BG_LIGHT[company.classification] || BADGE_BG_LIGHT['Incidental'];

  return (
    <div className={`bg-white rounded-xl border border-gray-200 ${compact ? 'p-4' : 'p-6'} shadow-sm`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Building className="w-5 h-5 text-gray-400" />
            {company.company_name}
          </h3>
          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${badgeColor}`}>
            {company.classification}
          </span>
        </div>
        {company.is_exhibitor && company.booth_number > 0 && (
          <span className="bg-violet-100 text-violet-800 px-2 py-1 rounded text-xs font-medium">
            Booth #{company.booth_number}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{company.location_city}{company.location_city && company.location_country ? ', ' : ''}{company.location_country}</span>
        </div>

        {company.domain && (
          <div className="flex items-center gap-2 text-sm">
            <Globe className="w-4 h-4 text-gray-400" />
            <a
              href={`https://${company.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {company.domain}
            </a>
          </div>
        )}

        {company.primary_fit && (
          <div className="flex items-start gap-2 text-sm">
            <span className="text-gray-400 min-w-[80px]">Primary Fit:</span>
            <span className="text-gray-700">{company.primary_fit}</span>
          </div>
        )}

        {company.scale && (
          <div className="flex items-start gap-2 text-sm">
            <span className="text-gray-400 min-w-[80px]">Scale:</span>
            <span className="text-gray-700">{company.scale}</span>
          </div>
        )}

        {company.company_size && (
          <div className="flex items-start gap-2 text-sm">
            <span className="text-gray-400 min-w-[80px]">Size:</span>
            <span className="text-gray-700">{company.company_size}</span>
          </div>
        )}

        {company.one_liner && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-sm text-gray-600 italic">&quot;{company.one_liner}&quot;</p>
          </div>
        )}

        {company.message_ideas && !compact && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-sm text-gray-700">{company.message_ideas}</p>
          </div>
        )}

        {company.attendee_count > 0 && company.attendee_names_with_titles && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Users className="w-4 h-4" />
              <span className="font-medium">{company.attendee_count} Attendee{company.attendee_count !== 1 ? 's' : ''}</span>
            </div>
            <ul className="space-y-1">
              {company.attendee_names_with_titles.split(';').map((attendee, i) => (
                <li key={i} className="text-sm text-gray-700">
                  {attendee.trim()}
                </li>
              ))}
            </ul>
          </div>
        )}

        {company.attendee_emails && !compact && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Mail className="w-4 h-4" />
              <span className="font-medium">Email</span>
            </div>
            <div className="space-y-1">
              {company.attendee_emails.split(';').map((email, i) => (
                <a
                  key={i}
                  href={`mailto:${email.trim()}`}
                  className="block text-sm text-blue-600 hover:underline"
                >
                  {email.trim()}
                </a>
              ))}
            </div>
          </div>
        )}

        {company.attendee_linkedin_profiles && !compact && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Link2 className="w-4 h-4" />
              <span className="font-medium">LinkedIn</span>
            </div>
            <div className="space-y-1">
              {company.attendee_linkedin_profiles.split(';').map((url, i) => (
                <a
                  key={i}
                  href={url.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-blue-600 hover:underline"
                >
                  Profile {i + 1}
                </a>
              ))}
            </div>
          </div>
        )}

        {company.linkedin_url && !compact && (
          <div className="flex items-center gap-2 text-sm">
            <Link2 className="w-4 h-4 text-gray-400" />
            <a
              href={company.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Company LinkedIn
            </a>
          </div>
        )}

        {company.fa_match_type && !compact && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400">FA Match:</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeBgLight}`}>
                {company.fa_match_type}
              </span>
              {company.fa_total_revenue > 0 && (
                <span className="text-sm text-gray-600">
                  ${company.fa_total_revenue.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        )}

        {company.needs_review_reason && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-amber-800">Needs Review</p>
                <p className="text-sm text-amber-700">{company.needs_review_reason}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
