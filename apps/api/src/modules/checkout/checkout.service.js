import Stripe from 'stripe';
import { OrderModel } from '../../models/Order.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

function mapOrderItems(items) {
  return items.map((item) => ({
    productId: item.productId || item.id || '',
    priceId: item.priceId,
    name: item.name || '',
    quantity: item.quantity,
    price: item.price || 0,
    packaging: item.giftBox ? 'gift' : 'standard',
  }));
}

export const createCheckoutSession = async (req, res) => {
  try {
    const { items, customer, successUrl, cancelUrl } = req.body;

    if (!items?.length) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    if (!customer?.email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const invalidItem = items.find(
      (item) => !item.priceId || !item.quantity || item.quantity < 1,
    );

    if (invalidItem) {
      return res.status(400).json({ message: 'Invalid cart items' });
    }

    const orderItems = mapOrderItems(items);
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: items.map(({ priceId, quantity }) => ({
        price: priceId,
        quantity,
      })),
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: customer.email,
      metadata: {
        firstName: customer.name || '',
        lastName: customer.surname || '',
        phone: customer.phone || '',
        comment: customer.comment || '',
      },
    });

    await OrderModel.create({
      stripeSessionId: session.id,
      status: 'pending',
      customer: {
        name: customer.name || '',
        surname: customer.surname || '',
        email: customer.email,
        phone: customer.phone || '',
        comment: customer.comment || '',
      },
      items: orderItems,
      totalAmount,
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    res.status(500).json({
      message: 'Error creating checkout session',
      error: error.message,
    });
  }
};

export const confirmCheckoutSession = async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ message: 'sessionId is required' });
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return res.status(400).json({
        message: 'Payment is not completed',
        paymentStatus: session.payment_status,
      });
    }

    const update = { status: 'paid' };

    if (typeof session.amount_total === 'number') {
      update.totalAmount = session.amount_total;
    }

    const order = await OrderModel.findOneAndUpdate(
      { stripeSessionId: sessionId },
      { $set: update },
      { new: true },
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Confirm checkout error:', error);
    res.status(500).json({
      message: 'Error confirming checkout session',
      error: error.message,
    });
  }
};
