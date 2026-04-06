import React, { useState, useEffect } from "react";
import { Star, User, MessageSquare, Send, Loader2 } from "lucide-react";
import api from "../api/axios.js";

const ReviewSection = ({ propertyId }) => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get(`/reviews/property/${propertyId}`);
        setReviews(res.data);
      } catch (err) {
        console.error("Error fetching reviews");
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [propertyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post(`/reviews/${propertyId}`, {
        rating: newReview.rating,
        comment: newReview.comment,
      });
      setReviews([res.data, ...reviews]);
      setNewReview({ rating: 5, comment: "" });
    } catch (err) {
      alert("Failed to post review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-16 border-t pt-12">
      <div className="flex items-center gap-2 mb-8">
        <Star className="text-yellow-500 fill-yellow-500" size={24} />
        <h3 className="text-2xl font-bold text-gray-900">
          {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
        </h3>
      </div>

      {/* Add Review Form */}
      {user && (
        <form
          onSubmit={handleSubmit}
          className="mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-100"
        >
          <h4 className="font-bold text-gray-900 mb-4">Leave a review</h4>
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setNewReview({ ...newReview, rating: num })}
                className={`transition-all ${newReview.rating >= num ? "text-yellow-500" : "text-gray-300"}`}
              >
                <Star
                  size={24}
                  fill={newReview.rating >= num ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>
          <textarea
            required
            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24 mb-4"
            placeholder="Tell others about your stay..."
            value={newReview.comment}
            onChange={(e) =>
              setNewReview({ ...newReview, comment: e.target.value })
            }
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Send size={18} />
            )}
            Post Review
          </button>
        </form>
      )}

      {/* Reviews List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {loading ? (
          <p className="text-gray-400 italic">Loading reviews...</p>
        ) : reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  {(review.user?.name || review.userName || "U").charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    {review.user?.name || review.userName || "Verified Guest"}
                  </p>
                  <div className="flex text-yellow-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{review.comment}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-400 italic col-span-2">
            No reviews yet. Be the first to review!
          </p>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
