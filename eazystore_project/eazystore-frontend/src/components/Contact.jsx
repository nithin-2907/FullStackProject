import { useEffect, useRef } from "react";
import {
  Form, useActionData, useLoaderData, useNavigation,
  useSubmit
} from "react-router-dom";
import { toast } from "react-toastify";
import apiClient from "../api/apiClient";
import PageTitle from "./PageTitle";

export default function Contact() {
  // ✅ SAFE loader usage (prevents white screen)
  const contactInfo = useLoaderData() || {};

  const actionData = useActionData();
  const formRef = useRef(null);
  const navigation = useNavigation();
  const submit = useSubmit();

  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (actionData?.success) {
      formRef.current?.reset();
      toast.success("Your message has been sent successfully!");
    }
  }, [actionData]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (window.confirm("Are you sure you want to submit this message?")) {
      const formData = new FormData(formRef.current);
      submit(formData, { method: "post" });
    } else {
      toast.info("Submission cancelled.");
    }
  };

  const labelStyle =
    "block text-sm uppercase tracking-wide text-gray-400 mb-2";

  const inputStyle =
    "w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-darkbg py-14 font-primary">
      <div className="max-w-6xl mx-auto px-6">
        <PageTitle title="Contact Us" />

        <p className="mt-8 text-center text-gray-400 max-w-2xl mx-auto">
          Have questions, feedback, or ideas? We’d love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
          {/* CONTACT INFO */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-semibold text-indigo-400 mb-6">
              Contact Information
            </h2>

            <div className="space-y-4 text-gray-300">
              <p>
                <span className="font-semibold text-gray-400">Phone:</span>{" "}
                {contactInfo.phone || "—"}
              </p>
              <p>
                <span className="font-semibold text-gray-400">Email:</span>{" "}
                {contactInfo.email || "—"}
              </p>
              <p>
                <span className="font-semibold text-gray-400">Address:</span>{" "}
                {contactInfo.address || "—"}
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <Form
            method="POST"
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl space-y-6"
          >
            {/* NAME */}
            <div>
              <label className={labelStyle}>Name</label>
              <input
                name="name"
                type="text"
                minLength={5}
                maxLength={30}
                required
                placeholder="Your name"
                className={inputStyle}
              />
              {actionData?.errors?.name && (
                <p className="text-red-400 text-sm mt-1">
                  {actionData.errors.name}
                </p>
              )}
            </div>

            {/* EMAIL + MOBILE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={labelStyle}>Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className={inputStyle}
                />
                {actionData?.errors?.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {actionData.errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className={labelStyle}>Mobile</label>
                <input
                  name="mobileNumber"
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  title="Mobile number must be exactly 10 digits"
                  placeholder="10 digit number"
                  className={inputStyle}
                />
                {actionData?.errors?.mobileNumber && (
                  <p className="text-red-400 text-sm mt-1">
                    {actionData.errors.mobileNumber}
                  </p>
                )}
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label className={labelStyle}>Message</label>
              <textarea
                name="message"
                rows="4"
                minLength={5}
                maxLength={500}
                required
                placeholder="Write your message here..."
                className={inputStyle}
              />
              {actionData?.errors?.message && (
                <p className="text-red-400 text-sm mt-1">
                  {actionData.errors.message}
                </p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl text-lg font-semibold
              bg-gradient-to-r from-indigo-500 to-violet-600 hover:opacity-90 transition"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </Form>
        </div>
      </div>
    </div>
  );
}

/* ===============================
   ACTION
================================ */

export async function contactAction({ request }) {
  const data = await request.formData();

  const contactData = {
    name: data.get("name"),
    email: data.get("email"),
    mobileNumber: data.get("mobileNumber"),
    message: data.get("message"),
  };

  try {
    await apiClient.post("/contacts", contactData);
    return { success: true };
  } catch (error) {
    if (error.response?.status === 400) {
      return { success: false, errors: error.response?.data };
    }
    throw new Response(
      error.response?.data?.errorMessage ||
        error.message ||
        "Failed to submit your message.",
      { status: error.status || 500 }
    );
  }
}

/* ===============================
   LOADER
================================ */

export async function contactLoader() {
  try {
    const response = await apiClient.get("/contacts");
    return response.data;
  } catch {
    return {};
  }
}
