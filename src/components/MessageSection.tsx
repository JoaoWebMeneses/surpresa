/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export default function MessageSection() {
  return (
    <section 
      id="mensagem" 
      className="relative min-h-screen py-24 px-4 bg-gradient-to-b from-[#120810] to-brand-dark text-white flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Background ambient glowing shapes */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-lightpink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl w-full z-10 text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-12 border-l-4 border-brand-pink pl-6 max-w-2xl"
        >
          <span className="text-brand-lightpink text-xs tracking-[0.2em] uppercase font-bold mb-3 block">
            De Todo Coração
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Agora, uma mensagem de carinho para você ❤️
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
            Palavras sinceras guardadas no peito, escritas especialmente para lembrar o quanto você é especial em minha vida.
          </p>
        </motion.div>

        {/* Elegant Letter Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative max-w-xl mx-auto"
        >
          {/* Back light halo effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-brand-pink to-brand-lightpink rounded-[2rem] opacity-30 blur-xl pointer-events-none" />

          {/* White Card container */}
          <div className="relative bg-white text-black rounded-3xl shadow-[0_20px_50px_rgba(255,79,139,0.15)] border border-brand-lightpink/20 p-8 sm:p-12 overflow-hidden">
            {/* Letter Headings design */}
            <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
              <div>
                <p className="font-display text-lg italic text-brand-pink font-semibold">Minha Pessoa Especial,</p>
                <p className="text-xs text-gray-400 font-mono mt-1">Ref: 20 de Abril de 2026</p>
              </div>
              <div className="text-brand-pink/20">
                <Heart size={44} fill="currentColor" />
              </div>
            </div>

            {/* Letter Body - HIGH READABILITY */}
            <div className="prose prose-pink max-w-none text-gray-800 font-serif leading-relaxed text-base sm:text-lg space-y-6">
              {/* ⬇️ ESCREVA SUA MENSAGEM PERSONALIZADA ABAIXO!
                  Substitua os parágrafos de texto abaixo com as suas próprias palavras de carinho.
                  Cada tag <p> representa um parágrafo.
              */}
              <p>
                Dia 20/04/26, o dia que eu conheci uma garota INCRÍVEL, LINDA e COMPANHEIRA. Lembro até hoje desse dia, o frio na barriga que eu fiquei foi ENORME, mas foi um dia incrível, no final. De início, achava que iria ser mais uma, mais uma pessoa, mais uma menina na minha vida.
              </p>
              
              <p>
                Mas, ao longo do tempo, fui percebendo que era MUITO MAIS do que isso.
Confesso que, no início, como você bem já sabe, foi mais questão de MUITA carência, não sabia eu próprio me amar corretamente. Mas, fui aprendendo aos poucos a me valorizar mais, me amar mais, e isso me ajudou muito. Com isso, teve uma fase, como você bem já sabe, que eu tentava, me forçava, a não gostar mais de você, porque achava que, no fim, era tudo falta de amor e procurava em outra pessoa esse amor.
              </p>
              
              <p>
                Porém, graças a essa fase, eu comecei a enxergar de outras formas tudo. E, depois disso, fui percebendo ao longo do tempo novas coisas e que, sim, eu gostava de você mesmo, e não poderia negar esse sentimento. Não uma obsessão por você, mas sim, vi em você uma pessoa companheira e amiga, por que, no fim, o objetivo de um relacionamento é esse, ambos se ajudando e compartilhando momentos de suas vidas um com o outro.
              </p>

              <p>
                E sim, sua entrada na minha vida mudou MUITO ela, porque todos os dias eu acabo pensando em você, e no fim, penso em como posso fazer coisas que, além de ajudar em minha vida, em como posso me tornar uma pessoa melhor e mais foda para você, porque você MERECE isso.
              </p>

              <p>
                Garota, você não sabe o quanto eu fico feliz quando converso com você, quando te abraço, quando te beijo, enfim, quando EU estou com VOCÊ. Espero que você entenda, verdadeiramente, o quanto eu te admiro, o quanto eu gosto de você, e sim, em um processo onde eu realmente te ame. Confesso que acho isso tudo o que eu estou sentindo muito estranho, porque a maioria das coisas que venho sentido são novas, mas eu sinto que são sentimentos verdadeiros.
              </p>

              <p>
                Obrigado por tudo e por todos os momentos que já passamos, sejam eles ruins, sejam eles bons, e quero que você saiba que eu estou com muitas saudades de você, de te ver, de estar contigo, porque você foi a primeira garota que eu gostei na minha vida; a primeira que eu chorei por, simplesmente, gostar de você; a primeira que eu pensei em planos futuros na minha vida; a primeira que eu pensei em estar comigo na minha vida.
              </p>

              <p className="pt-4 font-display text-right text-xl font-semibold italic text-brand-pink">
                Feito com todo meu amor para você, Patrícia ❤️
              </p>
              {/* ⬆️ FIM DA SUA MENSAGEM PERSONALIZADA */}
            </div>

            {/* Decorative letter elements */}
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-brand-lightpink/15 rounded-tl-full pointer-events-none" />
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-tl from-transparent to-brand-lightpink/15 rounded-br-full pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
