import React from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { Button, Input } from '../ui';
import { PS_CATEGORIES, PS_DIFFICULTIES } from '../../data/mockProblemStatements';

/**
 * Search and multi-attribute filter controls for Problem Statements.
 */
export function ProblemStatementFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedAvailability,
  onAvailabilityChange,
  onResetFilters,
  filteredCount,
  totalCount,
}) {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== 'ALL' ||
    selectedDifficulty !== 'ALL' ||
    selectedAvailability !== 'ALL';

  return (
    <section
      aria-label="Filter problem statements"
      className="rounded-2xl liquid-glass p-5 shadow-xs"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#04182e]">
          <SlidersHorizontal className="h-4 w-4 text-[#0e61ba]" aria-hidden="true" />
          <span>Search &amp; Filter Challenges</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">
            Showing <strong className="text-[#04182e]">{filteredCount}</strong>{' '}
            of {totalCount} Problem Statements
          </span>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={RotateCcw}
              onClick={onResetFilters}
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
        {/* Search */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Input
            id="ps-search-input"
            label="Search"
            placeholder="Search by PS ID or title (e.g. PS-ECE-01, RISC-V)..."
            leftIcon={Search}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="lg:col-span-3 space-y-1.5">
          <label
            htmlFor="ps-category-filter"
            className="block text-sm font-medium text-[#04182e]"
          >
            Category
          </label>
          <select
            id="ps-category-filter"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] transition-colors hover:border-slate-300 focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
          >
            <option value="ALL">All Categories</option>
            {PS_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty Filter */}
        <div className="lg:col-span-2 space-y-1.5">
          <label
            htmlFor="ps-difficulty-filter"
            className="block text-sm font-medium text-[#04182e]"
          >
            Difficulty
          </label>
          <select
            id="ps-difficulty-filter"
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] transition-colors hover:border-slate-300 focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
          >
            <option value="ALL">All Levels</option>
            {PS_DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* Availability Filter */}
        <div className="lg:col-span-2 space-y-1.5">
          <label
            htmlFor="ps-availability-filter"
            className="block text-sm font-medium text-[#04182e]"
          >
            Availability
          </label>
          <select
            id="ps-availability-filter"
            value={selectedAvailability}
            onChange={(e) => onAvailabilityChange(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#04182e] transition-colors hover:border-slate-300 focus:border-[#0e61ba] focus:outline-none focus:ring-2 focus:ring-[#0e61ba]/20"
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">OPEN</option>
            <option value="UPCOMING">UPCOMING</option>
            <option value="CLOSED">CLOSED</option>
            <option value="DISABLED">DISABLED</option>
          </select>
        </div>
      </div>
    </section>
  );
}
