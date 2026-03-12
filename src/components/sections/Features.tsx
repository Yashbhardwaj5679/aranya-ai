export default function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="container-main text-center">
        <h2 className="text-3xl font-semibold mb-10">Features</h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-2">Plant Recognition</h3>
            <p className="text-gray-400">
              AI vision model detects medicinal plants from images.
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold mb-2">Cultivation Advice</h3>
            <p className="text-gray-400">
              Region-aware recommendations for plant growth.
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold mb-2">Scientific Insight</h3>
            <p className="text-gray-400">
              Explainable AI describing plant characteristics.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}