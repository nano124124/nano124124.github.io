export default function Home() {
  return (
      <main className="min-h-screen px-6 py-16">
        <section className="mx-auto max-w-4xl">
          <p className="text-sm text-gray-500">Portfolio / Blog</p>
          <h1 className="mt-2 text-4xl font-bold">Hi, I’m nano</h1>
          <p className="mt-4 text-lg text-gray-700">
            열심히 일하는 개발자
          </p>

          <div className="mt-10">
            <h2 className="text-2xl font-semibold">Featured Project</h2>
            <div className="mt-4 rounded-2xl border p-6">
              <h3 className="text-xl font-bold">Ecommerce Toy Project</h3>
              <p className="mt-2 text-gray-700">
                이커머스 도메인 지식을 아는대로 꾸겨넣은 나만의 바이브 코딩 쇼핑몰
              </p>
            </div>
          </div>
        </section>
      </main>
  )
}