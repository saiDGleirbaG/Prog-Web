import Image from "next/image";

const entries = [
    {
        image: "/Vocaloid/Vocaloid.png",
        alt: "Vocaloid",
        description: "O VOCALOID é uma tecnologia de síntese vocal desenvolvida pela Yamaha, que permite produzir músicas utilizando vozes sintetizadas digitalmente. Por meio do software, o usuário pode inserir letras, melodias e ajustar características como entonação, intensidade e expressão vocal, possibilitando a criação de músicas sem a necessidade de um cantor humano durante a produção. As vozes são desenvolvidas a partir de gravações de cantores e dubladores reais",
    },
    {
        image: "/Vocaloid/Hatsune_Miku.png",
        alt: "Hatsune Miku",
        description: "Hatsune Miku: Lançada em 2007, Hatsune Miku é a personagem mais popular da Crypton Future Media, reconhecida por seus longos cabelos azul-turquesa e sua voz jovem e energética. Seu nome pode ser traduzido como “o primeiro som do futuro”.",
    },
    {
        image: "/Vocaloid/Kagamine_Rin.png",
        alt: "Kagamine Rin e Len",
        description: "Kagamine Rin: Lançada em 2007, Rin possui uma voz feminina jovem, expressiva e enérgica. Sua aparência é caracterizada pelos cabelos loiros, um grande laço branco e elementos de coloração amarela.",
    },
    {
        image: "/Vocaloid/Kagamine_Len.png",
        alt: "Kagamine Len",
        description: "Kagamine Len: Lançado juntamente com Rin em 2007, Len possui uma voz masculina jovem e versátil. Ambos foram concebidos como imagens espelhadas um do outro, sem uma relação familiar oficialmente definida.",
    },
    {
        image: "/Vocaloid/Megurine_Luka.png",
        alt: "Megurine Luka",
        description: "Megurine Luka: Lançada em 2009, Luka possui uma voz feminina mais madura, suave e elegante. Foi a primeira personagem da Crypton desenvolvida para cantar tanto em japonês quanto em inglês.",
    },
    {
        image: "/Vocaloid/MEIKO.png",
        alt: "MEIKO",
        description: "MEIKO: Lançada em 2004, MEIKO foi a primeira personagem vocal da Crypton comercializada para o VOCALOID. Possui uma voz feminina madura e potente, sendo adequada para diversos estilos musicais.",
    },
    {
        image: "/Vocaloid/KAITO.png",
        alt: "KAITO",
        description: "KAITO: Lançado em 2006, KAITO possui uma voz masculina suave e expressiva. É reconhecido por seus cabelos azuis e seu característico cachecol, sendo o primeiro banco de voz masculino em japonês lançado para o VOCALOID.",
    },
];

export default function VocaloidPage() {
    return (
        <div className="vocaloid-page">
            <h1>Vocaloid</h1>
            <h2>Introdução aos Vocaloids</h2>
            {entries.map(({ image, alt, description }) => (
                <div className="vocaloid-entry" key={image}>
                    <Image src={image} alt={alt} height={200} width={200} />
                    <p>{description}</p>
                </div>
            ))}
        </div>
    );
}