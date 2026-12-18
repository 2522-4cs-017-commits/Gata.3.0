"use client";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  qualifications: string[];
};

const teamData: TeamMember[] = [
  {
    name: "Dr. Rauf",
    role: "AI & Digital Transformation Expert · GU TECH",
    image: "/images/mentor-dr-rauf.webp",
    qualifications: [
      "PhD & MPhil in Computer Science, University of Karachi",
      "20+ years in AI research, teaching, product development and consultancy",
      "Former Associate Professor & Coordinator of Graduate Studies, FAST-NU Karachi; founded its Centre for Complex Systems and AI",
      "Former Assistant Professor, DHA Suffa University; pioneered DSA Media Labs",
      "Visiting scholar at IPAM, UCLA; research visit to the National Institute of Genetics, Japan",
      "Supervised ~40 Master’s and 2 PhD theses",
      "Board of Studies member at KSBL, MAJU and FAST-NU; Co-founder, Saeed bin Dawood IT Systems",
    ],
  },
  {
    name: "Dr. Muhammad Shahzad",
    role: "Computer Science Faculty · GU TECH",
    image: "/images/mentor-dr-shahzad.webp",
    qualifications: [
      "PhD in Computer Science, FAST-NUCES (2023): deep learning for drug-response prediction in cancer cell lines",
      "Double master’s in Computer Science (Hamdard University & FUUAST); BS Computer Science, Shah Abdul Latif University",
      "22 years teaching at FAST-NUCES, PAF-KIET, UIT, MAJU, SZABIST and Baqai Medical University",
      "Research: AI in medicine, computational cancer genomics and explainable AI",
      "Published in leading journals, including IJIST, Frontiers in Molecular Biosciences and Diagnostics",
      "Visiting research scholar, InfoLab21, Lancaster University, UK (HEC IRSIP grant)",
    ],
  },
  {
    name: "Dr. Khubaib Ahmed Qureshi",
    role: "Data Science Expert · CS Faculty, GU TECH",
    image: "/images/mentor-dr-khubaib.webp",
    qualifications: [
      "PhD in Data Sciences",
      "26 years of teaching, research and consultancy experience",
      "Former Head of Data Science at IoBM, DHA Suffa University and Hamdard University",
      "Recognized as a Twitter Scientist",
      "Research: data sciences, machine learning and artificial intelligence",
      "Published in top-tier conferences and journals; supervised several MS and PhD students",
      "Recipient of numerous awards for teaching, research and consultancy",
    ],
  },
  {
    name: "Dr. Twaha Ahmed Minai",
    role: "Computer Science Faculty · GU TECH",
    image: "/images/mentor-dr-twaha.webp",
    qualifications: [
      "PhD in Computer Science, Muhammad Ali Jinnah University",
      "MSCS, Muhammad Ali Jinnah University",
      "M.Phil. in Computer Science, University of Karachi",
      "MCS, University of Karachi",
      "Career began in the software industry in 1992; moved into academia in 2000",
      "Faculty at PAF-KIET, IoBM, Bahria University, Iqra University, MAJU, DSU and IBA Karachi",
      "Expertise in curriculum design, program coordination and faculty training, bridging academia and industry requirements",
      "Published research; interests include Bioinformatics, NLP, Generative AI, Urdu NLP, human biometrics, machine learning and deep learning",
      "Recent industry experience as a Technical Project Manager",
    ],
  },
];

function FlipCard({
  member,
  flipped,
  onToggle,
}: {
  member: TeamMember;
  flipped: boolean;
  onToggle: () => void;
}) {

  const face =
    "absolute inset-0 overflow-hidden rounded-lg border border-white/15 bg-card/40 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={flipped}
      aria-label={
        flipped
          ? `Hide qualifications of ${member.name}`
          : `Show qualifications of ${member.name}`
      }
      className="group block w-full text-left [perspective:1200px]"
    >
      <div
        className="relative w-full aspect-[3/4] transition-transform duration-700 ease-[cubic-bezier(0.21,0.47,0.32,0.98)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front: photo */}
        <div className={`${face} flex flex-col transition-colors group-hover:border-white/35`} aria-hidden={flipped}>
          <img
            className="w-full flex-1 min-h-0 object-cover object-top"
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
          />
          <div className="p-4 text-center">
            <h3 className="text-xl font-medium leading-tight text-foreground">{member.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-white/70">
              Tap to view qualifications ↻
            </p>
          </div>
        </div>

        {/* Back: qualifications */}
        <div
          className={`${face} flex flex-col bg-[#8b181d] p-5 [transform:rotateY(180deg)]`}
          aria-hidden={!flipped}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Qualifications
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-none text-white">
            {member.name}
          </h3>
          <ul className="mt-3 flex-1 min-h-0 space-y-2 overflow-y-auto text-sm leading-snug text-white [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {member.qualifications.map((q) => (
              <li key={q} className="flex gap-2">
                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-white" aria-hidden="true" />
                <span>{q}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-white/70">
            Tap to flip back ↻
          </p>
        </div>
      </div>
    </button>
  );
}

export interface TeamProps {
  id?: string;
  className?: string;
  members?: TeamMember[];
  badgeText?: string;
  heading?: string;
}

const Team = ({
  id,
  className,
  members = teamData,
  badgeText = "Team",
  heading = "Meet the creative minds behind our success",
}: TeamProps) => {
  const [flippedKey, setFlippedKey] = useState<string | null>(null);

  return (
    <section id={id} className={className}>
      <div className="lg:py-20 sm:py-16 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 flex flex-col items-center justify-center gap-8 md:gap-16">
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-xl mx-auto flex flex-col items-center justify-center text-center gap-4"
          >
            <Badge
              variant={"outline"}
              className="px-3 py-1 h-auto text-sm border-white/25 text-white"
            >
              {badgeText}
            </Badge>
            <h2 className="text-3xl md:text-5xl font-medium text-foreground">
              {heading}
            </h2>
          </motion.div>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="w-full"
          >
            <div className="flex flex-wrap justify-center gap-6">
              {members.map((member) => (
                <div key={member.name} className="w-full max-w-[20rem] sm:w-80">
                  <FlipCard
                    member={member}
                    flipped={flippedKey === member.name}
                    onToggle={() =>
                      setFlippedKey((k) =>
                        k === member.name ? null : member.name
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Team;
