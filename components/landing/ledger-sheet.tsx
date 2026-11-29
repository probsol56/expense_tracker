import { money } from "@/lib/utils";

type SampleEntry = {
  date: string;
  entry: string;
  category: string;
  amount: number;
  /** The app feature this row shows off, rendered as a small tag. */
  tag?: string;
};

const OPENING_BALANCE = 920;

const SAMPLE_ENTRIES: readonly SampleEntry[] = [
  { date: "Nov 1", entry: "Salary", category: "Income", amount: 3200 },
  { date: "Nov 2", entry: "Rent", category: "Housing", amount: -1150, tag: "Recurring" },
  { date: "Nov 4", entry: "Green Grocer", category: "Groceries", amount: -86.4, tag: "Scanned receipt" },
  { date: "Nov 7", entry: "Car loan", category: "Loan payment", amount: -240, tag: `${money(8760)} left` },
  { date: "Nov 9", entry: "To savings", category: "Savings", amount: -500, tag: "Transfer" },
  { date: "Nov 12", entry: "Pharmacy", category: "Health", amount: -23.75 },
];

/** Balances carried row by row, so the sample always adds up. */
const ROWS = SAMPLE_ENTRIES.reduce<{ entry: SampleEntry; balance: number }[]>((rows, entry) => {
  const previous = rows.at(-1)?.balance ?? OPENING_BALANCE;
  return [...rows, { entry, balance: Math.round((previous + entry.amount) * 100) / 100 }];
}, []);

const CLOSING_BALANCE = ROWS.at(-1)?.balance ?? OPENING_BALANCE;

const signed = (amount: number) => (amount > 0 ? `+${money(amount)}` : `−${money(Math.abs(amount))}`);

/**
 * The landing page's signature: a sample page from a Wallo ledger, written on
 * the same ruled paper as the sign-in screens. Rows settle in one by one
 * (global CSS drops the motion for reduced-motion users).
 */
export function LedgerSheet() {
  return (
    <figure className="overflow-hidden rounded-2xl bg-paper shadow-hover ring-1 ring-rule">
      <div className="flex items-baseline justify-between border-b border-rule px-6 py-4">
        <p className="font-display text-lg font-semibold">Everyday account</p>
        <p className="text-xs uppercase tracking-wider text-fg-muted">November</p>
      </div>

      <div className="px-4 py-2 sm:px-6">
        <table className="w-full border-l-2 border-brass/70 text-sm tabular-nums">
          <caption className="sr-only">Sample ledger page with a running balance</caption>
          <thead>
            <tr className="border-b border-rule text-left text-xs uppercase tracking-wider text-fg-muted">
              <th scope="col" className="h-8 pl-4 font-semibold">Date</th>
              <th scope="col" className="h-8 px-2 font-semibold">Entry</th>
              <th scope="col" className="h-8 px-2 text-right font-semibold">Amount</th>
              <th scope="col" className="hidden h-8 pl-2 text-right font-semibold sm:table-cell">Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-rule text-fg-muted">
              <td className="h-8 pl-4" />
              <td className="h-8 px-2 italic">Brought forward</td>
              <td className="h-8 px-2" />
              <td className="hidden h-8 pl-2 text-right sm:table-cell">{money(OPENING_BALANCE)}</td>
            </tr>
            {ROWS.map(({ entry, balance }, index) => (
              <tr key={`${entry.date}-${entry.entry}`} className="animate-settle border-b border-rule last:border-b-0" style={{ animationDelay: `${200 + index * 90}ms` }}>
                <td className="whitespace-nowrap py-2 pl-4 align-top text-fg-muted">{entry.date}</td>
                <td className="px-2 py-2 align-top">
                  <span className="font-semibold">{entry.entry}</span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
                    {entry.category}
                    {entry.tag ? (
                      <span className="whitespace-nowrap rounded-sm bg-brass/15 px-1.5 py-0.5 font-semibold text-brass-strong">{entry.tag}</span>
                    ) : null}
                  </span>
                </td>
                <td className={`whitespace-nowrap px-2 py-2 text-right align-top font-semibold ${entry.amount > 0 ? "text-moss" : ""}`}>
                  {signed(entry.amount)}
                </td>
                <td className="hidden whitespace-nowrap py-2 pl-2 text-right align-top text-fg-muted sm:table-cell">{money(balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="flex items-baseline justify-between border-t-2 border-double border-fg/40 px-6 py-4">
        <span className="text-xs uppercase tracking-wider text-fg-muted">Carried forward</span>
        <span className="font-display text-2xl font-semibold tabular-nums">{money(CLOSING_BALANCE)}</span>
      </figcaption>
    </figure>
  );
}
