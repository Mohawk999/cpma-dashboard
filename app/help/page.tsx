'use client';

import { HelpCircle, Search, Mail, Database, Users, Globe, Link2, MapPin, Building } from 'lucide-react';

export default function HelpPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Help & Documentation</h1>
        <p className="text-gray-500">
          Learn how to use the CPMA Convention Dashboard
        </p>
      </div>

      <div className="space-y-8">
        {/* Overview */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-violet-600" />
            Overview
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The CPMA Convention Dashboard helps you lookup company and attendee information during the CPMA Convention.
            Use it to quickly find exhibitor details, write personalized outreach emails, and explore the full company database.
          </p>
        </section>

        {/* Quick Lookup */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Search className="w-5 h-5 text-violet-600" />
            Quick Lookup
          </h2>
          <p className="text-gray-600 mb-4">
            Use the Quick Lookup page to instantly search for companies by name or attendee name.
            This is perfect for when someone says their name on the convention floor.
          </p>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Results update as you type (debounced at 200ms)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Search matches against company name and attendee names</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>If only one result is found, the company card expands automatically</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Click any result in the list to expand its company card</span>
            </li>
          </ul>
        </section>

        {/* Email Writer */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-violet-600" />
            Email Writer
          </h2>
          <p className="text-gray-600 mb-4">
            Write personalized outreach emails company by company. All drafts are saved to your browser and persist across sessions.
          </p>
          <ul className="space-y-2 text-gray-600 mb-4">
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Use segment filters to narrow down companies (All, Customers, Vendors, Exhibitors)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Navigate with Previous/Next buttons or the company dropdown</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>A pre-filled email template is generated based on company data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Save drafts locally - they persist even if you close the browser</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Export all drafts as a CSV file for backup or to use in your email client</span>
            </li>
          </ul>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600 font-medium mb-2">Keyboard Tips:</p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>Save draft: Saves current email to localStorage</li>
              <li>Copy: Copies the email text to clipboard</li>
              <li>Clear: Clears the draft and regenerates the template</li>
            </ul>
          </div>
        </section>

        {/* Segment Explorer */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-violet-600" />
            Segment Explorer
          </h2>
          <p className="text-gray-600 mb-4">
            Browse the full company database with powerful filters and sorting capabilities.
          </p>
          <ul className="space-y-2 text-gray-600 mb-4">
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>KPI cards show totals at a glance (Total, Customers, Vendors, Exhibitors)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Filter by segment, exhibitor status, country, and company size</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Click any column header to sort (ascending or descending)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Use the search box to filter results within the table</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Click any row to open the full company detail drawer</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-violet-600 mt-1">•</span>
              <span>Choose pagination size: 25, 50, or 100 rows per page</span>
            </li>
          </ul>
        </section>

        {/* Classification Definitions */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Classification Definitions</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-3 h-3 rounded-full bg-green-600 mt-1.5" />
              <div>
                <p className="font-medium text-gray-900">Customer</p>
                <p className="text-sm text-gray-600">
                  Companies that are actual customers or potential customers of CPMA member solutions.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-3 h-3 rounded-full bg-blue-600 mt-1.5" />
              <div>
                <p className="font-medium text-gray-900">Vendor</p>
                <p className="text-sm text-gray-600">
                  Companies that provide products or services to CPMA members or the produce industry.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-3 h-3 rounded-full bg-gray-500 mt-1.5" />
              <div>
                <p className="font-medium text-gray-900">Incidental</p>
                <p className="text-sm text-gray-600">
                  Companies with tangential or incidental involvement in the produce industry.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-3 h-3 rounded-full bg-amber-500 mt-1.5" />
              <div>
                <p className="font-medium text-gray-900">Needs Review</p>
                <p className="text-sm text-gray-600">
                  Companies that require additional research or review to determine their classification.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Field Definitions */}
        <section className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Field Definitions</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Building className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">Primary Fit</p>
              </div>
              <p className="text-sm text-gray-600">
                The primary business segment or category that best describes the company&apos;s focus.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">Exhibitor</p>
              </div>
              <p className="text-sm text-gray-600">
                Whether the company has a booth at the CPMA Convention.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">Scale</p>
              </div>
              <p className="text-sm text-gray-600">
                The operational scale of the company (e.g., Local, Regional, National, Global).
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">FA Match</p>
              </div>
              <p className="text-sm text-gray-600">
                Financial analysis match type indicating fit with CPMA member financial criteria.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Link2 className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">Company Size</p>
              </div>
              <p className="text-sm text-gray-600">
                The relative size of the company (e.g., Startup, SMB, Enterprise).
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <p className="font-medium text-gray-900">Toronto-area</p>
              </div>
              <p className="text-sm text-gray-600">
                Refers to companies located in the Greater Toronto Area or surrounding region.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
