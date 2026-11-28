import { Hono } from 'hono';
import { connectDB, isValidObjectId, ObjectId } from '../config/db.js';
import authMiddleware from '../middleware/auth.js';
import {
  getTop3GoogleReviews,
  GOOGLE_MAPS_URL,
} from '../services/googleReviews.service.js';

const router = new Hono();

// ── GET /api/testimonials (public — reflects top 3 Google Maps reviews + active testimonials) ──
router.get('/', async (c) => {
  try {
    const db = await connectDB();

    // 1. Fetch Top 3 Google Maps Reviews (auto-refreshes every 3 days)
    const googleData = await getTop3GoogleReviews(db).catch(() => null);
    const googleReviews = Array.isArray(googleData?.reviews) ? googleData.reviews.slice(0, 3) : [];

    // 2. Fetch any manual custom testimonials from DB
    let manualTestimonials = [];
    try {
      manualTestimonials = await db
        .collection('testimonials')
        .find({ isActive: true })
        .sort({ createdAt: -1 })
        .toArray();
    } catch (e) {
      console.warn('[GET /testimonials] DB query warning:', e.message);
    }

    // Combine: Google Reviews take the top 3 slots, followed by any custom testimonials
    const combined = [
      ...googleReviews,
      ...manualTestimonials.filter(
        (m) => !googleReviews.some((g) => g.name === m.name && g.review === m.review)
      ),
    ];

    c.header('Cache-Control', 'public, max-age=60, stale-while-revalidate=120');
    return c.json(combined);
  } catch (err) {
    console.error('[GET /testimonials Error]:', err.message);
    return c.json([], 200);
  }
});

// ── GET /api/testimonials/google-reviews (public — metadata & top 3 reviews) ──
router.get('/google-reviews', async (c) => {
  try {
    const db = await connectDB();
    const data = await getTop3GoogleReviews(db);
    return c.json(
      data || {
        placeName: 'Superbikes by Saraswati motors',
        googleMapsUrl: GOOGLE_MAPS_URL,
        rating: 4.8,
        totalReviews: 140,
        reviews: [],
      }
    );
  } catch (err) {
    return c.json({ error: err.message }, 500);
  }
});

// ── POST /api/testimonials/google-reviews/refresh (forces an instant refresh) ──
router.post('/google-reviews/refresh', async (c) => {
  try {
    const db = await connectDB();
    const data = await getTop3GoogleReviews(db, { forceRefresh: true });
    return c.json({ success: true, message: 'Google Reviews refreshed successfully', data });
  } catch (err) {
    return c.json({ success: false, message: err.message }, 500);
  }
});

// ── GET /api/testimonials/all (protected — includes inactive) ──────────────────
router.get('/all', authMiddleware, async (c) => {
  try {
    const db = await connectDB();
    const testimonials = await db
      .collection('testimonials')
      .find()
      .sort({ createdAt: -1 })
      .toArray();
    return c.json(Array.isArray(testimonials) ? testimonials : []);
  } catch (err) {
    return c.json({ message: 'Server error' }, 500);
  }
});

// ── POST /api/testimonials (protected) ─────────────────────────────────────────
router.post('/', authMiddleware, async (c) => {
  try {
    const db = await connectDB();
    const body = await c.req.json().catch(() => ({}));
    const testimonial = {
      name: String(body.name || '').trim(),
      review: String(body.review || '').trim(),
      rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
      image: String(body.image || ''),
      isActive: body.isActive !== false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (!testimonial.name || !testimonial.review) {
      return c.json({ message: 'Name and review text are required' }, 400);
    }

    const result = await db.collection('testimonials').insertOne(testimonial);
    return c.json({ ...testimonial, _id: result.insertedId }, 201);
  } catch (err) {
    return c.json({ message: err.message || 'Server error' }, 500);
  }
});

// ── PUT /api/testimonials/:id (protected) ──────────────────────────────────────
router.put('/:id', authMiddleware, async (c) => {
  try {
    const db = await connectDB();
    const id = c.req.param('id');
    if (!isValidObjectId(id)) {
      return c.json({ message: 'Invalid ID format' }, 400);
    }
    const body = await c.req.json().catch(() => ({}));

    const updateFields = { updatedAt: new Date() };
    if (body.name !== undefined) updateFields.name = String(body.name).trim();
    if (body.review !== undefined) updateFields.review = String(body.review).trim();
    if (body.rating !== undefined) updateFields.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    if (body.image !== undefined) updateFields.image = String(body.image);
    if (body.isActive !== undefined) updateFields.isActive = Boolean(body.isActive);

    const result = await db
      .collection('testimonials')
      .findOneAndUpdate({ _id: new ObjectId(id) }, { $set: updateFields }, { returnDocument: 'after' });

    if (!result) return c.json({ message: 'Not found' }, 404);
    return c.json(result);
  } catch (err) {
    return c.json({ message: err.message || 'Server error' }, 500);
  }
});

// ── DELETE /api/testimonials/:id (protected) ───────────────────────────────────
router.delete('/:id', authMiddleware, async (c) => {
  try {
    const db = await connectDB();
    const id = c.req.param('id');
    if (!isValidObjectId(id)) {
      return c.json({ message: 'Invalid ID format' }, 400);
    }
    await db.collection('testimonials').deleteOne({ _id: new ObjectId(id) });
    return c.json({ message: 'Deleted successfully' });
  } catch (err) {
    return c.json({ message: err.message || 'Server error' }, 500);
  }
});

export default router;
