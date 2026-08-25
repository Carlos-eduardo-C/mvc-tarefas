const tarefasModel = require("../models/tarefasModel");
const moment = require("moment");
const { body, validationResult } = require("express-validator");
const tarefasController = {

    listarTarefas: async (req, res) => {
        res.locals.moment = moment;

        let paginaAtual = req.query.pagina == undefined ? 1 : req.query.pagina;
        let qtdeRegPagina = 5;
        // pagina 1 --> offset 0  (pagina - 1) * qtde --> 0
        // pagina 2 --> offset 5                            5
        // pagina 3 --> offset 10                           10
        let offset = (paginaAtual - 1) * qtdeRegPagina;

        let numPaginas = Math.ceil(await tarefasModel.totalReg() / qtdeRegPagina);


        let notificador = {"paginaAtual":paginaAtual,"numPaginas":numPaginas};

        try {
            const result = await tarefasModel.findAll(offset,qtdeRegPagina);
            console.log(result)
            res.render("pages/index", { listaTarefas: result, "notificador":notificador })
        } catch (erro) {
            console.log(erro);
        }
    },

    novaTarefa: async (req, res) => {
        res.locals.moment = moment;
        res.render("pages/cadastro",
            {
                tituloPagina: "Cadastro de Tarefas", tituloAba: "Cadastro",
                tarefa: {
                    id_tarefa: 0, nome_tarefa: "",
                    prazo_tarefa: "", situacao_tarefa: 1
                }
            });
    },

    manterTarefa: async (req, res) => {
        // adicionar o express validator
        // nome -> 5 a 45 caracteres
        // prazo data válida (hoje ou futuro)
        // situação inteiro de 0 a 4
        const objDados = {
            id : req.body.id,
            nome: req.body.nome,
            prazo: req.body.prazo,
            situacao: req.body.situacao
        }

        try {
            if(objDados.id == 0){
                const result = await tarefasModel.create(objDados);  
            }else{
                const result = await tarefasModel.update(objDados);  
            }
            
            res.redirect("/");
        } catch (erro) {
            console.log(erro);
        }
    },

    editarTarefa: async (req, res) => {
        res.locals.moment = moment;
        //recuperando a querystring
        const id = req.query.id;
        try {
            const result = await tarefasModel.findById(id);
            res.render("pages/cadastro",
                {
                    tituloPagina: "Alterar Tarefa", tituloAba: "Edição de Tarefa",
                    tarefa: result[0]
                });
        } catch (erro) {
            console.log(erro)
        }
    },

    testarInsert: async (req, res) => {
        const objDados = {
        nome: "limpar gabinete PC",
        prazo: "2026-03-23"
    }
    try {
        const result = await tarefasModel.create(objDados);
        res.send(result);
    } catch (erro) {
        console.log(erro);
    }
    },

    exclusaoFisica: async (req, res) => {
        const id = req.query.id;

        try {
            await tarefasModel.delete(id);
            res.redirect("/");
        } catch (erro) {
            console.log(erro);
        }
    },

    exclusaoLogica: async (req, res) => {
        const id = req.query.id;

        try {
            await tarefasModel.deleteLogico(id);
            res.redirect("/");
        } catch (erro) {
            console.log(erro);
        }
    },
}

module.exports = tarefasController;