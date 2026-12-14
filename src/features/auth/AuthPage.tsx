import { useState } from "react";
import LoginCom from "./Login/LoginCom";
import RegisterCom from "./Register/RegisterCom";


const stats = [
  { value: "2012", label: "Founded" },
  { value: "40K+", label: "Graduates" },
  { value: "50+", label: "Partner Companies" },
  { value: "5", label: "Branches" },
  { value: "20", label: "Diplomas Available" },
];

type Tab = "login" | "register";

export default function AuthPage() {
 
  const [activeTab, setActiveTab] = useState<Tab>("login");

  function tabClass(tab: Tab) {
    const base = "rounded-lg py-2.5 text-sm font-bold transition";
    return activeTab === tab
      ? `${base} bg-neutral-700 text-white shadow`
      : `${base} text-neutral-400 hover:text-white`;
  }

  return (
    <section className="flex min-h-screen items-center bg-black text-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.35fr_1fr]">
       
        <div>
          <h1 className="text-5xl font-extrabold text-blue-400 sm:text-6xl">
            Route Posts
          </h1>
          <p className="mt-4 max-w-xl text-xl text-neutral-200">
            Connect with friends and the world around you on Route Posts.
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
              About Route Academy
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">
              Egypt's Leading IT Training Center Since 2012
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Route Academy is the premier IT training center in Egypt,
              established in 2012. We specialize in delivering high-quality
              training courses in programming, web development, and application
              development. We've identified the unique challenges people may
              face when learning new technology and made efforts to provide
              strategies to overcome them.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3"
                >
                  <p className="text-lg font-bold text-blue-400">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold uppercase text-neutral-300">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
         
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-neutral-800 p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={tabClass("login")}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={tabClass("register")}
            >
              Register
            </button>
          </div>

          
          <div className="mt-6">
            {activeTab === "login" ? <LoginCom /> : <RegisterCom />}
          </div>
        </div>
      </div>
    </section>
  );
}
