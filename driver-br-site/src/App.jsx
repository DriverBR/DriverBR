import React, { useState, useEffect } from 'react';
import { Car, CheckCircle, Shield, Clock, Star, FileText, Settings, Users, DollarSign } from 'lucide-react';
import './App.css';
import capaImage from './assets/capa.jpg';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        } else if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        } else if (prevTime.hours > 0) {
          return { hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const buyNowUrl = "https://pay.hotmart.com/I101144473K";

  const benefits = [
    {
      icon: <Shield className="benefit-icon" />,
      text: "Passo a passo para evitar golpes e armadilhas no mercado de usados"
    },
    {
      icon: <Settings className="benefit-icon" />,
      text: "Como analisar um carro mesmo sem ser mecânico"
    },
    {
      icon: <FileText className="benefit-icon" />,
      text: "Consultas e pesquisa de histórico para escolher o carro certo"
    },
    {
      icon: <DollarSign className="benefit-icon" />,
      text: "Técnicas para negociar e pagar menos"
    },
    {
      icon: <CheckCircle className="benefit-icon" />,
      text: "Checklist exclusivo em PDF para levar junto na hora da compra"
    }
  ];

  const testimonials = [
    {
      name: "Carlos Silva",
      text: "Segui o guia e consegui economizar R$ 8 mil na compra do meu carro. Recomendo demais!",
      rating: 5
    },
    {
      name: "Maria Santos",
      text: "Aprendi a avaliar um carro antes de fechar negócio. Conteúdo prático e objetivo.",
      rating: 5
    },
    {
      name: "João Oliveira",
      text: "O checklist me salvou de comprar um carro com problemas sérios. Valeu cada centavo!",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "Quando vou receber o e-book?",
      answer: "Assim que a compra for confirmada, o acesso é imediato."
    },
    {
      question: "Preciso ter experiência com carros?",
      answer: "Não! O guia é para iniciantes, com linguagem simples."
    },
    {
      question: "Posso ler no celular?",
      answer: "Sim, o e-book é digital e funciona em qualquer dispositivo."
    }
  ];

  return (
    <div className="min-h-screen gradient-bg text-white">
      {/* Hero Section */}
      <section className="section-padding text-center">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Aprenda a Comprar Carros Usados e Economize Muito!
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Do canal Driver BR, agora em formato de guia completo. Evite golpes, faça um negócio seguro e compre o carro certo.
              </p>
              
              <div className="mb-8">
                <span className="price-old mr-4">R$97</span>
                <span className="price-new">R$47</span>
                <p className="text-lg mt-2 text-yellow-300">
                  (Somente enquanto durar a promoção!)
                </p>
              </div>
              
              <a href={buyNowUrl} className="btn-primary mb-8 inline-block">
                COMPRE AGORA
              </a>
            </div>
            
            <div className="order-1 md:order-2">
              <img 
                src={capaImage} 
                alt="Capa do e-book Driver BR" 
                className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="section-padding bg-black bg-opacity-30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl mb-4">
            Promoção válida apenas até o fim da contagem regressiva abaixo:
          </p>
          <div className="countdown-timer max-w-md mx-auto">
            <div className="flex justify-center space-x-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-sm text-gray-300">Horas</div>
              </div>
              <div className="text-3xl font-bold text-white">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-sm text-gray-300">Minutos</div>
              </div>
              <div className="text-3xl font-bold text-white">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-sm text-gray-300">Segundos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            O que você vai aprender:
          </h2>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-white bg-opacity-5">
                <div className="flex-shrink-0">
                  {benefit.icon}
                </div>
                <p className="text-lg">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="section-padding bg-black bg-opacity-30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="countdown-timer">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              BÔNUS EXCLUSIVO
            </h3>
            <p className="text-xl mb-6">
              Checklist em PDF para imprimir e usar na avaliação do carro.
            </p>
            <div className="flex items-center justify-center space-x-2 mb-6">
              <FileText className="w-8 h-8 text-white" />
              <span className="text-lg">Material complementar indispensável</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Author Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Quem está por trás do e-book?
          </h2>
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Car className="w-8 h-8 text-red-500" />
            <span className="text-2xl font-bold">Driver BR</span>
          </div>
          <p className="text-xl leading-relaxed">
            O canal Driver BR é conhecido por seus vídeos no YouTube, ajudando milhares de pessoas a entender e comprar carros usados com segurança. Agora, todo esse conhecimento está reunido em um guia completo e prático.
          </p>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="section-padding bg-black bg-opacity-30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="guarantee-seal max-w-md mx-auto">
            <Shield className="w-16 h-16 mx-auto mb-4 text-blue-400" />
            <h3 className="text-2xl font-bold mb-4">Garantia de 7 dias</h3>
            <p className="text-lg">
              Se você não gostar do conteúdo, pode pedir reembolso sem burocracia.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            O que nossos clientes dizem:
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-lg mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-black bg-opacity-30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Perguntas Frequentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                <p className="text-lg text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Não perca esta oportunidade!
          </h2>
          
          <div className="mb-8">
            <span className="price-old mr-4">R$97</span>
            <span className="price-new">R$47</span>
            <p className="text-lg mt-2 text-yellow-300">
              (Oferta por tempo limitado!)
            </p>
          </div>
          
          <div className="countdown-timer max-w-md mx-auto mb-8">
            <div className="flex justify-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-xs text-gray-300">Horas</div>
              </div>
              <div className="text-2xl font-bold text-white">:</div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-xs text-gray-300">Minutos</div>
              </div>
              <div className="text-2xl font-bold text-white">:</div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-xs text-gray-300">Segundos</div>
              </div>
            </div>
          </div>
          
          <a href={buyNowUrl} className="btn-primary text-2xl px-8 py-4">
            COMPRE AGORA
          </a>
          
          <p className="mt-6 text-lg text-gray-300">
            Evite golpes, faça um negócio seguro e compre o carro certo!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 py-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Car className="w-6 h-6 text-red-500" />
            <span className="text-xl font-bold">Driver BR</span>
          </div>
          <p className="text-gray-400">
            © 2024 Driver BR. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

