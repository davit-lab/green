import { Search, MessageSquare, CheckCircle2, Briefcase, PlusCircle, TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function HowItWorks() {
  const customerSteps = [
    {
      title: "მოძებნეთ ტექნიკა",
      description: "გამოიყენეთ ჩვენი ფილტრები სასურველი მძიმე ტექნიკის ან სერვისის საპოვნელად თქვენს რეგიონში.",
      icon: Search,
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      title: "შეადარეთ პირობები",
      description: "გაეცანით ტექნიკურ მახასიათებლებს, ფასებს და სხვა მომხმარებლების შეფასებებს.",
      icon: MessageSquare,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "დაუკავშირდით",
      description: "პირდაპირ დაუკავშირდით მომწოდებელს ტელეფონით ან ჩატის საშუალებით დეტალების შესათანხმებლად.",
      icon: CheckCircle2,
      color: "bg-purple-100 text-purple-600"
    }
  ];

  const providerSteps = [
    {
      title: "დარეგისტრირდით",
      description: "შექმენით მომწოდებლის ანგარიში სულ რამდენიმე წუთში და დაადასტურეთ თქვენი პროფილი.",
      icon: Briefcase,
      color: "bg-orange-100 text-orange-600"
    },
    {
      title: "განათავსეთ განცხადება",
      description: "დაამატეთ თქვენი ტექნიკის ფოტოები, აღწერა და ფასები ჩვენს პლატფორმაზე.",
      icon: PlusCircle,
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      title: "მიიღეთ შეკვეთები",
      description: "უპასუხეთ კლიენტების მოთხოვნებს და გაზარდეთ თქვენი ბიზნესის შემოსავალი.",
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 sm:text-5xl"
          >
            როგორ მუშაობს <span className="text-emerald-600">EquipGeo</span>?
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto"
          >
            ჩვენი პლატფორმა ამარტივებს მძიმე ტექნიკის პოვნისა და გაქირავების პროცესს საქართველოში.
          </motion.p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        
        {/* For Customers */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">მომხმარებლებისთვის</h2>
              <p className="text-lg text-slate-600">
                თუ ეძებთ მძიმე ტექნიკას ან სამშენებლო სერვისს, მიჰყევით ამ მარტივ ნაბიჯებს:
              </p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-slate-200 mx-8" />
            <div className="text-emerald-600 font-bold text-sm uppercase tracking-widest">ნაბიჯ-ნაბიჯ</div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {customerSteps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className={`h-16 w-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <step.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
                {index < 2 && (
                  <div className="hidden lg:block absolute top-8 -right-6 text-slate-200">
                    <ArrowRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* For Providers */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">მომწოდებლებისთვის</h2>
              <p className="text-lg text-slate-600">
                გსურთ თქვენი ტექნიკის გაქირავება ან სერვისის შეთავაზება? აი როგორ დავიწყოთ:
              </p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-slate-200 mx-8" />
            <div className="text-indigo-600 font-bold text-sm uppercase tracking-widest">ბიზნესის ზრდა</div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {providerSteps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className={`h-16 w-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <step.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
                {index < 2 && (
                  <div className="hidden lg:block absolute top-8 -right-6 text-slate-200">
                    <ArrowRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/register/provider"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-200 transition-all active:scale-95"
            >
              დაიწყეთ ახლავე
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">გაქვთ დამატებითი კითხვები?</h2>
              <p className="text-slate-400 text-lg mb-8">
                ჩვენი გუნდი მზად არის დაგეხმაროთ ნებისმიერ დროს. გაეცანით ხშირად დასმულ კითხვებს ან დაგვიკავშირდით პირდაპირ.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                  დახმარების ცენტრი
                </button>
                <button className="border border-slate-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                  კონტაქტი
                </button>
              </div>
            </div>
            <div className="grid gap-4">
              {[
                "უფასოა თუ არა განცხადების განთავსება?",
                "როგორ ხდება ტექნიკის დაჯავშნა?",
                "რა გარანტიები არსებობს?",
                "როგორ დავადასტურო ჩემი პროფილი?"
              ].map((q, i) => (
                <div key={i} className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-slate-800 transition-colors">
                  <span className="font-medium text-slate-200">{q}</span>
                  <ArrowRight size={18} className="text-slate-500 group-hover:text-emerald-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        </section>
      </div>
    </div>
  );
}
