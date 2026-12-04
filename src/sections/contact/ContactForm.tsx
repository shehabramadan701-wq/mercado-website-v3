import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, ChevronDown, Loader2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { USE_MOCK } from '@/api/client';
import { useGetServicesQuery, useSendMessageMutation } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { resetContact, updateField } from '@/features/contact/contactSlice';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { ContactForm as ContactFormData } from '@/types';

type Errors = Partial<Record<keyof ContactFormData, string>>;

function validate(form: ContactFormData): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = 'اكتب اسمك';
  if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'رقم الموبايل مش مظبوط';
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'الإيميل مش مظبوط';
  if (form.message.trim().length < 10) errors.message = 'احكيلنا شوية تفاصيل (10 حروف على الأقل)';
  return errors;
}

export function ContactForm() {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.contact.form);
  const { data: services = [] } = useGetServicesQuery();
  const [sendMessage, { isLoading }] = useSendMessageMutation();

  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const change = (field: keyof ContactFormData) => (value: string) => {
    dispatch(updateField({ field, value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      setFailed(false);
      await sendMessage(form).unwrap();
      setSentTo(form.name.split(' ')[0]);
      dispatch(resetContact());
    } catch {
      setFailed(true);
    }
  };

  return (
    <Reveal delay={0.15}>
      <div className="relative min-h-[34rem] rounded-[1.75rem] border border-paper/10 bg-ink/60 p-6 backdrop-blur-xl sm:p-8">
        <AnimatePresence mode="wait">
          {sentTo ? (
            <motion.div
              key="success"
              className="flex min-h-[30rem] flex-col items-center justify-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease }}
            >
              <motion.span
                className="grid h-24 w-24 place-items-center rounded-full bg-brand-teal text-white"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.15 }}
              >
                <Check size={44} strokeWidth={3} />
              </motion.span>
              <h3 className="mt-8 text-3xl font-extralight">تمام يا {sentTo}! 🎉</h3>
              <p className="mt-3 max-w-xs text-paper/60">رسالتك وصلت، وهنكلّمك خلال ساعتين بالكتير.</p>
              {USE_MOCK && (
                <p className="mt-2 text-xs text-paper/40">(نسخة عرض — الفورم لسه مش متوصّل بسيرفر)</p>
              )}
              <Button variant="outline" className="mt-8" onClick={() => setSentTo(null)}>
                ابعت رسالة تانية
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الاسم" error={errors.name}>
                  <input
                    value={form.name}
                    onChange={(e) => change('name')(e.target.value)}
                    placeholder="اسمك بالكامل"
                    className={cn(inputClass(errors.name), 'h-14')}
                  />
                </Field>
                <Field label="الموبايل" error={errors.phone}>
                  <input
                    value={form.phone}
                    onChange={(e) => change('phone')(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    inputMode="tel"
                    dir="ltr"
                    className={cn(inputClass(errors.phone), 'h-14 text-end')}
                  />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="الإيميل (اختياري)" error={errors.email}>
                  <input
                    value={form.email}
                    onChange={(e) => change('email')(e.target.value)}
                    placeholder="name@company.com"
                    inputMode="email"
                    dir="ltr"
                    className={cn(inputClass(errors.email), 'h-14 text-end')}
                  />
                </Field>
                <Field label="الخدمة">
                  <div className="relative">
                    <select
                      value={form.service}
                      onChange={(e) => change('service')(e.target.value)}
                      className={cn(inputClass(), 'h-14 appearance-none')}
                    >
                      <option value="">اختار خدمة</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="other">حاجة تانية</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-paper/40"
                    />
                  </div>
                </Field>
              </div>

              <Field label="احكيلنا عن مشروعك" error={errors.message}>
                <textarea
                  value={form.message}
                  onChange={(e) => change('message')(e.target.value)}
                  rows={5}
                  placeholder="محتاج إيه؟ الكمية؟ الميعاد؟"
                  className={cn(inputClass(errors.message), 'h-36 resize-none py-4')}
                />
              </Field>

              {failed && (
                <p className="rounded-2xl bg-brand-pink/15 px-4 py-3 text-sm text-brand-pink">
                  حصلت مشكلة في الإرسال، جرّب تاني أو كلّمنا واتساب.
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="w-full"
                icon={isLoading ? <Loader2 size={18} className="animate-spin" /> : <ArrowLeft size={18} />}
              >
                {isLoading ? 'بنبعت…' : 'ابعت الطلب'}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-paper/70">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            className="mt-1.5 block text-xs text-brand-pink"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

const inputClass = (error?: string) =>
  cn(
    'w-full rounded-2xl border bg-ink-800/80 px-5 text-paper outline-none transition-colors duration-300 placeholder:text-paper/30 focus:border-brand-teal',
    error ? 'border-brand-pink' : 'border-paper/10',
  );
