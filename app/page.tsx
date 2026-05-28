const registrationLink = "https://reg.eda.yandex.ru/?advertisement_campaign=forms_for_agents&user_invite_code=6f6ede3fa9f9488191e2299ef5e62fa1&utm_content=blank";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-100 rounded-full px-4 py-2 text-sm font-medium mb-6">
              🚴 Работа курьером
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Стань курьером и зарабатывай до 200 000 ₽ в месяц
            </h1>

            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Свободный график, еженедельные выплаты и возможность работать рядом с домом.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-gray-100 rounded-3xl p-5">
                <div className="text-3xl mb-2">💰</div>
                <div className="font-bold">До 200 000 ₽</div>
              </div>

              <div className="bg-gray-100 rounded-3xl p-5">
                <div className="text-3xl mb-2">🕒</div>
                <div className="font-bold">Свободный график</div>
              </div>

              <div className="bg-gray-100 rounded-3xl p-5">
                <div className="text-3xl mb-2">⚡</div>
                <div className="font-bold">Быстрый старт</div>
              </div>

              <div className="bg-gray-100 rounded-3xl p-5">
                <div className="text-3xl mb-2">📍</div>
                <div className="font-bold">Работа рядом</div>
              </div>
            </div>

            <a
              href={registrationLink}
              target="_blank"
              className="inline-flex mt-10 bg-yellow-400 hover:bg-yellow-300 transition-all duration-300 text-black font-bold px-8 py-5 rounded-3xl text-lg shadow-xl hover:scale-105"
            >
              Стать курьером
            </a>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-yellow-300 rounded-[40px] rotate-3"></div>

            <img
              src="https://samokat-kazan.ru/wp-content/uploads/2025/10/kurier-1.png"
              alt="Courier"
              className="relative rounded-[40px] shadow-2xl object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-black mb-14">
            Почему выбирают эту работу
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "💸",
                title: "Стабильный доход",
                text: "Регулярные выплаты каждую неделю.",
              },
              {
                icon: "🕒",
                title: "Гибкий график",
                text: "Работай когда удобно именно тебе.",
              },
              {
                icon: "📍",
                title: "Удобные районы",
                text: "Выбирай комфортные зоны доставки.",
              },
              {
                icon: "⚡",
                title: "Быстрое подключение",
                text: "Начни зарабатывать уже через несколько дней.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="text-5xl mb-5">{item.icon}</div>

                <h3 className="text-2xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-yellow-400 rounded-[48px] p-10 lg:p-20 text-center shadow-2xl">
          <h2 className="text-5xl lg:text-7xl font-black leading-tight">
            Начни зарабатывать уже сегодня
          </h2>

          <p className="text-xl mt-6">
            Регистрация занимает всего несколько минут.
          </p>

          <a
            href={registrationLink}
            target="_blank"
            className="inline-flex mt-10 bg-black text-white hover:opacity-90 transition-all duration-300 font-bold px-10 py-5 rounded-3xl text-lg shadow-xl hover:scale-105"
          >
            Стать курьером
          </a>
        </div>
      </section>
    </main>
  );
}