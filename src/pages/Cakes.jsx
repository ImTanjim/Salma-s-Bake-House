import { useEffect, useState } from 'react';
import CakeCard from '../components/CakeCard';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { cakeApi } from '../lib/api';

export default function Cakes() {
  const [cakes, setCakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    cakeApi.list()
      .then(({ data }) => setCakes(data))
      .catch(() => setError('We could not load the cake catalog. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <main className="section min-h-[60vh]">
        <h1 className="section-title">Our cakes</h1>
        <p className="section-subtitle">Find the perfect treat for your next celebration.</p>
        {loading && <p className="text-center text-brown/60">Loading cakes...</p>}
        {error && <p role="alert" className="text-center text-pink-700">{error}</p>}
        {!loading && !error && (
          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cakes.map((cake) => <CakeCard key={cake.id} cake={cake} />)}
            {cakes.length === 0 && <p className="col-span-full text-center text-brown/60">No cakes are available right now.</p>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}