import { company } from '../data/siteData';
import { asset } from '../lib/asset';

export default function Logo({ className = '' }) {
  return company.logo ? (
    <img src={asset(company.logo)} alt={company.name} className={`h-9 w-auto ${className}`} />
  ) : (
    <span className={`whitespace-nowrap font-display text-xl font-semibold tracking-tight ${className}`}>{company.name}</span>
  );
}
