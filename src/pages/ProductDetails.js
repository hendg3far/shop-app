import { useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import useFetch from "../hooks/useFetch";
import AddToCartButton from "../components/products/AddToCartButton";
import ProductGallery from "../components/products/ProductGallery";
import ProductPrice from "../components/products/ProductPrice";
import ProductRating from "../components/products/ProductRating";
import ErrorMessage from "../components/ui/ErrorMessage";
import Loader from "../components/ui/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const {
    data: product,
    loading,
    error,
  } = useFetch((signal) => getProductById(id, { signal }));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return null;

  const info = [
    product.shippingInformation,
    product.warrantyInformation,
    product.returnPolicy,
  ];

  return (
    <section className="bg-[#f7f7f7] py-10">
      <div className="container mx-auto px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery
            key={product.id}
            images={product.images}
            title={product.title}
          />

          <div className="rounded-3xl bg-white p-8">
            <p className="text-xs uppercase text-gray-500">
              {product.brand ?? product.category}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-heading">
              {product.title}
            </h1>
            <ProductRating rating={product.rating} />
            <ProductPrice
              price={product.price}
              discountPercentage={product.discountPercentage}
            />
            <p className="mt-5 leading-7 text-gray-600">
              {product.description}
            </p>
            <p className="mt-5 text-sm font-bold text-violet">
              {product.availabilityStatus} ({product.stock})
            </p>

            <AddToCartButton
              product={product}
              className="mt-6 w-full md:w-auto md:px-16"
            />

            <ul className="mt-8 space-y-2 border-t border-border pt-5 text-sm text-gray-600">
              {info.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reviews */}
        <h2 className="mb-5 mt-12 text-2xl font-extrabold text-heading">
          Customer Reviews
        </h2>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex h-fit flex-col items-center rounded-3xl bg-gradient-to-b from-navy to-navy-dark p-8 text-white">
            <p className="text-5xl font-extrabold">
              {product.rating.toFixed(1)}
            </p>
            <ProductRating rating={product.rating} />
            <p className="mt-2 text-sm text-gray-300">
              {product.reviews.length} reviews
            </p>
          </div>

          <ul className="divide-y divide-border rounded-3xl bg-white px-6">
            {product.reviews.map((review, index) => (
              <li key={index} className="flex gap-4 py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pink/10 text-lg font-bold text-pink">
                  {review.reviewerName.charAt(0)}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-heading">
                      {review.reviewerName}
                    </h3>
                    <time
                      dateTime={review.date}
                      className="text-xs text-gray-400"
                    >
                      {new Date(review.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </time>
                  </div>

                  <ProductRating rating={review.rating} />
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {review.comment}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
