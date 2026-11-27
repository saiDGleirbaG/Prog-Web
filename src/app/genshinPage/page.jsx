import Image from "next/image";

const entries = [
    {
        image: "/Vocaloid.png",
        alt: "Vocaloid",
        description: "O VOCALOID é uma tecnologia de síntese vocal desenvolvida pela Yamaha, que permite produzir músicas utilizando vozes sintetizadas digitalmente. Por meio do software, o usuário pode inserir letras, melodias e ajustar características como entonação, intensidade e expressão vocal, possibilitando a criação de músicas sem a necessidade de um cantor humano durante a produção. As vozes são desenvolvidas a partir de gravações de cantores e dubladores reais",
    },
];

export default function VocaloidPage() {
    return (
        <div className="vocaloid-page">
            <h1>Genshin Impact</h1>
            <h2>Introdução aos Personagens</h2>
            {entries.map(({ image, alt, description }) => (
                <div className="vocaloid-entry" key={image}>
                    <Image src={image} alt={alt} height={200} width={200} />
                    <p>{description}</p>
                </div>
            ))}
        </div>
    );
}