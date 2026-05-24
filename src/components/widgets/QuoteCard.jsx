import { Card } from '../ui/Card';
import { getDailyQuote } from '../../lib/quoteEngine';
import { useMemo } from 'react';

export function QuoteCard() {
  const quote = useMemo(() => getDailyQuote(), []);

  return (
    <Card
      style={{
        padding: '20px 24px',
        borderLeft: '3px solid var(--primary)',
        background: 'var(--card)',
      }}
    >
      <p style={{
        fontSize: 15, fontStyle: 'italic',
        color: 'var(--text-primary)', lineHeight: 1.6, margin: 0,
      }}>
        "{quote.text}"
      </p>
      {quote.author && (
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, fontWeight: 600 }}>
          — {quote.author}
        </p>
      )}
    </Card>
  );
}

export default QuoteCard;
