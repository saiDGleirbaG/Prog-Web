import Image from "next/image";

const entries = [
    {
        image: "/Vocaloid/Vocaloid.png",
        alt: "Vocaloid",
        description: "O VOCALOID é uma tecnologia de síntese vocal desenvolvida pela Yamaha, que permite produzir músicas utilizando vozes sintetizadas digitalmente. Por meio do software, o usuário pode inserir letras, melodias e ajustar características como entonação, intensidade, pronúncia e expressão vocal, possibilitando a criação de músicas sem a necessidade de um cantor humano durante a produção. As vozes são desenvolvidas a partir de gravações de cantores e dubladores reais, formando bancos de voz digitais. Além de ser uma ferramenta de produção musical, o VOCALOID tornou-se um fenômeno cultural, popularizando diversos cantores virtuais e incentivando a criação de músicas, ilustrações, animações e apresentações musicais ao redor do mundo.",
    },
    {
        image: "/Vocaloid/Hatsune_Miku.png",
        alt: "Hatsune Miku",
        description: "Hatsune Miku, lançada em 2007 pela Crypton Future Media, é a personagem mais popular associada à tecnologia VOCALOID, reconhecida por seus longos cabelos azul-turquesa, seu traje futurista e sua voz jovem e energética. Seu banco de voz foi desenvolvido a partir de gravações da dubladora japonesa Saki Fujita, e seu nome pode ser traduzido como “o primeiro som do futuro”. Diferentemente dos cantores convencionais, Miku não possui uma personalidade ou história oficialmente definida, permitindo que artistas desenvolvam suas próprias interpretações da personagem. Com sua crescente popularidade, tornou-se um ícone da cultura digital japonesa, protagonizando jogos, campanhas publicitárias e apresentações musicais ao redor do mundo.",
    },
    {
        image: "/Vocaloid/Kagamine_Rin.png",
        alt: "Kagamine Rin e Len",
        description: "Kagamine Rin, lançada em 2007 pela Crypton Future Media, é uma cantora virtual associada à tecnologia VOCALOID, reconhecida por seus cabelos loiros, um grande laço branco e elementos de coloração amarela em seu traje. Seu banco de voz foi desenvolvido a partir de gravações da dubladora japonesa Asami Shimoda, apresentando uma voz feminina jovem, expressiva e energética. Foi lançada juntamente com Kagamine Len, sendo ambos concebidos como imagens espelhadas um do outro, sem uma relação familiar oficialmente definida. Assim como Hatsune Miku, Rin não possui uma história ou personalidade estabelecida, permitindo que diferentes produtores musicais e artistas desenvolvam suas próprias interpretações da personagem.",
    },
    {
        image: "/Vocaloid/Kagamine_Len.png",
        alt: "Kagamine Len",
        description: "Kagamine Len, lançado em 2007 pela Crypton Future Media, é um cantor virtual associado à tecnologia VOCALOID, reconhecido por seus cabelos loiros presos em um pequeno rabo de cavalo e seu traje com elementos de coloração amarela. Seu banco de voz foi desenvolvido a partir de gravações da dubladora japonesa Asami Shimoda, apresentando uma voz masculina jovem, expressiva e versátil. Foi lançado juntamente com Kagamine Rin, sendo ambos concebidos como imagens espelhadas um do outro, sem uma relação familiar oficialmente definida. Len destaca-se por sua adaptação a diferentes estilos musicais, sendo frequentemente utilizado em composições individuais e duetos com Rin, além de possuir diversas interpretações desenvolvidas pela comunidade.",
    },
    {
        image: "/Vocaloid/Megurine_Luka.png",
        alt: "Megurine Luka",
        description: "Megurine Luka, lançada em 2009 pela Crypton Future Media, é uma cantora virtual associada à tecnologia VOCALOID, reconhecida por seus longos cabelos rosados e seu traje elegante com detalhes dourados. Seu banco de voz foi desenvolvido a partir de gravações da dubladora japonesa Yū Asakawa, apresentando uma voz feminina madura, suave e expressiva. Foi a primeira personagem da Crypton desenvolvida para cantar tanto em japonês quanto em inglês, ampliando as possibilidades de produção musical. Seu nome está relacionado à ideia de sons que percorrem e conectam diferentes lugares. Luka destaca-se por sua versatilidade vocal, sendo utilizada em diversos gêneros musicais, como pop, jazz, rock e música eletrônica.",
    },
    {
        image: "/Vocaloid/MEIKO.png",
        alt: "MEIKO",
        description: "MEIKO, lançada em 2004 pela Crypton Future Media, é uma cantora virtual associada à tecnologia VOCALOID, reconhecida por seus cabelos castanhos curtos e seu característico traje vermelho. Seu banco de voz foi desenvolvido a partir de gravações da cantora japonesa Meiko Haigō, apresentando uma voz feminina madura, potente e expressiva. Foi o primeiro banco de voz em japonês comercializado para o VOCALOID, antecedendo personagens como Hatsune Miku e Kagamine Rin. Sua versatilidade vocal permite que seja utilizada em diversos gêneros musicais, como pop, rock, jazz e música eletrônica. MEIKO desempenhou um papel importante na popularização da síntese vocal japonesa, contribuindo para o desenvolvimento dos cantores virtuais.",
    },
    {
        image: "/Vocaloid/KAITO.png",
        alt: "KAITO",
        description: "KAITO, lançado em 2006 pela Crypton Future Media, é um cantor virtual associado à tecnologia VOCALOID, reconhecido por seus cabelos azuis, seu traje branco e seu característico cachecol azul. Seu banco de voz foi desenvolvido a partir de gravações do cantor japonês Naoto Fūga, apresentando uma voz masculina madura, suave e expressiva. Foi o primeiro banco de voz masculino em japonês comercializado para o VOCALOID, sendo posteriormente atualizado com a capacidade de cantar em inglês. Sua versatilidade vocal permite que seja utilizado em diferentes gêneros musicais, como pop, baladas e música clássica. Entre os fãs, KAITO também é popularmente associado a sorvetes, característica estabelecida pela própria comunidade.",
    },
];

export default function VocaloidPage() {
    return (
        <div className="main-page">
            <h1>Vocaloid</h1>
            <h2>Introdução aos Vocaloids</h2>
            {entries.map(({ image, alt, description }) => (
                <div className="page-entry" key={image}>
                    <Image src={image} alt={alt} height={200} width={400} />
                    <p>{description}</p>
                </div>
            ))}
        </div>
    );
}