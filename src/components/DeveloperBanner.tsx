import { Link } from '@/lib/router-compat';
import Tilet from '@/components/Tilet';
import basket from '@/assets/basket.png.asset.json';

export default function DeveloperBanner() {
  return (
    <aside aria-label="Developer" className="dev-banner overflow-hidden">
      <Tilet />
      <div className="dev-credit">
        <img src={basket.url} alt="" width={170} height={170} loading="lazy" className="dev-basket dev-basket-left" />
        <img src={basket.url} alt="" width={170} height={170} loading="lazy" className="dev-basket dev-basket-right" />
        <img src={basket.url} alt="" width={88} height={88} loading="lazy" className="dev-basket-mobile" />
        <p className="dev-credit-caption">Designed and developed by</p>
        <p className="dev-credit-name">Leul A. Kassahun</p>
        <div className="dev-credit-links">
          <Link to="/contact" className="dev-chip dev-chip-primary">leul.tech/contact ↗</Link>
          <a href="tel:+251963889227" className="dev-chip">+251 963 889 227</a>
          <a href="mailto:leul.a.kassahun@gmail.com" className="dev-chip dev-chip-email">leul.a.kassahun@gmail.com</a>
        </div>
      </div>
      <Tilet />
    </aside>
  );
}