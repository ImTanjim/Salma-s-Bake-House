import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { cakeApi } from '../lib/api';
import { createWhatsAppOrderUrl } from '../lib/whatsapp';

export default function CakeDetail() {
  const { id } = useParams();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [orderNote, setOrderNote] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    cakeApi.get(id)
      .then(({ data }) => setCake(data))
      .catch(() => setError('We could not load this cake. Please try again later.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleOrderSubmit = (event) => {
    event.preventDefault();
    if (!cake) return;

    const count = Number(quantity);
    const subtotal = Number(cake.price) * count;
    const message = [
      "Hi Salma's Bake House! I'd like to place an order.",
      '',
      `Cake: ${cake.name}`,
      `Category: ${cake.category}`,
      `Quantity: ${count}`,
      `Price: ৳${Number(cake.price).toLocaleString()} each`,
      `Estimated subtotal: ৳${subtotal.toLocaleString()}`,
      `Name: ${customerName.trim()}`,
      `Contact number: ${contactNumber.trim()}`,
      `Delivery address: ${deliveryAddress.trim()}`,
      orderNote.trim() ? `Notes: ${orderNote.trim()}` : '',
    ].filter(Boolean).join('\n');

    const url = createWhatsAppOrderUrl(message);
    setWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Navbar />
      <main className="section min-h-[60vh]">
        {loading && <p className="text-center text-brown/60">Loading cake...</p>}
        {error && <p role="alert" className="text-center text-pink-700">{error}</p>}
        {!loading && !error && !cake && <p className="text-center text-brown/60">Cake not found.</p>}
        {cake && (
          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <img
              src={cake.image_path || '/cake-demo.svg'}
              alt={cake.name}
              className="h-[24rem] w-full rounded-[2rem] object-cover shadow-md sm:h-[34rem]"
              onError={(event) => {
                if (!event.currentTarget.src.endsWith('/cake-demo.svg')) {
                  event.currentTarget.src = '/cake-demo.svg';
                }
              }}
            />
            <div className="rounded-[1.75rem] border border-brown/10 bg-white/80 p-6 shadow-sm sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brown/50">{cake.category}</p>
              <h1 className="serif mt-3 text-4xl font-semibold text-brown sm:text-5xl">{cake.name}</h1>
              <p className="mt-4 leading-7 text-brown/70">{cake.details}</p>
              <p className="mt-5 text-2xl font-semibold text-brown">৳{Number(cake.price).toLocaleString()}</p>
              <p className={`mt-2 text-sm font-medium ${cake.is_available ? 'text-green-700' : 'text-red-700'}`}>
                {cake.is_available ? 'Available to order' : 'Currently unavailable'}
              </p>

              {cake.is_available ? (
                <form onSubmit={handleOrderSubmit} className="mt-7 border-t border-brown/10 pt-6">
                  <h2 className="serif text-2xl font-semibold text-brown">Make it yours</h2>
                  <p className="mt-1 text-sm leading-6 text-brown/60">
                    Confirm your details to open a ready-to-send WhatsApp order.
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="order-name">Your name</label>
                      <input
                        id="order-name"
                        autoComplete="name"
                        maxLength={80}
                        value={customerName}
                        onChange={(event) => setCustomerName(event.target.value)}
                        placeholder="Name for your order"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="order-contact">Contact number</label>
                      <input
                        id="order-contact"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={24}
                        value={contactNumber}
                        onChange={(event) => setContactNumber(event.target.value)}
                        placeholder="Your phone number"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="order-address">Delivery address</label>
                      <textarea
                        id="order-address"
                        autoComplete="street-address"
                        rows={2}
                        maxLength={300}
                        value={deliveryAddress}
                        onChange={(event) => setDeliveryAddress(event.target.value)}
                        placeholder="House, road, area, and city"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="order-quantity">Quantity</label>
                      <input
                        id="order-quantity"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="99"
                        step="1"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="order-note">Order notes <span className="font-normal text-brown/45">(optional)</span></label>
                      <textarea
                        id="order-note"
                        rows={3}
                        maxLength={400}
                        value={orderNote}
                        onChange={(event) => setOrderNote(event.target.value)}
                        placeholder="Flavour, message on the cake, or preferred date..."
                      />
                    </div>
                  </div>
                  <button type="submit" className="whatsapp-button mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white transition">
                    <MessageCircle size={18} /> Confirm order on WhatsApp
                  </button>
                  {whatsAppUrl && (
                    <p role="status" className="whatsapp-note mt-3 rounded-xl px-3 py-2.5 text-xs leading-5">
                      Your order message is ready. Review it in WhatsApp and press Send to confirm.
                      <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className="ml-1 font-bold underline">
                        Open WhatsApp again
                      </a>
                    </p>
                  )}
                </form>
              ) : (
                <p className="mt-6 rounded-2xl bg-brown/5 p-4 text-sm leading-6 text-brown/65">
                  This cake is taking a little break from orders right now. Browse our other cakes to find another favourite.
                </p>
              )}
              <Link to="/cakes" className="ghost-btn mt-6 inline-flex">Back to cakes</Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}