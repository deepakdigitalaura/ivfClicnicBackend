/* =====================================================================
 * The registry for the rewritten city x treatment pages.
 * Shared types and helpers live in city-pages/kit.ts; each treatment's
 * three city pages live in their own file under city-pages/.
 * ===================================================================== */

export type { CityTreatmentView, CitySectionKey } from "./city-pages/kit";
export { CENTRES } from "./city-pages/kit";

import type { CityTreatmentView } from "./city-pages/kit";
import { ivfAhmedabad, ivfMumbai, ivfSurat } from "./city-pages/ivf";
import { iuiAhmedabad, iuiMumbai, iuiSurat } from "./city-pages/iui";
import { icsiAhmedabad, icsiMumbai, icsiSurat } from "./city-pages/icsi";
import { pgtAhmedabad, pgtMumbai, pgtSurat } from "./city-pages/pgt";
import { picsiAhmedabad, picsiMumbai, picsiSurat } from "./city-pages/picsi";
import { imsiAhmedabad, imsiMumbai, imsiSurat } from "./city-pages/imsi";
import { spindleAhmedabad, spindleMumbai, spindleSurat } from "./city-pages/spindle-view";
import { blastoAhmedabad, blastoMumbai, blastoSurat } from "./city-pages/blastocyst";
import { laserAhmedabad, laserMumbai, laserSurat } from "./city-pages/laser-hatching";
import { failureAhmedabad, failureMumbai, failureSurat } from "./city-pages/ivf-failure";
import { ssrAhmedabad, ssrMumbai, ssrSurat } from "./city-pages/ssr";
import { azooAhmedabad, azooMumbai, azooSurat } from "./city-pages/azoospermia";
import { oligoAhmedabad, oligoMumbai, oligoSurat } from "./city-pages/oligospermia";
import { asthenoAhmedabad, asthenoMumbai, asthenoSurat } from "./city-pages/asthenospermia";
import { varicoceleAhmedabad, varicoceleMumbai, varicoceleSurat } from "./city-pages/varicocele";
import { edAhmedabad, edMumbai, edSurat } from "./city-pages/erectile-dysfunction";
import { macsAhmedabad, macsMumbai, macsSurat } from "./city-pages/macs";
import { pcosAhmedabad, pcosMumbai, pcosSurat } from "./city-pages/pcos";
import { endoAhmedabad, endoMumbai, endoSurat } from "./city-pages/endometriosis";
import { lowAmhAhmedabad, lowAmhMumbai, lowAmhSurat } from "./city-pages/low-amh";
import { eggFreezingAhmedabad, eggFreezingMumbai, eggFreezingSurat } from "./city-pages/egg-freezing";
import { fibroidAhmedabad, fibroidMumbai, fibroidSurat } from "./city-pages/fibroid";
import { ovarianRejuvAhmedabad, ovarianRejuvMumbai, ovarianRejuvSurat } from "./city-pages/ovarian-rejuvenation";
import { prpAhmedabad, prpMumbai, prpSurat } from "./city-pages/prp";
import { cryoAhmedabad, cryoMumbai, cryoSurat } from "./city-pages/cryopreservation";
import { naturalAhmedabad, naturalMumbai, naturalSurat } from "./city-pages/conceive-naturally";

