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

module.exports = {

    getautor,
    getautoComentario,
    getcategoria,
    getcometario,
    createcomentario,
    upadtecomentario,
    deletecomentario,
    getpublicacion,
    getPubliComentario,
    getPublicacionyId,
    getreaccion

}