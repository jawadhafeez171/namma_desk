/** Text that switches to Kannada when the visitor chooses it. English is rendered and indexed; see lang.tsx. */
export function T({ en, kn }: { en: string; kn: string }) {
 return <span data-kn={kn}>{en}</span>;
}
