import type { Artigo } from "../../../types/interface";
import Image from "next/image";
import slugify from "slugify";

export default async function ArtigoPage({ params }: { params: Promise<{ slug: string }> }) {
    const paramsData = await params;
    const res = await fetch(`
        ${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_API_KEY}`)
        .then(response => response.json());

    const artigo = res.news.find((item: Artigo) => slugify(item.title) === paramsData.slug);

    return (
        <main>
            <h1>{artigo?.title}</h1>
            <p>{artigo?.description}</p>
            {artigo?.image && <Image src={artigo.image} alt={artigo.title} width={600} height={400} />}
            <p>{artigo?.content}</p>
            <p>{artigo?.published}</p>
            <p className="text-sm text-gray-500">By {artigo?.author}</p>
        </main>
    )
}