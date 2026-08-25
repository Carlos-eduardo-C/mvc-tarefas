var express = require("express");
var router = express.Router();
const { tarefasModel } = require("../models/tarefasModel"); //usar sempre o {}
const { tarefasController } = require("../controllers/tarefasController"); //usar sempre o {}
const moment = require("moment");
moment.locale('pt-br');

router.get("/", function (req, res) {
    tarefasController.listarTarefas(req, res);
});

router.get("/nova-tarefa", (req, res) => {    
    tarefasController.novaTarefa(req, res);
});

router.post("/manter-tarefa", (req, res) => {
    tarefasController.manterTarefa(req, res);
})


router.get("/editar", (req, res) => {
    tarefasController.editarTarefa(req, res);
});


router.get("/teste-insert", (req, res) => {
    tarefasController.testarInsert(req, res);
});

// exclusão física
router.get("/excluir", (req, res) => {
    tarefasController.exclusaoFisica(req, res);
});

// exclusão lógica
router.get("/excluir-logico", async (req, res) => {
    tarefasController.exclusaoLogica(req, res);
});

module.exports = router;