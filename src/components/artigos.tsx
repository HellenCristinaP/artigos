"use server";
import Image from "next/image";
import type { Artigo } from "../types/interface";
import Link from "next/link";

export default async function Card({title, description, image, published, content, id, author}: Artigo) {
    return (
        <Link href={`/artigos/${id}`} className="text-black">
            <h1>{title}</h1>
            <p>{description}</p>
            {image && <Image src={image} alt={title} width={500} height={300} />}
            <p className="truncate">{content}</p>
            <p>{published}</p>
            <p className="text-sm text-gray-500">By {author}</p>
        </Link>
    )
}