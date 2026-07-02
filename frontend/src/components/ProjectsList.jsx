import React from 'react';

export default function ProjectsList({ projects, onSelect }) {
  return (
    <ul className="divide-y divide-gray-200">
      {projects.map((p) => (
        <li
          key={p.id}
          className="py-3 cursor-pointer hover:bg-gray-50"
          onClick={() => onSelect(p.id)}
        >
          <div className="font-medium">{p.permit_id}</div>
          <div className="text-sm text-gray-500">{p.structured_data?.address || 'Address TBD'}</div>
          <div className="text-sm text-gray-500">${p.structured_data?.valuation || '?'}</div>
        </li>
      ))}
    </ul>
  );
}
