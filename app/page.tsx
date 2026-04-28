'use client';

import { useState, useEffect, useMemo } from 'react';
import { loadCompanies, Company } from '@/lib/data';
import CompanyCard from '@/components/CompanyCard';
import { Search, Loader2 } from 'lucide-react';

export default function QuickLookup() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  useEffect(() => {
    loadCompanies().then((data) => {
      setCompanies(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 200);
    return () => clearTimeout(timer);
  }, [search]);

  const results = useMemo(() => {
    if (!debouncedSearch.trim()) return [];
    const q = debouncedSearch.toLowerCase();
    return companies.filter((c) => {
      const nameMatch = c.company_name?.toLowerCase().includes(q);
      const attendeeMatch = c.attendee_names_with_titles?.toLowerCase().includes(q);
      return nameMatch || attendeeMatch;
    });
  }, [companies, debouncedSearch]);

  useEffect(() => {
    if (results.length === 1) {
      setSelectedCompany(results[0]);
    }
  }, [results]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-violet-600" />
          <p className="text-gray-500">Loading companies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Quick Lookup</h1>
        <p className="text-gray-500">
          Search by company name or attendee name to find exhibitor details
        </p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search company or attendee name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
          className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
        />
      </div>

      {search && (
        <div className="mb-6">
          <p className="text-sm text-gray-500">
            {results.length === 0
              ? 'No results found'
              : `Found ${results.length} result${results.length !== 1 ? 's' : ''}`}
          </p>
        </div>
      )}

      {results.length === 0 && search && (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-2">No companies match your search</p>
          <p className="text-sm text-gray-400">Try searching by company name or attendee name</p>
        </div>
      )}

      {results.length > 1 && (
        <div className="space-y-3 mb-8">
          {results.map((company) => (
            <button
              key={company.id}
              onClick={() => setSelectedCompany(company)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedCompany?.id === company.id
                  ? 'border-violet-500 bg-violet-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-violet-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{company.company_name}</h3>
                  <p className="text-sm text-gray-500">
                    {company.location_city}{company.location_city && company.location_country ? ', ' : ''}{company.location_country}
                  </p>
                </div>
                {company.is_exhibitor && company.booth_number > 0 && (
                  <span className="text-sm text-violet-600 font-medium">Booth #{company.booth_number}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedCompany && (
        <div>
          <CompanyCard company={selectedCompany} />
        </div>
      )}
    </div>
  );
}
