import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import services from '../data/services.json';

const INITIAL_VALUES = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceRequired: '',
  message: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.companyName.trim()) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanedPhone = values.phone.replace(/[\s\-()+]/g, '');
  if (!values.phone.trim() || cleanedPhone.length < 7 || !/^\d+$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid contact phone number.';
  }

  if (!values.serviceRequired) {
    errors.serviceRequired = 'Please select the waste management service required.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please provide brief details about your waste collection requirements (at least 10 characters).';
  }

  return errors;
}

export default function ContactForm({ defaultService = '' }) {
  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    serviceRequired: defaultService,
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmittedData({ ...values });
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1D36] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-[#0B1D36]">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#17191D]/80">
          Thank you, <span className="font-semibold text-[#0B1D36]">{submittedData.fullName}</span>. Your waste management enquiry for{' '}
          <span className="font-semibold text-[#0B1D36]">{submittedData.serviceRequired}</span> has been validated and prepared for our dispatch and client coordination team.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6F9] p-4 text-xs text-[#17191D]/80 space-y-1.5">
          <p><span className="font-semibold text-[#0B1D36]">Company:</span> {submittedData.companyName}</p>
          <p><span className="font-semibold text-[#0B1D36]">Email:</span> {submittedData.email}</p>
          <p><span className="font-semibold text-[#0B1D36]">Phone:</span> {submittedData.phone}</p>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedData(null)}
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0B1D36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const inputBaseClass =
    'mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17191D] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#315B9A]/25';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="e.g. Ahmed Al Mansoori"
            className={`${inputBaseClass} ${
              errors.fullName ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Company Name <span className="text-red-600">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={values.companyName}
            onChange={handleChange}
            placeholder="Your organization or facility"
            className={`${inputBaseClass} ${
              errors.companyName ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.companyName)}
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.companyName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="name@company.ae"
            className={`${inputBaseClass} ${
              errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+971 50 000 0000"
            className={`${inputBaseClass} ${
              errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Service Required */}
        <div className="sm:col-span-2">
          <label htmlFor="serviceRequired" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Service Required <span className="text-red-600">*</span>
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={values.serviceRequired}
            onChange={handleChange}
            className={`${inputBaseClass} ${
              errors.serviceRequired ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.serviceRequired)}
          >
            <option value="">Select a waste management service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.serviceRequired}</p>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-bold tracking-wide text-[#0B1D36] uppercase">
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            placeholder="Share your site location in Dubai, waste category, container size, or collection schedule..."
            className={`${inputBaseClass} resize-y ${
              errors.message ? 'border-red-500' : 'border-slate-300 focus:border-[#0B1D36]'
            }`}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          All fields marked with <span className="text-red-600">*</span> are required.
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1D36] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A] sm:w-auto"
        >
          Send Enquiry
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
