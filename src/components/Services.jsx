import { services } from '../data/siteData';
import SectionHeader from './SectionHeader';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="servicos" className="bg-paper py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader eyebrow={services.eyebrow} title={services.title} description={services.description} />
        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12">
          {services.items.map((item) => (
            <ServiceCard key={item.number} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
