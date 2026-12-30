import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`font-mono-tech mb-3 flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#00FF9C]/90 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="text-[#00E5FF]">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-[#00E5FF]/60 to-[#00FF9C]/40" />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[1.03rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
