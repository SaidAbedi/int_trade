import React from 'react'
import {getCompanies, getTrades} from '@/lib/data'


type Props = {}

const page = async (props: Props) => {
 const [companies, trades] = await Promise.all([getCompanies(), getTrades()]);
  return (
   <main className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-2">Companies</h2>
        <ul className="list-disc pl-5">
          {companies.map((c) => (
            <li key={c.id}>
              {c.name} — {c.country}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Recent Trades</h2>
        <ul className="list-disc pl-5">
          {trades.map((t) => (
            <li key={t.id}>
              {t.seller} → {t.buyer}: {t.product} @ {t.price} {t.currency}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default page