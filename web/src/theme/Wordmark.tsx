import { WORDMARK } from '../../../server/services/wordmark';

export { isProductName } from '../../../server/services/wordmark';

/** HyperLevel's own wordmark in the text colour; only where the name is the product's own (isProductName). */
export const Wordmark = ({ height }: { height: number }) => (
  <svg className="wm" viewBox={WORDMARK.viewBox} width={Math.round(height * WORDMARK.ratio)} height={height} fill="currentColor" role="img" aria-label="HyperLevel">
    <path d={WORDMARK.d} />
  </svg>
);
