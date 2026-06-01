"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, CalendarCheck, ShieldCheck, Sparkles, Star, TrendingUp, Users, Wallet } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="none"
        cardStyle="layered-gradient"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Início",
          id: "#hero",
        },
        {
          name: "Sobre",
          id: "#about",
        },
        {
          name: "Diferenciais",
          id: "#features",
        },
        {
          name: "Modalidades",
          id: "#products",
        },
        {
          name: "Galeria",
          id: "#gallery",
        },
        {
          name: "Depoimentos",
          id: "#testimonials",
        },
        {
          name: "Planos",
          id: "#pricing",
        },
        {
          name: "Contato",
          id: "#contact",
        },
      ]}
      brandName="TimeFitness"
      button={{
        text: "Agendar Aula Experimental",
        href: "#contact",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="TimeFitness"
      description="Treinos personalizados, equipamentos modernos e acompanhamento profissional para você alcançar seus objetivos."
      buttons={[
        {
          text: "Começar Agora",
          href: "#pricing",
        },
        {
          text: "Agendar Aula Experimental",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/group-women-working-out-together-gym_23-2148430227.jpg?_wi=1",
          imageAlt: "Pessoas treinando intensamente na academia moderna",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-helping-man-gym_23-2149740152.jpg?_wi=1",
          imageAlt: "Personal trainer ajudando cliente em treino",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-woman-working-out_23-2148801853.jpg?_wi=1",
          imageAlt: "Grupo fazendo exercícios funcionais em academia",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/training-items-athletics_23-2151077752.jpg?_wi=1",
          imageAlt: "Vista ampla de equipamentos modernos da academia",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/morning-set-pullups-exercise-park_23-2148284770.jpg?_wi=1",
          imageAlt: "Mulher correndo na esteira com foco",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/interior-view-gym_1048-9960.jpg?_wi=1",
          imageAlt: "Casal treinando junto com sorrisos",
        },
      ]}
      autoplayDelay={5000}
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Quem Somos",
        },
      ]}
      buttons={[
        {
          text: "Saiba Mais",
          href: "#features",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Atendimento Personalizado",
          description: "Cada aluno recebe atenção individualizada, com programas de treino adaptados às suas necessidades e objetivos.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-helping-fit-man-gym_23-2149740138.jpg",
            imageAlt: "Personal trainer auxiliando um aluno",
          },
          items: [
            {
              icon: Users,
              text: "Foco no aluno",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/group-women-working-out-together-gym_23-2148430227.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Ambiente Seguro",
          description: "Um espaço monitorado e higienizado, onde você pode treinar com tranquilidade e confiança.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/metro-station-warning-sign-closeup_23-2148242280.jpg",
            imageAlt: "Ambiente de academia limpo e seguro",
          },
          items: [
            {
              icon: ShieldCheck,
              text: "Segurança total",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-helping-man-gym_23-2149740152.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Equipamentos de Última Geração",
          description: "Dispomos dos mais modernos aparelhos para garantir a eficácia e segurança dos seus treinos.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/still-life-gym-equipment_23-2148197732.jpg",
            imageAlt: "Equipamentos de musculação modernos",
          },
          items: [
            {
              icon: Dumbbell,
              text: "Tecnologia avançada",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-woman-working-out_23-2148801853.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Treinadores Capacitados",
          description: "Nossa equipe é formada por profissionais experientes e qualificados, prontos para guiar você ao sucesso.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-woman-pink-top-standing-with-coach_1157-32123.jpg",
            imageAlt: "Treinador profissional com um sorriso",
          },
          items: [
            {
              icon: Award,
              text: "Experiência garantida",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/training-items-athletics_23-2151077752.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Avaliação Física Completa",
          description: "Realizamos avaliações detalhadas para criar um plano de treino que se encaixe perfeitamente em sua condição atual.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-sports-people-training-morning-gym_1157-32134.jpg",
            imageAlt: "Profissional realizando avaliação física",
          },
          items: [
            {
              icon: HeartPulse,
              text: "Plano sob medida",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/morning-set-pullups-exercise-park_23-2148284770.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Treinos para Todos os Níveis",
          description: "Seja você iniciante ou avançado, temos programas e acompanhamento para cada etapa do seu desenvolvimento.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/two-smiling-diverse-young-woman-athletic-workout-clothes-are-doing-plank-exercise-working-out-together-city-square_158595-8056.jpg",
            imageAlt: "Pessoas de diferentes níveis treinando juntas",
          },
          items: [
            {
              icon: TrendingUp,
              text: "Evolução contínua",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/interior-view-gym_1048-9960.jpg?_wi=2",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Horários Flexíveis",
          description: "Adequamos a sua rotina aos nossos horários, para que você nunca perca um treino e mantenha a consistência.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-female-stretching-gym_23-2148419915.jpg",
            imageAlt: "Relógio mostrando horários flexíveis de academia",
          },
          items: [
            {
              icon: CalendarCheck,
              text: "Adapte à sua vida",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-gym-equipment_23-2148197736.jpg",
          imageAlt: "personal trainer assisting client",
        },
        {
          title: "Excelente Custo-Benefício",
          description: "Invista na sua saúde com planos acessíveis que oferecem o melhor em estrutura, atendimento e resultados.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-woman-training-gym_23-2147915527.jpg",
            imageAlt: "Pessoa segurando moedas, conceito de economia",
          },
          items: [
            {
              icon: Wallet,
              text: "Valor que compensa",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-working-out-gym-training-lifting-weights_657883-640.jpg?_wi=1",
          imageAlt: "personal trainer assisting client",
        },
      ]}
      title="Nossos Diferenciais"
      description="Descubra o que torna a Academia TimeFitness a sua melhor escolha para saúde, condicionamento físico e bem-estar. Priorizamos a sua jornada com o que há de melhor no mercado."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "musculacao",
          name: "Musculação",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-working-out-gym-training-lifting-weights_657883-640.jpg?_wi=2",
          imageAlt: "Homem musculoso levantando pesos",
        },
        {
          id: "treino-funcional",
          name: "Treino Funcional",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/athlete-working-out-with-kettlebell_23-2149358160.jpg",
          imageAlt: "Mulher treinando com cordas navais",
        },
        {
          id: "emagrecimento",
          name: "Emagrecimento",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/fitness-girl-using-elliptical-trainer_23-2148017428.jpg",
          imageAlt: "Mulher sorrindo na esteira",
        },
        {
          id: "hipertrofia",
          name: "Hipertrofia",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/sportive-guy-training-with-kettlebell_1153-6282.jpg",
          imageAlt: "Homem fazendo supino",
        },
        {
          id: "condicionamento-fisico",
          name: "Condicionamento Físico",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-stretching-her-legs_23-2149049774.jpg",
          imageAlt: "Atleta saltando em caixa",
        },
        {
          id: "personal-trainer",
          name: "Personal Trainer",
          price: "Confira planos",
          imageSrc: "http://img.b2bpic.net/free-photo/workout-program-trainer-client-showing-clipboard_23-2148795231.jpg",
          imageAlt: "Personal trainer e cliente em sessão",
        },
      ]}
      title="Nossas Modalidades"
      description="Explore as diversas opções de treino que a Academia TimeFitness oferece para você alcançar seus objetivos de forma eficaz e prazerosa."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "galeria-1",
          name: "Equipamentos de Ponta",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/weight-training-equipment-modern-gym-indoors-close-up-image-dumbells-stand-gym-equipment_613910-17524.jpg",
          imageAlt: "Equipamentos de musculação de última geração",
        },
        {
          id: "galeria-2",
          name: "Área de Treino Funcional",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/crossfit-rack-gym_23-2147687850.jpg",
          imageAlt: "Área espaçosa para treino funcional",
        },
        {
          id: "galeria-3",
          name: "Alunos em Ação (1)",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-young-handsome-sporty-boy-wearing-headband-wristbands-headphones-neck-with-dental-braces-looking-camera-raising-dumbbells-isolated-crimson-background_141793-76910.jpg",
          imageAlt: "Alunos treinando com foco e dedicação",
        },
        {
          id: "galeria-4",
          name: "Alunos em Ação (2)",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-carrying-yoga-mat_23-2147802565.jpg",
          imageAlt: "Grupo de alunos em aula de fitness",
        },
        {
          id: "galeria-5",
          name: "Interior da Academia (1)",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-barre-group-class_23-2150340838.jpg",
          imageAlt: "Vista interna da academia, limpa e organizada",
        },
        {
          id: "galeria-6",
          name: "Interior da Academia (2)",
          price: "Explore",
          imageSrc: "http://img.b2bpic.net/free-photo/view-empty-football-locker-room_23-2150885821.jpg",
          imageAlt: "Área de vestiários moderna e higienizada",
        },
      ]}
      title="Nossa Galeria"
      description="Conheça o ambiente moderno e inspirador da Academia TimeFitness através de nossa galeria de fotos, projetada para o seu bem-estar."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Mariana Silva",
          imageSrc: "http://img.b2bpic.net/free-photo/domestic-training-with-weights-positive-black-lady-doing-exercises-with-dumbbells-strengthening-her-body-home-smiling-young-female-working-her-biceps-muscles-staying-healthy_657921-1604.jpg",
          imageAlt: "Foto de perfil de Mariana Silva",
        },
        {
          id: "2",
          name: "João Pereira",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-enjoying-her-vacation-beach_53876-105540.jpg",
          imageAlt: "Foto de perfil de João Pereira",
        },
        {
          id: "3",
          name: "Carla Santos",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-girl-learning-boxing_23-2150399983.jpg",
          imageAlt: "Foto de perfil de Carla Santos",
        },
        {
          id: "4",
          name: "Ricardo Costa",
          imageSrc: "http://img.b2bpic.net/free-photo/waistup-shot-optimistic-supportive-goodlooking-caucasian-female-white-tshirt-cheering_1258-139706.jpg",
          imageAlt: "Foto de perfil de Ricardo Costa",
        },
        {
          id: "5",
          name: "Beatriz Lima",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-fitness-woman-earphones_171337-13386.jpg",
          imageAlt: "Foto de perfil de Beatriz Lima",
        },
      ]}
      cardTitle="Veja o que nossos alunos transformados têm a dizer sobre a Academia TimeFitness. Suas histórias são a nossa maior motivação!"
      cardTag="Histórias Reais de Sucesso"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      carouselMode="buttons"
      plans={[
        {
          id: "mensal",
          badge: "Flexível",
          badgeIcon: Sparkles,
          price: "R$129/mês",
          name: "Plano Mensal",
          buttons: [
            {
              text: "Escolher Mensal",
              href: "#contact",
            },
          ],
          features: [
            "Acesso total à musculação",
            "Avaliação física inicial",
            "Suporte profissional de instrutores",
            "Acesso às aulas em grupo (exceto Personal)",
            "Flexibilidade de cancelamento",
          ],
        },
        {
          id: "trimestral",
          badge: "Popular",
          badgeIcon: Star,
          price: "R$119/mês",
          name: "Plano Trimestral",
          buttons: [
            {
              text: "Escolher Trimestral",
              href: "#contact",
            },
          ],
          features: [
            "Tudo do Plano Mensal",
            "1 sessão de Personal Trainer gratuita",
            "Acompanhamento nutricional básico",
            "Desconto em produtos da loja",
            "Compromisso de 3 meses",
          ],
        },
        {
          id: "anual",
          badge: "Mais Recomendado",
          badgeIcon: Award,
          price: "R$99/mês",
          name: "Plano Anual",
          buttons: [
            {
              text: "Escolher Anual",
              href: "#contact",
            },
          ],
          features: [
            "Tudo do Plano Trimestral",
            "2 sessões de Personal Trainer gratuitas",
            "Avaliação física completa trimestral",
            "Acesso prioritário a eventos exclusivos",
            "Maior economia anual",
          ],
        },
      ]}
      title="Nossos Planos"
      description="Escolha o plano ideal para você e comece sua jornada de transformação na Academia TimeFitness com a melhor relação custo-benefício."
    />
  </div>

  <div id="location" data-section="location">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Onde Estamos",
        },
      ]}
    />
  </div>

  <div id="contact-cta" data-section="contact-cta">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Primeiro Passo"
      title="Está Pronto Para Mudar Sua Vida?"
      description="Dê o primeiro passo hoje mesmo e descubra como a Academia TimeFitness pode ajudar você a alcançar seus objetivos de saúde e bem-estar. Não espere mais, sua nova versão começa aqui!"
      buttons={[
        {
          text: "Quero Fazer Minha Aula Experimental",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Início",
              href: "#hero",
            },
            {
              label: "Sobre Nós",
              href: "#about",
            },
            {
              label: "Diferenciais",
              href: "#features",
            },
          ],
        },
        {
          items: [
            {
              label: "Modalidades",
              href: "#products",
            },
            {
              label: "Planos",
              href: "#pricing",
            },
            {
              label: "Galeria",
              href: "#gallery",
            },
          ],
        },
        {
          items: [
            {
              label: "Contato",
              href: "#contact",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/XXXXXXXXXXX",
            },
            {
              label: "Localização",
              href: "#location",
            },
          ],
        },
        {
          items: [
            {
              label: "Política de Privacidade",
              href: "#",
            },
            {
              label: "Termos de Uso",
              href: "#",
            },
            {
              label: "Trabalhe Conosco",
              href: "#",
            },
          ],
        },
      ]}
      logoText="TimeFitness"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
