import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Diferenciais from './components/Diferenciais';
import Servicos from './components/Servicos';
import Sobre from './components/Sobre';
import Depoimentos from './components/Depoimentos';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <Diferenciais />
      <div id="servicos">
        <Servicos />
      </div>
      <div id="sobre">
        <Sobre />
      </div>
      <div id="depoimentos">
        <Depoimentos />
      </div>
      <div id="blog">
        <Blog />
      </div>
      <FAQ />
      <div id="contato">
        <CTAFinal />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
