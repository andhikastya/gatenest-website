import { Icon } from "@/components/ui/Icon";
import { ADDRESS, MAP_EMBED_URL, MAP_URL } from "@/lib/contact";

export function OfficeLocation() {
  return (
    <div className="office reveal">
      <iframe
        className="office__map"
        src={MAP_EMBED_URL}
        title="Peta lokasi kantor GateNEST di Google Maps"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="office__card">
        <h2>Alamat kantor</h2>
        <address>{ADDRESS}</address>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
          Buka peta di Google Maps
          <Icon name="arrow-right-line" size={16} />
        </a>
      </div>
    </div>
  );
}
