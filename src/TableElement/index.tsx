type MovieProps = {
    id: number,
    nome: string,
    genero: string,
    imagem: string;
}

export function TableElement(props: MovieProps)
{
    return(
        <tr>
            <td>{props.id}</td>
            <td><img src={props.imagem} alt={`Cartaz do filme: ${props.nome}`}/></td>
            <td>{props.nome}</td>
            <td>{props.genero}</td>
        </tr>
    );
    
}