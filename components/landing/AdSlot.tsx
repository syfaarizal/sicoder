import type { ReactNode } from 'react';
import { MegaphoneIcon } from './icons';
import { PixelCluster, PIXELS_BL } from './Decor';

/**
 * Slot iklan samping (tampil mulai layar >= 1280px).
 * Sekarang masih placeholder. Nanti cukup isi children dengan iklan:
 *   <AdSlot side="left" slot="home-left"><MyAd /></AdSlot>
 * Atribut data-ad-slot bisa dipakai sebagai penanda penempatan iklan.
 */
export default function AdSlot({
  side,
  slot,
  children,
}: {
  side: 'left' | 'right';
  slot: string;
  children?: ReactNode;
}) {
  const empty = children == null;
  return (
    <aside
      className={`lp-ad lp-ad-${side}${empty ? '' : ' lp-ad-filled'}`}
      aria-label={empty ? undefined : 'Iklan'}
      aria-hidden={empty ? true : undefined}
      data-ad-slot={slot}
    >
      {empty ? (
        <>
          <MegaphoneIcon className="lp-ad-icon" />
          <p className="lp-ad-text">
            Ads Here
          </p>
          <span className="lp-ad-rule" />
          <PixelCluster cells={PIXELS_BL} size={12} className="lp-px-ad" />
        </>
      ) : (
        children
      )}
    </aside>
  );
}
