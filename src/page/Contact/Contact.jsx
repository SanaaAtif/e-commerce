import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactSchema } from "../../utils/Schema";

function Field({ error, children }) {
  return (
    <div className="mb-4">
      {children}
      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data) => {
    // No backend yet: simulate sending the message.
    await new Promise((r) => setTimeout(r, 600));
    console.log("Contact message:", data);
    setSent(true);
    reset();
  };

  const input = "w-full rounded-lg border border-gray-300 p-3";

  return (
    <div className="container mar">
      <h1 className="mb-8 text-center text-4xl font-bold">Contact Us</h1>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-xl bg-[#f3f3f3] p-8">
          <h2 className="mb-4 text-xl font-semibold">Get in touch</h2>
          <p className="mb-2 text-[#7b7b7b]">Email: support@ecommerce.com</p>
          <p className="mb-2 text-[#7b7b7b]">Phone: +20 100 000 0000</p>
          <p className="text-[#7b7b7b]">Address: Cairo, Egypt</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-gray-200 p-8">
          {sent && (
            <p className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
              Thanks! Your message has been sent.
            </p>
          )}
          <Field error={errors.name}>
            <input className={input} placeholder="Your name" {...register("name")} />
          </Field>
          <Field error={errors.email}>
            <input className={input} type="email" placeholder="Your email" {...register("email")} />
          </Field>
          <Field error={errors.subject}>
            <input className={input} placeholder="Subject" {...register("subject")} />
          </Field>
          <Field error={errors.message}>
            <textarea className={input} rows={5} placeholder="Message" {...register("message")} />
          </Field>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#0090f0] p-3 font-semibold text-white hover:bg-[#0072c6] disabled:opacity-50"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
