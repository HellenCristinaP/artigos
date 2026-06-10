'use server';
import Card from "../../components/artigos";
import type { Artigo } from "../../types/interface";
import slugify from "slugify";

export default async function Artigos() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_API_KEY}`)
        .then(response => response.json());

    return (
        <main>
            {res.news.map((artigo: Artigo) => (
                <Card
                    key={artigo.id}
                    title={artigo.title}
                    author={artigo.author || "Unknown"}
                    description={artigo.description}
                    image={artigo.image || null}
                    published={artigo.published} content={artigo.content}
                    id={slugify(artigo.title)}
                />
            ))}
        </main>
    )
}