import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Upload,
} from 'lucide-react';
import { SERVICES, SPA_INFO } from '../data/spaContent';

interface ContactBookingSectionProps {
  selectedServiceName: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  petName: string;
  petBreed: string;
  service: string;
  desiredDate: string;
  desiredTime: string;
  message: string;
  vaccinationFileName: string;
}

const TIME_SLOTS = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
];

export function ContactBookingSection({
  selectedServiceName,
}: ContactBookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    petName: '',
    petBreed: '',
    service: selectedServiceName || SERVICES[2].title,
    desiredDate: '',
    desiredTime: '10:00 AM',
    message: '',
    vaccinationFileName: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedServiceName) {
      setForm((prev) => ({ ...prev, service: selectedServiceName }));
    }
  }, [selectedServiceName]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({ ...prev, vaccinationFileName: file.name }));
    setErrors((prev) => ({ ...prev, vaccinationFileName: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[+\d\s().-]{7,}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.petName.trim()) nextErrors.petName = "Please enter your pet's name.";
    if (!form.petBreed.trim()) nextErrors.petBreed = "Please enter your pet's breed.";
    if (!form.desiredDate) nextErrors.desiredDate = 'Please choose a preferred date.';
    if (!form.desiredTime) nextErrors.desiredTime = 'Please select a preferred time.';
    if (!form.vaccinationFileName) {
      nextErrors.vaccinationFileName = 'Please attach your pet’s current vaccination record.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const referenceCode = `US-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(referenceCode);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      name: '',
      phone: '',
      email: '',
      petName: '',
      petBreed: '',
      service: selectedServiceName || SERVICES[2].title,
      desiredDate: '',
      desiredTime: '10:00 AM',
      message: '',
      vaccinationFileName: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#FAF9F7] border-t border-[#181D1C]/8"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Location, Hours & Direct Links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#2E6F78] mb-2">
                Get in Touch · East Village Salon
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181D1C] text-balance leading-[1.14]">
                Book an appointment or stop by Avenue B.
              </h2>
              <p className="text-base text-[#525B59] mt-3 leading-relaxed">
                Have questions about a breed cut, cat grooming, or sensitive coat care? Call our front desk or submit your appointment request below.
              </p>
            </div>

            <div className="bg-[#FFFFFF] rounded-2xl border border-[#181D1C]/10 p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#2E6F78] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#181D1C]">Salon Address</p>
                  <p className="text-sm text-[#525B59] mt-0.5">
                    {SPA_INFO.addressLine1}
                    <br />
                    {SPA_INFO.addressLine2}
                  </p>
                  <a
                    href={SPA_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E6F78] hover:text-[#22555C] mt-1.5"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#181D1C]/8" />

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#2E6F78] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#181D1C]">Phone</p>
                  <a
                    href={SPA_INFO.phoneHref}
                    className="text-sm text-[#525B59] hover:text-[#2E6F78] tabular-nums mt-0.5 inline-block"
                  >
                    {SPA_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#181D1C]/8" />

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#2E6F78] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#181D1C]">Email</p>
                  <a
                    href={SPA_INFO.emailHref}
                    className="text-sm text-[#525B59] hover:text-[#2E6F78] mt-0.5 inline-block"
                  >
                    {SPA_INFO.email}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#181D1C]/8" />

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#2E6F78] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#181D1C]">Hours</p>
                  <p className="text-sm text-[#525B59] tabular-nums mt-0.5">
                    {SPA_INFO.hours}
                  </p>
                  <p className="text-xs text-[#525B59] tabular-nums mt-0.5">
                    {SPA_INFO.walkInHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links Block */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SPA_INFO.facebookPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#181D1C] bg-[#FFFFFF] hover:bg-[#F1F4F3] border border-[#181D1C]/12 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Facebook Photos</span>
                <ExternalLink className="w-4 h-4 text-[#2E6F78]" />
              </a>
              <a
                href={SPA_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#181D1C] bg-[#FFFFFF] hover:bg-[#F1F4F3] border border-[#181D1C]/12 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Instagram @unleashedspa</span>
                <ExternalLink className="w-4 h-4 text-[#2E6F78]" />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Appointment Request Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#181D1C]/10 p-6 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 mb-6 border-b border-[#181D1C]/10">
              <h3 className="font-display text-2xl font-semibold text-[#181D1C]">
                Request an Appointment
              </h3>
              <p className="text-xs font-medium text-[#525B59]">
                24 hours cancellation notice required
              </p>
            </div>

            {submittedRef ? (
              <div className="py-8 space-y-5">
                <div className="flex items-start gap-3.5 text-[#2E6F78]">
                  <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-2xl font-semibold text-[#181D1C]">
                      Appointment Request Received
                    </h4>
                    <p className="text-sm text-[#525B59] mt-1">
                      Reference <span className="font-semibold text-[#181D1C] tabular-nums">{submittedRef}</span> · Our reception team will confirm your consultation slot by phone or email shortly.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAF9F7] rounded-xl border border-[#181D1C]/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs text-[#525B59]">Pet &amp; Breed</span>
                    <p className="font-semibold text-[#181D1C] mt-0.5">
                      {form.petName} ({form.petBreed})
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#525B59]">Requested Service</span>
                    <p className="font-semibold text-[#181D1C] mt-0.5">{form.service}</p>
                  </div>
                  <div>
                    <span className="text-xs text-[#525B59]">Preferred Date &amp; Time</span>
                    <p className="font-semibold text-[#181D1C] mt-0.5 tabular-nums">
                      {form.desiredDate} at {form.desiredTime}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-[#525B59]">Vaccination Document</span>
                    <p className="font-semibold text-[#181D1C] mt-0.5 truncate">
                      {form.vaccinationFileName}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#2E6F78] hover:bg-[#22555C] rounded-lg transition-colors cursor-pointer"
                  >
                    Book Another Pet
                  </button>
                  <a
                    href={SPA_INFO.phoneHref}
                    className="text-sm font-semibold text-[#181D1C] hover:text-[#2E6F78] tabular-nums"
                  >
                    Need immediate help? Call {SPA_INFO.phone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Your Name <span className="text-[#B54B4B]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Alex Rivera"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Phone <span className="text-[#B54B4B]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="(212) 555-0199"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-email" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Email <span className="text-[#B54B4B]">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-service" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Service Package
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title} ({svc.priceRange})
                        </option>
                      ))}
                      <option value="Walk-In Hygiene Service">
                        Walk-In Hygiene Service (9 AM – 3 PM)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-pet-name" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Pet’s Name <span className="text-[#B54B4B]">*</span>
                    </label>
                    <input
                      id="booking-pet-name"
                      type="text"
                      value={form.petName}
                      onChange={(e) => {
                        setForm({ ...form, petName: e.target.value });
                        setErrors({ ...errors, petName: undefined });
                      }}
                      placeholder="Camper"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    />
                    {errors.petName && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.petName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-pet-breed" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Pet’s Breed <span className="text-[#B54B4B]">*</span>
                    </label>
                    <input
                      id="booking-pet-breed"
                      type="text"
                      value={form.petBreed}
                      onChange={(e) => {
                        setForm({ ...form, petBreed: e.target.value });
                        setErrors({ ...errors, petBreed: undefined });
                      }}
                      placeholder="Mini Goldendoodle / Persian Cat"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    />
                    {errors.petBreed && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.petBreed}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-date" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Desired Date <span className="text-[#B54B4B]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="booking-date"
                        type="date"
                        value={form.desiredDate}
                        onChange={(e) => {
                          setForm({ ...form, desiredDate: e.target.value });
                          setErrors({ ...errors, desiredDate: undefined });
                        }}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] tabular-nums focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                      />
                    </div>
                    {errors.desiredDate && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.desiredDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-time" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                      Desired Time <span className="text-[#B54B4B]">*</span>
                    </label>
                    <select
                      id="booking-time"
                      value={form.desiredTime}
                      onChange={(e) => {
                        setForm({ ...form, desiredTime: e.target.value });
                        setErrors({ ...errors, desiredTime: undefined });
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] tabular-nums focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.desiredTime && (
                      <p className="text-xs text-[#B54B4B] mt-1">{errors.desiredTime}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-message" className="block text-sm font-medium text-[#181D1C] mb-1.5">
                    Message &amp; Coat Notes
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share preferred cut length, sensitive areas, oral treatment requests, or first-time puppy notes..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#181D1C]/15 rounded-lg text-[#181D1C] placeholder:text-[#525B59]/60 focus:outline-none focus:border-[#2E6F78] focus:ring-2 focus:ring-[#2E6F78]/15"
                  />
                </div>

                {/* Vaccination Upload */}
                <div>
                  <label
                    htmlFor="booking-vaccination"
                    className="block text-sm font-medium text-[#181D1C] mb-1.5"
                  >
                    Vaccination Upload <span className="text-[#B54B4B]">*</span>
                  </label>
                  <label
                    htmlFor="booking-vaccination"
                    className="flex items-center justify-between gap-3 min-h-[52px] px-4 py-3 bg-[#FAF9F7] hover:bg-[#F1F4F3] border border-dashed border-[#181D1C]/25 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Upload className="w-4 h-4 text-[#2E6F78] shrink-0" />
                      <span className="text-sm text-[#181D1C] truncate">
                        {form.vaccinationFileName
                          ? form.vaccinationFileName
                          : 'Attach Rabies / DHPP / Bordetella record (PDF or photo)'}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#2E6F78] whitespace-nowrap shrink-0">
                      Choose File
                    </span>
                    <input
                      id="booking-vaccination"
                      type="file"
                      accept=".pdf,image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {errors.vaccinationFileName && (
                    <p className="text-xs text-[#B54B4B] mt-1">
                      {errors.vaccinationFileName}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#525B59]">
                    <Calendar className="w-4 h-4 text-[#2E6F78] shrink-0" />
                    <span>24 hours cancellation notice required.</span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 text-sm font-semibold text-white bg-[#2E6F78] hover:bg-[#22555C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Appointment Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
