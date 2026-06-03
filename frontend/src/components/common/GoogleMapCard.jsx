import { ExternalLink, MapPinned } from "lucide-react";

const mapUrl = "https://www.google.com/maps?q=University%20of%20Buea,%20Cameroon&output=embed";
const openUrl = "https://www.google.com/maps/search/?api=1&query=University%20of%20Buea,%20Cameroon";

export function GoogleMapCard() {
  return (
    <section className="dashboard-card overflow-hidden p-0">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold uppercase text-navy-600">
            <MapPinned className="h-4 w-4" /> Campus location
          </div>
          <h2 className="mt-1 text-xl font-bold text-slate-950">University of Buea</h2>
          <p className="mt-1 text-sm text-slate-600">Use the map to identify the campus location. Indoor venue mapping will be added later.</p>
        </div>
        <a className="btn-secondary" href={openUrl} target="_blank" rel="noreferrer">
          Open in Google Maps <ExternalLink className="h-4 w-4" />
        </a>
      </div>
      <div className="aspect-[16/10] w-full bg-slate-100 md:aspect-[16/7]">
        <iframe
          title="University of Buea Google Map"
          src={mapUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
