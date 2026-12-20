import { Photo } from '@/components/elements/placeholder'
import { clients } from '@/data/clients'

/**
 * The roster of 40 (Quinn, 15 Nov 2026). Some are current clients and some are alumni, so the copy around this
 * grid never says "current". Each thumbnail is a placeholder until a `photo` is set in src/data/clients.ts.
 */
export function RosterGrid({ limit }: { limit?: number }) {
  const list = limit ? clients.slice(0, limit) : clients
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {list.map((client) => {
        const card = (
          <>
            <Photo
              src={client.photo}
              alt={`${client.name} press photo`}
              label="Client photo"
              ratio="square"
              tone="sand"
              sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
            />
            <span className="mt-3 block text-[1rem]/6 font-extrabold underline-offset-4 group-hover:underline">
              {client.name}
            </span>
          </>
        )
        return (
          <li key={client.name}>
            {client.instagram ? (
              <a href={client.instagram} rel="noopener" className="group block">
                {card}
              </a>
            ) : (
              card
            )}
          </li>
        )
      })}
    </ul>
  )
}
