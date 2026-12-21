import { Link } from 'react-router-dom';

export default function CakeCard({ cake }) {
  return (
    <article className="cake-card overflow-hidden">
      <Link to={`/cakes/${cake.id}`} className="block">
        <div className="cake-card-image-wrap relative overflow-hidden">
          <img
            src={cake.image_path || '/cake-demo.svg'}
            alt={cake.name}
            className="h-64 w-full object-cover"
            loading="lazy"
            onError={(event) => {
              if (!event.currentTarget.src.endsWith('/cake-demo.svg')) {
                event.currentTarget.src = '/cake-demo.svg';
              }
            }}
          />
          <span className="cake-category absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
            {cake.category}
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <h3 className="serif text-xl font-semibold text-brown">{cake.name}</h3>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-brown/10 pt-4">
            <span className="font-semibold text-brown">৳{Number(cake.price).toLocaleString()}</span>
            <span className={cake.is_available ? 'availability available' : 'availability unavailable'}>
              {cake.is_available ? 'Available' : 'Currently unavailable'}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}