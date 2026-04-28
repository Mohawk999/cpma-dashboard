'use client';

import { useState, useEffect, useMemo } from 'react';
import { loadCompanies, Company } from '@/lib/data';
import CompanyCard from '@/components/CompanyCard';
import { ChevronLeft, ChevronRight, Save, Copy, Trash2, Download, Loader2 } from 'lucide-react';

type SegmentFilter = 'all' | 'Customer' | 'Vendor' | 'exhibitor';

const DRAFT_STORAGE_KEY = 'cpma_email_drafts';

function generateEmailTemplate(company: Company): string {
  const firstAttendee = company.attendee_names_with_titles?.split(';')[0] || '';
  const firstName = firstAttendee.split('(')[0].trim().split(' ')[0] || 'there';
  const location = company.location_city ? ` (${company.location_city})` : '';
  
  return `Hi ${firstName},

I noticed your operation at CPMA this week${location} and wanted to connect regarding ${company.message_ideas || 'potential collaboration'}.

${company.message_ideas ? company.message_ideas.substring(0, 100) + '...' : '[Personalized opening based on company research]'}

[Insert your pitch here — primary fit: ${company.primary_fit || 'to be determined'}]

Looking forward to connecting at the show.

Best,
`;
}

export default function EmailWriterPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [currentDraft, setCurrentDraft] = useState('');
  const [saveStatus, setSaveStatus] = useState<string>('');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');

  useEffect(() => {
    loadCompanies().then((data) => {
      setCompanies(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (stored) {
        setDrafts(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load drafts from localStorage', e);
    }
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      if (segmentFilter === 'all') return true;
      if (segmentFilter === 'exhibitor') return c.is_exhibitor;
      return c.classification === segmentFilter;
    });
  }, [companies, segmentFilter]);

  const currentCompany = filteredCompanies[currentIndex];
  const totalFiltered = filteredCompanies.length;

  useEffect(() => {
    if (currentCompany) {
      const companyName = currentCompany.company_name;
      const savedDraft = drafts[companyName];
      if (savedDraft) {
        setCurrentDraft(savedDraft);
      } else {
        setCurrentDraft(generateEmailTemplate(currentCompany));
      }
    }
  }, [currentIndex, currentCompany]);

  useEffect(() => {
    if (selectedCompanyId) {
      const idx = filteredCompanies.findIndex((c) => String(c.id) === selectedCompanyId);
      if (idx >= 0) {
        setCurrentIndex(idx);
      }
    }
  }, [selectedCompanyId]);

  const saveDraft = () => {
    if (!currentCompany) return;
    const companyName = currentCompany.company_name;
    const newDrafts = { ...drafts, [companyName]: currentDraft };
    setDrafts(newDrafts);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(newDrafts));
      setSaveStatus(`Saved (${currentDraft.length} chars)`);
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (e) {
      console.error('Failed to save draft', e);
    }
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(currentDraft);
      setSaveStatus('Copied!');
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  const clearDraft = () => {
    if (!currentCompany) return;
    const companyName = currentCompany.company_name;
    const newDrafts = { ...drafts };
    delete newDrafts[companyName];
    setDrafts(newDrafts);
    setCurrentDraft(generateEmailTemplate(currentCompany));
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(newDrafts));
    } catch (e) {
      console.error('Failed to update localStorage', e);
    }
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => Math.min(totalFiltered - 1, prev + 1));
  };

  const exportCSV = () => {
    const savedDrafts = Object.entries(drafts).filter(([, draft]) => draft.trim().length > 0);
    if (savedDrafts.length === 0) {
      alert('No drafts to export');
      return;
    }

    const csvRows = ['Company Name,Draft'];
    savedDrafts.forEach(([companyName, draft]) => {
      const escapedDraft = draft.replace(/"/g, '""').replace(/\n/g, ' ');
      csvRows.push(`"${companyName}","${escapedDraft}"`);
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cpma_email_drafts.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
    <div className="p-8 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Writer</h1>
        <p className="text-gray-500">
          Write personalized outreach emails company by company
        </p>
      </div>

      {/* Segment Filter */}
      <div className="mb-6 flex gap-4">
        {(['all', 'Customer', 'Vendor', 'exhibitor'] as const).map((filter) => (
          <label
            key={filter}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-colors ${
              segmentFilter === filter
                ? 'border-violet-500 bg-violet-50 text-violet-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            <input
              type="radio"
              name="segment"
              value={filter}
              checked={segmentFilter === filter}
              onChange={() => {
                setSegmentFilter(filter);
                setCurrentIndex(0);
              }}
              className="sr-only"
            />
            <span className="text-sm font-medium">
              {filter === 'all' ? 'All' : filter === 'exhibitor' ? 'Exhibitors Only' : filter}
            </span>
          </label>
        ))}
      </div>

      {/* Navigation Bar */}
      <div className="mb-6 bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToNext}
              disabled={currentIndex === totalFiltered - 1}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <select
              value={currentCompany ? String(currentCompany.id) : ''}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            >
              {filteredCompanies.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.company_name}
                </option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-medium">Company {currentIndex + 1} of {totalFiltered}</span>
            {currentCompany && (
              <span className="ml-2 text-gray-500">— {currentCompany.company_name}</span>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-500 transition-all duration-300"
            style={{ width: `${totalFiltered > 0 ? ((currentIndex + 1) / totalFiltered) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column - Company Card */}
        <div>
          {currentCompany && <CompanyCard company={currentCompany} compact />}
        </div>

        {/* Right Column - Email Draft */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Email Draft</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{currentDraft.length} chars</span>
              {saveStatus && (
                <span className="text-xs text-green-600 font-medium">{saveStatus}</span>
              )}
            </div>
          </div>
          <textarea
            value={currentDraft}
            onChange={(e) => setCurrentDraft(e.target.value)}
            className="flex-1 w-full p-4 border border-gray-200 rounded-lg font-mono text-sm resize-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
            placeholder="Write your email draft here..."
          />
          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={saveDraft}
              className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">Save draft</span>
            </button>
            <button
              onClick={copyDraft}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span className="text-sm font-medium">Copy</span>
            </button>
            <button
              onClick={clearDraft}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm font-medium">Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-6 flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4">
        <p className="text-sm text-gray-500">
          <span className="font-medium">{Object.keys(drafts).length}</span> draft(s) saved this session
        </p>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium">Export all as CSV</span>
        </button>
      </div>
    </div>
  );
}
