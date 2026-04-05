export default function Home() {
  return (
      <main className="min-h-screen px-6 py-16">
        <section className="mx-auto max-w-4xl">
          <p className="text-sm text-gray-500">Portfolio / Blog</p>
          <h1 className="mt-2 text-4xl font-bold">Hi, I’m nano</h1>
          <p className="mt-4 text-lg text-gray-700">
            열심히 일하는 개발자
          </p>

          <div className="mt-10 rounded-2xl border p-6">
            <h2 className="text-2xl font-semibold">Ecommerce Toy Project</h2>
            <p className="mt-2 text-gray-700">
              내 맘대로 이커머스 도메인 쑤셔 넣은 바이브코딩 프로젝트
            </p>
          </div>
        </section>
      </main>
  )
}