"use client";

import { motion } from "framer-motion";

interface Batch {
  number: number;
  price: string;
  soldOut?: boolean;
  active?: boolean;
}

const batches: Batch[] = [
  { number: 1, price: "$4,000", soldOut: true },
  { number: 2, price: "$4,250", soldOut: true },
  { number: 3, price: "$4,500", soldOut: true },
  { number: 4, price: "$4,750", active: true },
  { number: 5, price: "$5,000" },
  { number: 6, price: "$5,250" },
];

export default function PriceProgression() {
  return (
    <section className="relative z-10 px-6 md:px-12 -mt-24 pb-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
        >
          {/* TOP GLOW EFFECT */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-orange/30 to-transparent" />
          
          {/* CORNER GRADIENTS */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-orange/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-orange/20 blur-[100px] rounded-full pointer-events-none" />
          
          {/* HEADER */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="text-2xl font-black text-orange mb-2">
                Price Progression <span className="text-orange font-bold">(200 Tokens)</span>
              </h3>

            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-black text-white/50 tracking-widest uppercase">
                Sold Out 1-3
              </div>
              <div className="px-4 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-[11px] font-black text-green-500 tracking-widest uppercase">
                Active 4
              </div>
            </div>
          </div>

          {/* BATCH GRID */}
          <div className="overflow-x-auto pb-4 -mx-2">
            <div className="flex gap-4 min-w-max px-2">
              {batches.map((batch, index) => (
                <motion.div
                  key={batch.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col gap-2 rounded-2xl p-6 min-w-[150px] flex-1 transition-all duration-500 ${
                    batch.active 
                      ? "bg-navy-lighter border-2 border-orange shadow-[0_0_30px_rgba(255,130,53,0.3)] animate-glow-pulse" 
                      : "bg-navy-light border border-white/5 hover:border-white/20"
                  }`}
                >
                  {batch.active && (
                    <div className="absolute -top-3 left-6 px-2 py-0.5 rounded bg-orange text-white text-[9px] font-black uppercase tracking-widest z-10">
                      Active
                    </div>
                  )}
                  
                  <p className={`text-[11px] font-black uppercase tracking-widest ${batch.active ? "text-orange" : "text-white/30"}`}>
                    Batch {batch.number}
                  </p>
                  
                  <div className={`text-2xl font-black tracking-tighter ${batch.active ? "text-orange" : "text-white"}`}>
                    {batch.price}
                  </div>
                  
                  {batch.soldOut && (
                    <p className="text-[10px] font-black text-orange uppercase tracking-wider mt-2">
                      Sold Out
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
