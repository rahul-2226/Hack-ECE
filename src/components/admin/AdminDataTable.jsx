import React from 'react';

/**
 * Reusable responsive data table shell with consistent header & empty state.
 */
export function AdminDataTable({
  columns,
  rows,
  renderRow,
  emptyMessage = 'No records found.',
  keyExtractor,
}) {
  if (!rows || rows.length === 0) {
    return (
      <div className="liquid-glass rounded-2xl p-10 text-center text-sm text-[#09396b]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="liquid-glass overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#a8caf0]/45 text-left text-sm">
          <thead className="bg-[#f0f7ff]/80 text-xs font-semibold uppercase tracking-wider text-[#09396b]">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={col.align === 'right' ? 'px-5 py-3.5 text-right' : 'px-5 py-3.5'}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#a8caf0]/30 bg-white/45 text-xs sm:text-sm">
            {rows.map((row, idx) => (
              <React.Fragment
                key={keyExtractor ? keyExtractor(row, idx) : idx}
              >
                {renderRow(row, idx)}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
