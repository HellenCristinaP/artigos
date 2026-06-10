import type { Artigo } from "../../../types/interface";
import Image from "next/image";
import slugify from "slugify";
import { Metadata } from "next";

async function fetchArtigo(slug: string): Promise<Artigo | null> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_API_KEY}`);
        
        const data = await res.json();
        return data.news.find((item: Artigo) => slugify(item.title) === slug) || null;
    } catch (error) {
        console.error("Error fetching artigo:", error);
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const artigo = await fetchArtigo(slug);

    return {
        title: artigo?.title || "Artigo",
        description: artigo?.description || "Detalhes do artigo",
    };
};

export default async function ArtigoPage({ params }: { params: Promise<{ slug: string }> }) {
    const paramsData = await params;
    const artigo = await fetchArtigo(paramsData.slug);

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