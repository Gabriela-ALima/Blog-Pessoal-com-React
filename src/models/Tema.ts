import type Postagem from "./Postagem"

export default interface Tema{
    id: number;
    describle: string;
    postagem?: Postagem[];
}