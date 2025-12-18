const { Router } = require("express")

const router = Router()
const { } = require('../controllers/blog_controller');
const { getautor,getcategoria,getcometario,getpublicacion,getreaccion,
    createcomentario,upadtecomentario,deletecomentario,getPubliComentario,getautoComentario,getPublicacionyId  } = require("../controllers/blog_controller");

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






module.exports = router