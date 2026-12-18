/** The wordmark: the studio's name set in the display face. */
export function Wordmark({ as: Tag = 'span', className = '' }: { as?: 'span' | 'strong'; className?: string }) {
  return <Tag className={`wordmark ${className}`}>Snaxx Tech</Tag>;
}
