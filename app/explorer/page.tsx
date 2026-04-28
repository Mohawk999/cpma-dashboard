'use client';

import { useState, useEffect, useMemo } from 'react';
import { loadCompanies, Company } from '@/lib/data';
import CompanyCard from '@/components/CompanyCard';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import { ChevronUp, ChevronDown, X, Loader2, Users, Building, Store, BadgeCheck } from 'lucide-react';

const BADGE_COLORS: Record<string, string> = {
  Customer: 'bg-green-100 text-green-800',
  Vendor: 'bg-blue-100 text-blue-800',
  Incidental: 'bg-gray-200 text-gray-700',
  'Needs Review': 'bg-amber-100 text-amber-800',
};

type SegmentFilter = 'all' | 'Customer' | 'Vendor' | 'Incidental' | 'Needs Review';
type ExhibitorFilter = 'all' | 'exhibitor' | 'non-exhibitor';

export default function SegmentExplorerPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('all');
  const [exhibitorFilter, setExhibitorFilter] = useState<ExhibitorFilter>('all');
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [globalFilter, setGlobalFilter] = useState('');

  useEffect(() => {
    loadCompanies().then((data) => {
      setCompanies(data);
      setLoading(false);
    });
  }, []);

  const countries = useMemo(() => {
    const unique = new Set(companies.map((c) => c.location_country).filter(Boolean));
    return Array.from(unique).sort();
  }, [companies]);

  const sizes = useMemo(() => {
    const unique = new Set(companies.map((c) => c.company_size).filter(Boolean));
    return Array.from(unique).sort();
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      if (segmentFilter !== 'all' && c.classification !== segmentFilter) return false;
      if (exhibitorFilter === 'exhibitor' && !c.is_exhibitor) return false;
      if (exhibitorFilter === 'non-exhibitor' && c.is_exhibitor) return false;
      if (selectedCountries.length > 0 && !selectedCountries.includes(c.location_country)) return false;
      if (selectedSizes.length > 0 && !selectedSizes.includes(c.company_size)) return false;
      return true;
    });
  }, [companies, segmentFilter, exhibitorFilter, selectedCountries, selectedSizes]);

  const kpis = useMemo(() => {
    return {
      total: filteredCompanies.length,
      customers: filteredCompanies.filter((c) => c.classification === 'Customer').length,
      vendors: filteredCompanies.filter((c) => c.classification === 'Vendor').length,
      exhibitors: filteredCompanies.filter((c) => c.is_exhibitor).length,
    };
  }, [filteredCompanies]);

  const columns = useMemo<ColumnDef<Company>[]>(
    () => [
      {
        accessorKey: 'company_name',
        header: 'Company',
        cell: ({ row }) => (
          <button
            onClick={() => setSelectedCompany(row.original)}
            className="text-left hover:text-violet-600 font-medium"
          >
            {row.original.company_name}
          </button>
        ),
      },
      {
        accessorKey: 'classification',
        header: 'Classification',
        cell: ({ row }) => (
          <span className={`px-2 py-0.5 rounded text-xs font-medium ${BADGE_COLORS[row.original.classification] || BADGE_COLORS['Incidental']}`}>
            {row.original.classification}
          </span>
        ),
      },
      {
        accessorKey: 'location_city',
        header: 'City',
        cell: ({ row }) => row.original.location_city || '-',
      },
      {
        accessorKey: 'location_country',
        header: 'Country',
        cell: ({ row }) => row.original.location_country || '-',
      },
      {
        accessorKey: 'booth_number',
        header: 'Booth',
        cell: ({ row }) =>
          row.original.is_exhibitor && row.original.booth_number > 0 ? `#${row.original.booth_number}` : '-',
      },
      {
        accessorKey: 'primary_fit',
        header: 'Primary Fit',
        cell: ({ row }) => row.original.primary_fit || '-',
      },
      {
        accessorKey: 'attendee_count',
        header: 'Attendees',
        cell: ({ row }) => row.original.attendee_count || 0,
      },
      {
        accessorKey: 'fa_match_type',
        header: 'FA Match',
        cell: ({ row }) => row.original.fa_match_type || '-',
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredCompanies,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: { pagination: { pageSize: 25 } },
  });

  const toggleCountry = (country: string) => {
    setSelectedCountries((prev) =>
      prev.includes(country) ? prev.filter((c) => c !== country) : [...prev, country]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Segment Explorer</h1>
        <p className="text-gray-500">
          Browse and filter all companies in the CPMA Convention database
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <Building className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{kpis.total}</p>
              <p className="text-sm text-gray-500">Total Companies</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{kpis.customers}</p>
              <p className="text-sm text-gray-500">Customers</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Store className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{kpis.vendors}</p>
              <p className="text-sm text-gray-500">Vendors</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <BadgeCheck className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{kpis.exhibitors}</p>
              <p className="text-sm text-gray-500">Exhibitors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 space-y-4">
        {/* Segment Filter */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm font-medium text-gray-700">Segment:</span>
          {(['all', 'Customer', 'Vendor', 'Incidental', 'Needs Review'] as const).map((filter) => (
            <label
              key={filter}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border cursor-pointer transition-colors text-sm ${
                segmentFilter === filter
                  ? 'border-violet-500 bg-violet-50 text-violet-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="segment-filter"
                value={filter}
                checked={segmentFilter === filter}
                onChange={() => setSegmentFilter(filter)}
                className="sr-only"
              />
              {filter === 'all' ? 'All' : filter}
            </label>
          ))}
        </div>

        {/* Exhibitor Filter */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm font-medium text-gray-700">Exhibitor:</span>
          {(['all', 'exhibitor', 'non-exhibitor'] as const).map((filter) => (
            <label
              key={filter}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border cursor-pointer transition-colors text-sm ${
                exhibitorFilter === filter
                  ? 'border-violet-500 bg-violet-50 text-violet-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="exhibitor-filter"
                value={filter}
                checked={exhibitorFilter === filter}
                onChange={() => setExhibitorFilter(filter)}
                className="sr-only"
              />
              {filter === 'all' ? 'All' : filter === 'exhibitor' ? 'Exhibitors Only' : 'Non-Exhibitors'}
            </label>
          ))}
        </div>

        {/* Country Multi-select */}
        <div className="flex items-start gap-4">
          <span className="text-sm font-medium text-gray-700 pt-2">Country:</span>
          <div className="flex flex-wrap gap-2">
            {countries.slice(0, 15).map((country) => (
              <button
                key={country}
                onClick={() => toggleCountry(country)}
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  selectedCountries.includes(country)
                    ? 'bg-violet-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {country}
              </button>
            ))}
          </div>
        </div>

        {/* Size Multi-select */}
        <div className="flex items-start gap-4">
          <span className="text-sm font-medium text-gray-700 pt-2">Size:</span>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-2 py-1 rounded text-xs transition-colors ${
                  selectedSizes.includes(size)
                    ? 'bg-violet-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search companies..."
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="w-full max-w-md px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-1">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getIsSorted() === 'asc' && <ChevronUp className="w-4 h-4" />}
                        {header.column.getIsSorted() === 'desc' && <ChevronDown className="w-4 h-4" />}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedCompany(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 text-sm text-gray-700">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
              {Math.min(
                (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length
              )}{' '}
              of {table.getFilteredRowModel().rows.length}
            </span>
            <select
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="px-2 py-1 border border-gray-200 rounded text-sm"
            >
              {[25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size} per page
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1 border border-gray-200 rounded text-sm hover:bg-gray-50 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Detail Drawer */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSelectedCompany(null)} />
          <div className="relative w-full max-w-lg bg-white h-full overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Company Details</h3>
              <button
                onClick={() => setSelectedCompany(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <CompanyCard company={selectedCompany} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
