const { response } = require('express')
const { db } = require('../config/db-conection')
//autor
const getautor = async (req, res) => {
    const response = await db.any('Select * from autor;')
    res.json(response)
}

const getautoComentario = async (req, res) => {
    const response = await db.any(`SELECT
a.aut_usuario AS Usuario,
a.aut_nombre AS Nombre,
p.pub_titulo AS Titulo,
p.pub_descripcion AS Descripcion
From autor a
JOIN publicacion p ON a.aut_id=p.aut_id
Order by a.aut_id;
`)
    res.json(response)
}

//Categoria
const getcategoria = async (req, res) => {
    const response = await db.any('Select * from categoria;')
    res.json(response)
}

//Comentario
const getcometario = async (req, res) => {
    const response = await db.any('Select * from comentario;')
    res.json(response)
}

const createcomentario = async (req, res) => {
    const { pub_id, aut_id, com_descripcion } = req.query;
    try {
        const response = await db.one(`INSERT INTO comentario (pub_id,aut_id,com_descripcion) VALUES ($1,$2,$3) RETURNING *;`, [pub_id, aut_id, com_descripcion])
        res.json(response);
    } catch (error) {
        res.json({ error });
    }
}

const upadtecomentario = async (req, res) => {
    const { com_id, com_descripcion } = req.query
    try {
        const response = await db.any(`UPDATE comentario
            Set com_descripcion=$2
            Where com_id=$1 Returning*;`, [com_id, com_descripcion])
        res.json({
            message: "El comentario se actualizo con exito",
            body: response

        })
    }
    catch (error) {
        res.json({
            Message: 'Error al actualizar comentario!!',
            body: {
                blog: { error }
            }
        });
    }

}

const deletecomentario = async (req, res) => {
    const { com_id } = req.query
    try {
        const response = await db.any(`DELETE FROM comentario where com_id=$1 RETURNING*;`, [com_id])
        res.json({
            message: "El comentario se borro correctamente",
            body: response
        })
    }
    catch (error) {
        res.json({
            Message: "Error al borrar el comentario",
            body: {
                blog: { error }
            }
        });
    }
}

const getPubliComentario = async (req, res) => {
    const response = await db.any(`SELECT
p.pub_id AS codigoPublicacion,
p.pub_titulo AS TitlodePublicacion,
u.aut_usuario AS Usuario,
c.com_descripcion AS Comentario
From publicacion p
JOIN comentario c ON p.pub_id=c.pub_id
JOIN autor u ON c.aut_id=u.aut_id
ORDER By p.pub_id;`)
    res.json(response)
}

//Publicacion
const getpublicacion = async (req, res) => {
    const response = await db.any('Select * from publicacion;')
    res.json(response)
}

const getPublicacionyId = async (req, res) => {
    const pub_id = req.params.id
    const response = await db.any(`SELECT 
p.pub_id AS Id_Publicacion,
p.pub_titulo AS Titulo_Publicacion,
a.aut_usuario AS Usuario,
c.com_descripcion AS descipcion
from publicacion p
JOIN comentario c ON p.pub_id=c.pub_id
JOIN autor a ON p.aut_id=a.aut_id
Where p.pub_id=$1::int;`, [pub_id])
    res.json(response)
}

//Reaccion
const getreaccion = async (req, res) => {
    const response = await db.any('Select * from reaccion;')
    res.json(response)
}

/*
Consulta publicaciones, y su número de comentarios.
Campos: Título Publicación, Número de Comentarios.
*/

const getpublicaciones=async(req,res)=>{
    try{
        const response=await db.any(`
            SELECT 
                p.pub_id AS Id_Publicacion,
                p.pub_titulo AS titulo_Publicacion,
                COUNT(c.com_id) as numero_de_comentarios
            from publicacion p
            left join comentario c ON c.pub_id=p.pub_id
            group by p.pub_id,p.pub_titulo
            order by p.pub_id;
            `,
            []
        );
        res.json(response);
    }
    catch(error){
        console.error("Error en ejercicio 7 :", error);
        res.status(500).json({error:"Error interno del servidor"});
    }
}
/*
Consulta publicación, comentarios, y el número de likes por comentario.
Campos: Título Publicación, Comentario, Número de likes.
Parámetro: Id Publicación
*/ 
const getReaccionesPorComentario=async  (req,res)=>{
    try{
        const response=await db.any(`
            SELECT 
                p.pub_titulo as titulo_publicacion,
                c.com_descripcion as comentario,
                count(r.rea_id) as cantidad_reacciones
            from publicacion p
            join comentario c on c.pub_id=p.pub_id
            left join reaccion r on r.com_id=c.com_id
            group by p.pub_titulo, c.com_descripcion
            order by p.pub_titulo, c.com_descripcion;
            `, []
    );
        res.json (response);
    }
    catch(error){
        console.error("error en el reacciones por comentario",error);
        res.status(500).json({error:"error interno del servidor"});
    }
}

/*
Consulta categorías, publicación, comentarios, y el número de likes por comentario.
Campos: Categoría, Título Publicación, Comentario, Número de likes, número de autores de comentarios.
*/

const getCatPubComRea=async (req,res)=>{

    try{
        const response=await db.any(`
            SELECT 
                cat.cat_titulo as categoria,
                p.pub_titulo as titulo_publicacion,
                c.com_descripcion as comentario,
                count(r.rea_id) as cantidad_reacciones
            from categoria cat
            join publicacion p on p.cat_id=cat.cat_id
            join comentario c on c.pub_id=p.pub_id
            join reaccion r on r.com_id=c.com_id
            group by cat.cat_titulo,p.pub_titulo,c.com_descripcion
            order by cat.cat_titulo,p.pub_titulo,c.com_descripcion;
            `, []
        );
        res.json(response);
    }
    catch(error){
        console.error("error en categorias publicaciones ",error);
        res.status(500).json({error:"error interno del servidor"});
    }
}
/*
Consulta de autores, categorías, número de publicación, y número de sus likes 
Campos: Nombre autor, Categoría, Número de publicaciones, y número de likes.
*/
const getAutorCatPubLik= async (req,res)=>{
    try{
        const response=await db.any(`
            SELECT 
                a.aut_nombre as nombre_autor,
                cat.cat_titulo as categoria,
                count(DISTINCT pub.pub_id) as numero_publicaciones,
                count(r.rea_id) as numero_likes
            from autor a
            join publicacion pub on pub.aut_id=a.aut_id
            join categoria cat on cat.cat_id=pub.cat_id
            left join comentario com on com.pub_id=pub.pub_id
            left join reaccion r on r.com_id=com.com_id
            group by a.aut_nombre,cat.cat_titulo
            order by a.aut_nombre,cat.cat_titulo
            `,[]
        );
        res.json(response);
    }
    catch(error){
        console.error("error en autores categorias ",error);
        res.status(500).json({error:"error interno del servidor"});
    }

}

module.exports = {

    getautor,
    getautoComentario,

    getcategoria,
    createcomentario,
    upadtecomentario,
    deletecomentario,
    getPubliComentario,

    getcometario,
    getpublicacion,
    getPublicacionyId,

    getreaccion,
    getpublicaciones,
    getReaccionesPorComentario,
    getCatPubComRea,
    getAutorCatPubLik

}
