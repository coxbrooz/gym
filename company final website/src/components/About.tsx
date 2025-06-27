
export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Imprima Invest Hub</h2>
            <p className="text-lg text-gray-600 mb-6">
              At Imprima Invest Hub, we are dedicated to providing exceptional investment advisory services 
              that help our clients achieve their financial objectives. With years of experience in the 
              financial markets, we offer personalized strategies tailored to each client's unique needs.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our team of expert financial advisors combines deep market knowledge with innovative 
              approaches to deliver superior investment solutions. We believe in building long-term 
              relationships based on trust, transparency, and consistent performance.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">$100M+</div>
                <div className="text-gray-600">Assets Managed</div>
              </div>
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Professional team meeting"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
