import { asset } from '../lib/assetUrl';
import { cn } from '../lib/cn';

/** Marks the products Alio built as its own. */
export default function AlioLabsBadge({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 shadow-sm', className)}>
      <img src={asset('/alio-labs.svg')} alt="Alio Labs" className="h-7 w-auto" />
      <span className="text-caption font-bold uppercase tracking-widest text-neutral-700">Original</span>
    </span>
  );
}
