import { ReactNode } from "react";

// Wrapper for page titles with responsive sizing and centered layout.
const Title = ({ children }: { children: ReactNode }) => (
  <h1 className="text-4xl md:text-5xl text-center my-20 font-bold">
    {children}
  </h1>
);

// Wrapper for section subtitles with responsive sizing.
const Subtitle = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h2 id={id} className="text-2xl md:text-3xl mt-10 mb-4">
    {children}
  </h2>
);

// Wrapper for body paragraphs with gray text color.
const Paragraph = ({ children }: { children: ReactNode }) => (
  <p className="text-lg md:text-xl mb-4 text-gray-800">{children}</p>
);

// Wrapper for highlighted text using <mark> for semantic importance.
const HL = ({ children }: { children: ReactNode }) => (
  <mark className="underline underline-offset-4 bg-blue-300/40">
    {children}
  </mark>
);

// About page content describing YouZen's purpose, audience, and origin story.
export default function About() {
  return (
    <section className="m-6">
      {/* Main page title */}
      <Title>Sobre YouZen</Title>

      {/* Section explaining the app's core value proposition */}
      <Subtitle id="what-is-youtzen">O que é YouZen?</Subtitle>

      <Paragraph>
        YouZen é a plataforma perfeita para quem deseja desacelerar a mente,
        obter mais serenidade e encontrar a paz interior.
      </Paragraph>
      <Paragraph>
        Aqui, você encontra diversos recursos para alcançar diferentes
        objetivos, desde acalmar-se com a respiração profunda até se sentir mais
        confiante ao ler mensagens positivas e motivadoras.
      </Paragraph>

      {/* Section defining the target audience */}
      <Subtitle id="who-is-it-for">Para quem o YouZen é indicado?</Subtitle>

      <Paragraph>
        Para todas as pessoas, desde aquelas que estão descobrindo a meditação
        até quem já tem bastante experiência com práticas meditativas,
        independentemente do gênero, idade ou qualquer outra segmentação.
      </Paragraph>
      <Paragraph>
        <strong>Observação:</strong> Pessoas com quadros elevados de ansiedade,
        depressão ou pânico ainda podem utilizar este aplicativo, mas
        recomendamos fortemente buscar ajuda profissional. Afinal de contas, sua
        saúde é o que mais importa.
      </Paragraph>

      {/* Section sharing the personal motivation behind the app */}
      <Subtitle id="why-youtzen">Por que esse app foi criado?</Subtitle>

      <Paragraph>
        Porque eu (Venícius) já passei por dias em que acordava cansado,
        desmotivado, ansioso e até com vontade de largar tudo. Hoje, após
        diversas tentativas para sair desse ciclo, percebo o quão difícil é
        viver assim, especialmente quando não temos apoio emocional.
      </Paragraph>
      <Paragraph>
        Então, veio a ideia de ajudar pessoas como eu no passado. Unii códigos e
        experiências passadas, o que resultou no YouZen. Carrego uma filosofia
        de que <HL>o mundo muda quando começamos mudando a nós mesmos</HL>.
      </Paragraph>
    </section>
  );
}
