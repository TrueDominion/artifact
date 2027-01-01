/**
 * src/pages/NotFound.tsx
 * Shown for any address that is not a room. Offers the rooms that do exist.
 */

import { Link } from 'react-router-dom'
import { PageHead } from '@/components/ui/Page'
import { ROOMS } from '@/lib/content'

export default function NotFound() {
  return (
    <PageHead
      kicker="Not found"
      lines={['This room', 'is not here.']}
      side="Try a room"
      lede="This address does not lead to an exhibit. It may have moved when the museum was rebuilt. These rooms are open."
    >
      <ul className="m-chips">
        {ROOMS.map(r => (
          <li key={r.path}><Link className="m-chip" to={r.path}>{r.name}</Link></li>
        ))}
      </ul>
    </PageHead>
  )
}
