import { LoginForm } from "@/components/Login";

export default function Home() {
  return (
    <div className="bg-slate-500 h-screen w-screen">
      <div>
        <header className="text-5xl/relaxed text-center py-4 font-bold text-zinc-200">
          Pet-Swipe
        </header>

        <section>
          <LoginForm />
        </section>
      </div>
    </div>
  );
}
