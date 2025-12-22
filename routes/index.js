const { Router } = require("express")

const router = Router()
const { } = require('../controllers/blog_controller');
const { getautor,getcategoria,getcometario,getpublicacion,getreaccion,
    createcomentario,upadtecomentario,deletecomentario,getPubliComentario
    ,getautoComentario,getPublicacionyId,getpublicaciones,getReaccionesPorComentario,getCatPubComRea, getAutorCatPubLik } = require("../controllers/blog_controller");

router.get("/", (req, res) => (res.send("MI API DE BLOGS,CREADO POR OSKAR JURADO")));
//Autores
router.get("/autores",getautor)
router.get("/autoresCom",getautoComentario)

//Categoria
router.get("/categoria",getcategoria)

//Comentario
router.get("/comentario",getcometario)
router.post("/comentario",createcomentario)
router.put("/comentario",upadtecomentario)
router.delete("/comentario",deletecomentario)

//Publicacion
router.get("/publicacion",getpublicacion)
router.get("/publicacionCom",getPubliComentario)
router.get("/publicacion/:id",getPublicacionyId)

//Reaccion
router.get("/reaccion",getreaccion)

/*
Consulta publicaciones, y su número de comentarios.
Campos: Título Publicación, Número de Comentarios.
*/
router.get("/publicaciones",getpublicaciones);

/*
Consulta publicación, comentarios, y el número de likes por comentario.
Campos: Título Publicación, Comentario, Número de likes.
Parámetro: Id Publicación
*/ 

router.get("/reaccionesComentarios",getReaccionesPorComentario);

/*
Consulta categorías, publicación, comentarios, y el número de likes por comentario.
Campos: Categoría, Título Publicación, Comentario, Número de likes, número de autores de comentarios.
*/
router.get("/catPubComRea",getCatPubComRea);

/*Consulta de autores, categorías, número de publicación, y número de sus likes 
Campos: Nombre autor, Categoría, Número de publicaciones, y número de likes.
*/
router.get("/autorCatPubLi",getAutorCatPubLik);



module.exports = router