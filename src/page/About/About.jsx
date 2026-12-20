import { FaTruck, FaShieldAlt, FaHeadset, FaUndo } from "react-icons/fa";

const features = [
  { icon: <FaTruck />, title: "Fast Delivery", text: "Free shipping on every order, delivered quickly to your door." },
  { icon: <FaShieldAlt />, title: "Secure Payment", text: "Your payment details are protected at every step." },
  { icon: <FaUndo />, title: "Easy Returns", text: "Not happy? Return your purchase within 30 days." },
  { icon: <FaHeadset />, title: "24/7 Support", text: "Our team is always here to help you." },
];

function About() {
  return (
    <div className="container mar">
      <h1 className="mb-4 text-center text-4xl font-bold">About Us</h1>
      <p className="mx-auto mb-12 max-w-3xl text-center leading-7 text-[#7b7b7b]">
        We are an online store bringing you the latest smartphones, laptops, watches and accessories
        at fair prices. Our goal is simple: make shopping easy, safe and enjoyable.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl bg-[#f3f3f3] p-6 text-center">
            <div className="mb-3 flex justify-center text-3xl text-[#0090f0]">{f.icon}</div>
            <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-[#7b7b7b]">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
