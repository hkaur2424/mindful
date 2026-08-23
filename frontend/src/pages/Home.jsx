import {Link} from "react-router-dom"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center items-center text-center py-16 max-w-3xl mx-auto">
      <h1 className="font-serif text-5xl md:text-6xl font-normal text-text-dark mb-6 leading-tight tracking-tight">
        Understand your mind. Begin your journey to well-being
      </h1>
      <p className="text-lg md:text-xl text-text-light mb-12 max-w-2xl leading-relaxed">
        Discover personalised insights and support for Teens, Couples, and individuals through empathetic guidance.
      </p>
      <Link 
        to="/phase"
        className="inline-block bg-primary text-white text-lg px-10 py-4 rounded-full font-medium transition-all cursor-pointer shadow-[0_4px_14px_rgba(140,179,140,0.3)] tracking-wide hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(140,179,140,0.4)]"
      >
        Know your mental health
      </Link>
    </main>
  );
}
