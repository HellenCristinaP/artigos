'use server';
import Card from "../../components/artigos";
import type { Artigo } from "../../types/interface";
import slugify from "slugify";

export default async function Artigos() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_API_KEY}`)
        .then(response => response.json());
    console.log(res);

    return (
        <main>
            {res.news.map((news: Artigo) => (
                <Card
                    key={news.id}
                    title={news.title}
                    author={news.author || "Unknown"}
                    description={news.description}
                    image={news.image || null}
                    published={news.published} content={news.content}
                    id={slugify(news.title)}
                />
            ))}
        </main>
    )
}