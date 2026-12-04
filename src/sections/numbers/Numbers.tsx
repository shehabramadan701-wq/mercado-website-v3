import { motion } from 'framer-motion';
import { useGetClientsQuery, useGetStatsQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { Counter } from '@/components/ui/Counter';
import { ease } from '@/lib/motion';

/** ظل متدرّج تحت الرقم = رقم 3D محفور (من غير أي WebGL) */
const extrude = (color: string) =>
  Array.from({ length: 7 }, (_, i) => `${i + 1}px ${i + 1}px 0 ${color}`).join(', ');

/** الأرقام: أرقام 3D بتقوم واقفة وتعد، ومعاها أسامي العملاء */
export function Numbers() {
  const { data: stats = [] } = useGetStatsQuery();
  const { data: clients = [] } = useGetClientsQuery();

  return (
    <section id="numbers" className="relative overflow-hidden py-20 md:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-brand-pink/40 to-transparent" />
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4" style={{ perspective: 1000 }}>
          {stats.map((stat, index) => {
            const pink = index % 2 === 0;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, rotateX: -80, y: 30 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, delay: index * 0.1, ease }}
                style={{ transformOrigin: 'bottom center' }}
              >
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="block text-right text-5xl font-light tabular-nums text-white sm:text-6xl lg:text-7xl"
                  style={{ textShadow: extrude(pink ? '#9E1A66' : '#0E6E69') }}
                />
                <p className="mt-4 flex items-center gap-2 text-sm text-paper/55">
                  <span className={pink ? 'h-1.5 w-1.5 rounded-full bg-brand-pink' : 'h-1.5 w-1.5 rounded-full bg-brand-teal'} />
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-paper/10 pt-8 md:flex-row md:items-center">
          <p className="shrink-0 text-xs text-paper/40">وثقوا فينا</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {clients.map((client) => (
              <li key={client.id} className="text-[15px] font-light text-paper/55 transition-colors duration-300 hover:text-paper">
                {client.name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
