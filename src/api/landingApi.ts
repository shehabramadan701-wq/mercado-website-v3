import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { request, type ApiError } from '@/api/client';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { clients, faqs, processSteps, stats, testimonials } from '@/data/content';
import { quoteCatalog } from '@/data/quote';
import type {
  Client,
  ContactForm,
  Faq,
  ProcessStep,
  Project,
  QuoteCatalog,
  Service,
  Stat,
  Testimonial,
} from '@/types';

/**
 * كل الـ endpoints بتاعة الصفحة (RTK Query).
 * كل endpoint بياخد: المسار على السيرفر + الداتا الوهمية.
 * RTK Query بيتكفّل بالـ loading والكاش لوحده.
 */
export const landingApi = createApi({
  reducerPath: 'landingApi',
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (build) => ({
    getServices: build.query<Service[], void>({
      queryFn: () => request('/services', services),
    }),
    getProjects: build.query<Project[], void>({
      queryFn: () => request('/projects', projects),
    }),
    getStats: build.query<Stat[], void>({
      queryFn: () => request('/stats', stats),
    }),
    getProcess: build.query<ProcessStep[], void>({
      queryFn: () => request('/process', processSteps),
    }),
    getTestimonials: build.query<Testimonial[], void>({
      queryFn: () => request('/testimonials', testimonials),
    }),
    getClients: build.query<Client[], void>({
      queryFn: () => request('/clients', clients),
    }),
    getFaqs: build.query<Faq[], void>({
      queryFn: () => request('/faqs', faqs),
    }),
    getQuoteCatalog: build.query<QuoteCatalog, void>({
      queryFn: () => request('/quote-catalog', quoteCatalog),
    }),
    sendMessage: build.mutation<{ ok: boolean }, ContactForm>({
      queryFn: (form) =>
        request('/contact', { ok: true }, { method: 'POST', body: JSON.stringify(form) }),
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetProjectsQuery,
  useGetStatsQuery,
  useGetProcessQuery,
  useGetTestimonialsQuery,
  useGetClientsQuery,
  useGetFaqsQuery,
  useGetQuoteCatalogQuery,
  useSendMessageMutation,
} = landingApi;