const BUILDERS: Record<string, () => CityTreatmentView> = {
  "pcos-treatment-in-ahmedabad": pcosAhmedabad,

  "endometriosis-treatment-in-ahmedabad": endoAhmedabad,
  "endometriosis-treatment-in-mumbai": endoMumbai,
  "endometriosis-treatment-in-surat": endoSurat,

  "low-amh-treatment-in-ahmedabad": lowAmhAhmedabad,
  "low-amh-treatment-in-mumbai": lowAmhMumbai,
  "low-amh-treatment-in-surat": lowAmhSurat,

  "egg-freezing-treatment-in-ahmedabad": eggFreezingAhmedabad,
  "egg-freezing-treatment-in-mumbai": eggFreezingMumbai,
  "egg-freezing-treatment-in-surat": eggFreezingSurat,

  "fibroid-treatment-in-ahmedabad": fibroidAhmedabad,
  "fibroid-treatment-in-mumbai": fibroidMumbai,
  "fibroid-treatment-in-surat": fibroidSurat,

  "ovarian-rejuvenation-treatment-in-ahmedabad": ovarianRejuvAhmedabad,
  "ovarian-rejuvenation-treatment-in-mumbai": ovarianRejuvMumbai,
  "ovarian-rejuvenation-treatment-in-surat": ovarianRejuvSurat,

  "prp-treatment-in-ahmedabad": prpAhmedabad,
  "prp-treatment-in-mumbai": prpMumbai,
  "prp-treatment-in-surat": prpSurat,

  "cryopreservation-treatment-in-ahmedabad": cryoAhmedabad,
  "cryopreservation-treatment-in-mumbai": cryoMumbai,
  "cryopreservation-treatment-in-surat": cryoSurat,

  "conceive-naturally-treatment-in-ahmedabad": naturalAhmedabad,
  "conceive-naturally-treatment-in-mumbai": naturalMumbai,
  "conceive-naturally-treatment-in-surat": naturalSurat,
  "pcos-treatment-in-mumbai": pcosMumbai,
  "pcos-treatment-in-surat": pcosSurat,

  "ivf-treatment-in-ahmedabad": ivfAhmedabad,
  "ivf-treatment-in-mumbai": ivfMumbai,
  "ivf-treatment-in-surat": ivfSurat,

  "iui-treatment-in-ahmedabad": iuiAhmedabad,
  "iui-treatment-in-mumbai": iuiMumbai,
  "iui-treatment-in-surat": iuiSurat,

  "icsi-treatment-in-ahmedabad": icsiAhmedabad,
  "icsi-treatment-in-mumbai": icsiMumbai,
  "icsi-treatment-in-surat": icsiSurat,

  "pgt-treatment-in-ahmedabad": pgtAhmedabad,
  "pgt-treatment-in-mumbai": pgtMumbai,
  "pgt-treatment-in-surat": pgtSurat,

  "picsi-treatment-in-ahmedabad": picsiAhmedabad,
  "picsi-treatment-in-mumbai": picsiMumbai,
  "picsi-treatment-in-surat": picsiSurat,

  "imsi-treatment-in-ahmedabad": imsiAhmedabad,
  "imsi-treatment-in-mumbai": imsiMumbai,
  "imsi-treatment-in-surat": imsiSurat,

  "spindle-view-icsi-treatment-in-ahmedabad": spindleAhmedabad,
  "spindle-view-icsi-treatment-in-mumbai": spindleMumbai,
  "spindle-view-icsi-treatment-in-surat": spindleSurat,

  "blastocyst-transfer-treatment-in-ahmedabad": blastoAhmedabad,
  "blastocyst-transfer-treatment-in-mumbai": blastoMumbai,
  "blastocyst-transfer-treatment-in-surat": blastoSurat,

  "laser-hatching-treatment-in-ahmedabad": laserAhmedabad,
  "laser-hatching-treatment-in-mumbai": laserMumbai,
  "laser-hatching-treatment-in-surat": laserSurat,

  "ivf-failure-treatment-in-ahmedabad": failureAhmedabad,
  "ivf-failure-treatment-in-mumbai": failureMumbai,
  "ivf-failure-treatment-in-surat": failureSurat,

  "surgical-sperm-retrieval-treatment-in-ahmedabad": ssrAhmedabad,
  "surgical-sperm-retrieval-treatment-in-mumbai": ssrMumbai,
  "surgical-sperm-retrieval-treatment-in-surat": ssrSurat,

  "azoospermia-treatment-in-ahmedabad": azooAhmedabad,
  "azoospermia-treatment-in-mumbai": azooMumbai,
  "azoospermia-treatment-in-surat": azooSurat,

  "oligospermia-treatment-in-ahmedabad": oligoAhmedabad,
  "oligospermia-treatment-in-mumbai": oligoMumbai,
  "oligospermia-treatment-in-surat": oligoSurat,

  "asthenospermia-treatment-in-ahmedabad": asthenoAhmedabad,
  "asthenospermia-treatment-in-mumbai": asthenoMumbai,
  "asthenospermia-treatment-in-surat": asthenoSurat,

  "varicocele-treatment-in-ahmedabad": varicoceleAhmedabad,
  "varicocele-treatment-in-mumbai": varicoceleMumbai,
  "varicocele-treatment-in-surat": varicoceleSurat,

  "erectile-dysfunction-treatment-in-ahmedabad": edAhmedabad,
  "erectile-dysfunction-treatment-in-mumbai": edMumbai,
  "erectile-dysfunction-treatment-in-surat": edSurat,

  "macs-treatment-in-ahmedabad": macsAhmedabad,
  "macs-treatment-in-mumbai": macsMumbai,
  "macs-treatment-in-surat": macsSurat,
};

/** The slugs that have hand-written city copy and use the new template. */
export const REWRITTEN_SLUGS = Object.keys(BUILDERS);

export function cityTreatmentView(slug: string): CityTreatmentView | undefined {
  const build = BUILDERS[slug];
  return build ? build() : undefined;
}

/** Guard used by the route so a typo in CENTRES can't silently ship an
 *  empty page — every rewritten page must have centres and doctors. */
export function assertUsable(v: CityTreatmentView): CityTreatmentView {
  if (!v.centres.length) throw new Error(`city-ivf: no centres for ${v.slug}`);
  if (!v.doctors.length) throw new Error(`city-ivf: no doctors for ${v.slug}`);
  return v;
}
