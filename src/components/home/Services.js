import {
  FaRocket,
  FaCircleDollarToSlot,
  FaHeadset,
  FaShieldHalved,
} from "react-icons/fa6";

const services = [
  {
    Icon: FaRocket,
    title: "Free Shipping",
    text: "Free Shipping for orders over $99",
  },
  {
    Icon: FaCircleDollarToSlot,
    title: "Money Guarantee",
    text: "Within 30 days for an exchange",
  },
  {
    Icon: FaHeadset,
    title: "Online Support",
    text: "24 hours a day, 7 days a week",
  },
  {
    Icon: FaShieldHalved,
    title: "Flexible Payment",
    text: "Pay with Multiple Credit Cards",
  },
];

export default function Services() {
  return (
    <section>
      <div className="container mx-auto grid gap-8 px-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <Icon className="h-10 w-10 shrink-0 text-pink" />
            <div>
              <h3 className="font-bold text-heading">{title}</h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
