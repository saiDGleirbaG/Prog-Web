import Image from "next/image";

const entries = [
    {
        image: "/Genshin/Mochileiro.png",
        alt: "Mochileiro",
        description: "Os Mochileiros são os personagens de raridade cinco estrelas (5★) que fazem parte do banner permanente de Genshin Impact, também conhecido como Invocação do Mochileiro. Diferentemente dos personagens limitados, eles estão disponíveis continuamente e também podem ser obtidos ao perder o sistema de 50/50 nos banners promocionais de personagens. Entre eles estão Diluc, Keqing, Qiqi, Mona, Tighnari, Mizuki, Dehya e Jean, cada um possuindo diferentes elementos, armas, habilidades e funções dentro de uma equipe. Esses personagens também fazem parte da história e das diferentes nações de Teyvat.",
    },
    {
        image: "/Genshin/Dehya.png",
        alt: "Dehya",
        description: "Dehya é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, originária da região desértica de Sumeru. Portadora de uma Visão Pyro, utiliza um espadão como arma e desempenha funções ofensivas e defensivas em uma equipe, sendo capaz de absorver parte do dano recebido por seus aliados. É uma mercenária pertencente ao grupo dos Eremitas, conhecida pelo título de Juba Flamejante. Apesar de sua aparência intimidadora e de sua profissão, Dehya possui uma personalidade gentil, honrada e protetora, demonstrando grande preocupação com os habitantes do deserto e com aqueles que necessitam de sua ajuda.",
    },
    {
        image: "/Genshin/Diluc.png",
        alt: "Diluc",
        description: "Diluc Ragnvindr é um personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Mondstadt. Portador de uma Visão Pyro, utiliza um espadão como arma e desempenha principalmente a função de DPS em uma equipe. É proprietário da Adega do Alvorecer e ex-capitão dos Cavaleiros de Favonius, organização da qual se afastou após a morte de seu pai. Apesar de sua personalidade séria e reservada, Diluc possui um forte senso de justiça, protegendo Mondstadt secretamente durante a noite, sendo conhecido como o Herói da Noite Escura.",
    },
    {
        image: "/Genshin/Jean.png",
        alt: "Jean",
        description: "Jean Gunnhildr é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Mondstadt. Portadora de uma Visão Anemo, utiliza uma espada como arma e desempenha principalmente a função de suporte e cura em uma equipe. É a Grã-Mestre Intendente dos Cavaleiros de Favonius, sendo responsável pela administração e proteção de Mondstadt durante a ausência do Grão-Mestre Varka. Descendente do prestigiado clã Gunnhildr, Jean possui uma personalidade responsável, dedicada e altruísta, frequentemente colocando o bem-estar dos habitantes de Mondstadt acima de suas próprias necessidades.",
    },  
    {
        image: "/Genshin/Keqing1.png",
        alt: "Keqing",
        description: "Keqing é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Liyue. Portadora de uma Visão Electro, utiliza uma espada como arma e desempenha principalmente a função de DPS em uma equipe, destacando-se por sua agilidade e seus ataques elementais. Ocupa o cargo de Yuheng das Sete Estrelas de Liyue, organização responsável pela administração da nação. Keqing possui uma personalidade determinada, trabalhadora e independente, questionando a dependência da humanidade em relação às divindades e defendendo que os próprios seres humanos sejam responsáveis por construir seu futuro.",
    },
    {
        image: "/Genshin/Mizuki.png",
        alt: "Mizuki",
        description: "Yumemizuki Mizuki é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Inazuma. Portadora de uma Visão Anemo, utiliza um catalisador como arma e desempenha funções de suporte e cura, destacando-se pelas reações de Redemoinho. É uma youkai da espécie Baku, criatura sobrenatural capaz de devorar pesadelos, e trabalha como psicóloga, auxiliando seus pacientes a superar dificuldades emocionais. Também é uma das principais acionistas do Balneário Aisa. Mizuki possui uma personalidade gentil, acolhedora e compreensiva, demonstrando grande preocupação com o bem-estar emocional das pessoas ao seu redor.",
    },
    {
        image: "/Genshin/Mona.png",
        alt: "Mona  ",
        description: "Mona Megistus é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, residente na nação de Mondstadt. Portadora de uma Visão Hydro, utiliza um catalisador como arma e desempenha principalmente a função de suporte ofensivo, amplificando o dano causado por seus aliados. É uma astróloga extremamente habilidosa, capaz de interpretar o destino das pessoas por meio da hidromancia. Apesar de seu vasto conhecimento e talento, Mona enfrenta constantes dificuldades financeiras devido aos seus gastos com instrumentos e materiais de pesquisa. Possui uma personalidade orgulhosa, inteligente e determinada, valorizando a honestidade e a precisão de suas previsões astrológicas.",
    },
    {
        image: "/Genshin/Tighnari.png",
        alt: "Tighnari",
        description: "Tighnari é um personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Sumeru. Portador de uma Visão Dendro, utiliza um arco como arma e desempenha principalmente a função de DPS em uma equipe, destacando-se por seus ataques carregados e reações elementais. É um Patrulheiro Florestal da Floresta Avidya, responsável pela preservação da natureza e pela segurança daqueles que transitam pela região. Possui amplo conhecimento sobre botânica e ecologia, além de ser o mentor de Collei. Tighnari apresenta uma personalidade inteligente, responsável e sarcástica, demonstrando pouca tolerância à imprudência, mas grande preocupação com aqueles ao seu redor.",
    },
    {
        image: "/Genshin/Qiqi.png",
        alt: "Qiqi",
        description: "Qiqi é uma personagem de raridade cinco estrelas (5★) de Genshin Impact, pertencente à nação de Liyue. Portadora de uma Visão Cryo, utiliza uma espada como arma e desempenha principalmente a função de cura em uma equipe. É uma zumbi ressuscitada pelos Adepti após sofrer um acidente no passado, trabalhando atualmente como aprendiz e coletora de ervas na Farmácia de Bubu, sob os cuidados de Baizhu. Devido à sua condição, Qiqi possui dificuldades de memória, utilizando um caderno para registrar informações importantes. Apresenta uma personalidade calma, reservada e inocente, demonstrando grande interesse por ervas medicinais e leite de coco.",
    },
    
    
    

];

export default function GenshinPage() {
    return (
        <div className="main-page">
            <h1>Genshin Impact</h1>
            <h2>Introdução aos Personagens</h2>
            {entries.map(({ image, alt, description }) => (
                <div className="page-entry" key={image}>
                    <Image src={image} alt={alt} height={200} width={400} />
                    <p>{description}</p>
                </div>
            ))}
        </div>
    );
}