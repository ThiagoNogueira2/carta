import { useEffect, useRef, useState } from "react";

const paragraphs = [
  "É, meu amor, quem diria que o tempo passaria tão rápido? Parece que foi ontem que estávamos começando tudo isso. E é tão bonito parar para pensar que, quando olhamos para trás, conseguimos perceber o quanto essa caminhada foi importante. Quando penso em tudo o que você viveu até aqui, meu coração se enche de orgulho.",
  "Quero que você saiba o quanto admiro sua dedicação, sua leveza e, principalmente, essa paixão tão bonita que você tem por ajudar as pessoas. Espero que a Fisioterapia te proporcione oportunidades incríveis, te leve a lugares que você nem imagina e te permita conquistar tudo aquilo que sonha. Eu amei acompanhar sua trajetória até aqui e amo poder continuar ao seu lado, vendo você crescer e conquistar seus objetivos.",
  "E além de tudo isso, meu momo, sei que chegar até esse momento tão sonhado não foi fácil. Foram dias de cansaço, noites de estudo e como foram, né? Hehe, preocupações, desafios, inseguranças e momentos em que talvez você tenha pensado que não conseguiria. Mas você conseguiu! E hoje está encerrando uma etapa que exigiu tanto de você, não apenas como estudante, mas também como pessoa.",
  "E, amor, queria te falar algo que toca muito meu coração: a vida passa tão rápido que, às vezes, nem percebemos que estamos vivendo momentos que, no futuro, daríamos tudo para reviver. Por isso, espero que você nunca deixe de aproveitar cada instante, valorizar cada conquista e guardar com carinho as pessoas que fizeram parte da sua história.",
  "Hoje termina um capítulo lindo da sua vida, mas tantos outros ainda estão esperando por você. E, se depender de mim, quero estar ao seu lado para viver todos eles.",
  "Sou muito sortudo por ter você na minha vida. Que a vida ainda nos permita viver muitos sonhos, comemorar muitas conquistas e colecionar milhares de momentos juntos.",
  "Você é meu orgulho, Alanna Máximo! Olhar para trás e ver aquela menina do Ensino Médio se tornar essa mulher incrível que você é hoje me enche de orgulho. É muito bonito poder acompanhar tudo isso de pertinho e fazer parte da sua história. Você é, sem dúvidas, meu presente favorito!",
];

const memories = [
  { src: "/album/estudos-03.jpg", caption: "Fisioterapia no coração KK" },
  { src: "/album/estudos-01.jpg", caption: "Foco nos estudos... o biquinho é concentração KKK" },
  { src: "/album/estudos-02.jpg", caption: "Entre cadernos e sorrisos" },
  { src: "/album/pratica-01.jpg", caption: "Aprendendo a cuidar — paciente quietinha é outra história 😂" },
  { src: "/album/pratica-02.jpg", caption: "Cada prática, uma conquista" },
];

export default function App() {
  const videoRef = useRef(null);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [activeMemory, setActiveMemory] = useState(0);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return undefined;

    videoElement.muted = true;
    videoElement.play().catch(() => {
      const retryPlayback = () => {
        videoElement.play().catch(() => {});
      };

      window.addEventListener("touchstart", retryPlayback, { once: true });
      window.addEventListener("click", retryPlayback, { once: true });
    });

    return undefined;
  }, []);

  const changeMemory = (direction) => {
    setActiveMemory((current) => (current + direction + memories.length) % memories.length);
  };

  return (
    <main className="stage">
      <div className="phone">
        <div className="screen">
          <video
            ref={videoRef}
            className="background-video"
            src="/formatura.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
          <div className="video-shade" />

          <div className="safe landing-content">
            <p className="eyebrow landing-eyebrow">Formatura · Fisioterapia</p>
            <div className="hero">
              <h1>
                Alanna
                <br />
                Máximo
              </h1>
              <button className="open-button" onClick={() => setIsLetterOpen(true)}>
                <span aria-hidden="true">✉</span> Abrir sua carta
              </button>
            </div>
          </div>

          {isLetterOpen && (
            <div
              className="letter-backdrop"
              onClick={() => setIsLetterOpen(false)}
              role="presentation"
            >
              <article
                className="letter"
                role="dialog"
                aria-modal="true"
                aria-labelledby="letter-title"
                onClick={(event) => event.stopPropagation()}
              >
                <p className="letter-eyebrow">Para Alanna Máximo</p>
                <h2 id="letter-title">Oii, minha princesa! ❤️</h2>
                <div className="letter-copy">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <section className="memory-album" aria-label="Álbum de lembranças">
                  <div className="album-heading">
                    <span className="album-kicker">✦ Um pedacinho da caminhada ✦</span>
                    <h3>Por trás dessa conquista</h3>
                    <p>As noites, os desafios e cada passo que trouxe você até aqui.</p>
                  </div>

                  <div className="album-stage" aria-live="polite">
                    <div className="polaroid-stack">
                      <div className="polaroid-back polaroid-back-one" aria-hidden="true" />
                      <div className="polaroid-back polaroid-back-two" aria-hidden="true" />
                      <figure className="polaroid" key={memories[activeMemory].src}>
                        <img src={memories[activeMemory].src} alt={memories[activeMemory].caption} />
                        <figcaption>{memories[activeMemory].caption}</figcaption>
                      </figure>
                    </div>
                    <button
                      className="album-arrow album-arrow-previous"
                      type="button"
                      aria-label="Ver lembrança anterior"
                      onClick={() => changeMemory(-1)}
                    >
                      ‹
                    </button>
                    <button
                      className="album-arrow album-arrow-next"
                      type="button"
                      aria-label="Ver próxima lembrança"
                      onClick={() => changeMemory(1)}
                    >
                      ›
                    </button>
                  </div>

                  <div className="album-controls">
                    <span className="album-count">
                      {String(activeMemory + 1).padStart(2, "0")}{" "}
                      <span>/ {String(memories.length).padStart(2, "0")}</span>
                    </span>
                    <div className="album-dots" aria-label="Escolher lembrança">
                      {memories.map((memory, index) => (
                        <button
                          key={memory.src}
                          className={`album-dot${index === activeMemory ? " is-active" : ""}`}
                          type="button"
                          aria-label={`Ver lembrança ${index + 1}`}
                          aria-pressed={index === activeMemory}
                          onClick={() => setActiveMemory(index)}
                        />
                      ))}
                    </div>
                  </div>
                </section>
                <button className="close-button" onClick={() => setIsLetterOpen(false)}>
                  Fechar
                </button>
              </article>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
