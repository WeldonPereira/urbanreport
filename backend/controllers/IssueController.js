import getToken from "../helpers/get-token.js";
import Issue from "../models/Issue.js";
import getUserByToken from "../helpers/get-user-by-token.js";
import { isValidObjectId } from "mongoose";

class IssueController {
  static async create(req, res) {
    const { title, description, category, address } = req.body;
    const images = req.files;

    const requiredFields = { title, description, category, address };
    for (const [key, value] of Object.entries(requiredFields)) {
      if (!value) {
        return res
          .status(422)
          .json({ message: `O campo ${key} é obrigatório!` });
      }
    }

    if (!images || images.length === 0) {
      return res
        .status(422)
        .json({ message: "A imagem da ocorrência é obrigatória!" });
    }

    const token = getToken(req);
    const user = await getUserByToken(token);

    const issue = new Issue({
      title,
      description,
      category,
      address,
      status: "open",
      images: [],
      user: {
        _id: user._id,
        name: user.name,
        image: user.image,
        phone: user.phone,
      },
    });

    images.map((image) => {
      issue.images.push(image.filename);
    });

    try {
      const newIssue = await issue.save();
      res.status(201).json({
        message: "Ocorrência registrada com sucesso!",
        newIssue,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const issues = await Issue.find().sort("-createdAt");
      res.status(200).json({ issues });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar as ocorrências." });
    }
  }

  static async getAllUserIssues(req, res) {
    try {
      const token = getToken(req);
      const user = await getUserByToken(token);

      const issues = await Issue.find({ "user._id": user._id }).sort(
        "-createdAt",
      );
      res.status(200).json({ issues });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar seus relatos." });
    }
  }

  static async getIssueById(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const issue = await Issue.findById(id);

      if (!issue) {
        return res.status(404).json({ message: "Ocorrência não encontrada!" });
      }

      res.status(200).json({ issue });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar detalhes." });
    }
  }

  static async removeIssueById(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const issue = await Issue.findById(id);

      if (!issue) {
        return res.status(404).json({ message: "Ocorrência não encontrada!" });
      }

      const token = getToken(req);
      const user = await getUserByToken(token);

      if (issue.user._id.toString() !== user._id.toString()) {
        return res.status(422).json({ message: "Acesso negado!" });
      }

      await Issue.findByIdAndDelete(id);
      res.status(200).json({ message: "Relato removido com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: "Erro ao remover o relato." });
    }
  }

  static async updateIssue(req, res) {
    const { id } = req.params;
    const { title, description, category, address, status } = req.body;
    const images = req.files;
    const updateData = {};

    const issue = await Issue.findById(id);
    if (!issue) return res.status(404).json({ message: "Não encontrada!" });

    const token = getToken(req);
    const user = await getUserByToken(token);

    if (issue.user._id.toString() !== user._id.toString()) {
      return res.status(422).json({ message: "Acesso negado!" });
    }

    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (category) updateData.category = category;
    if (address) updateData.address = address;
    if (status) updateData.status = status;

    if (images && images.length > 0) {
      updateData.images = [];
      images.map((image) => updateData.images.push(image.filename));
    }

    try {
      await Issue.findByIdAndUpdate(id, updateData);
      res.status(200).json({ message: "Relato atualizado!" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async upvoteIssue(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id))
      return res.status(422).json({ message: "ID inválido" });

    try {
      const issue = await Issue.findById(id);
      const token = getToken(req);
      const user = await getUserByToken(token);

      if (issue.user._id.equals(user._id)) {
        return res
          .status(422)
          .json({ message: "Você não pode apoiar seu próprio relato." });
      }

      if (issue.upvotes.includes(user._id)) {
        return res
          .status(422)
          .json({ message: "Você já está apoiando esta ocorrência." });
      }

      issue.upvotes.push(user._id);
      await Issue.findByIdAndUpdate(id, issue);

      res.status(200).json({
        message: "Obrigado pelo apoio! Isso ajuda a ganhar visibilidade.",
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async concludeIssue(req, res) {
    const { id } = req.params;

    try {
      const issue = await Issue.findById(id);
      const token = getToken(req);
      const user = await getUserByToken(token);

      if (!issue.user._id.equals(user._id)) {
        return res.status(422).json({ message: "Ação não permitida." });
      }

      issue.status = "resolved";
      await Issue.findByIdAndUpdate(id, issue);

      res
        .status(200)
        .json({ message: "Que ótimo! Problema marcado como resolvido." });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async addComment(req, res) {
    const id = req.params.id;
    const { text } = req.body;
    const token = req.headers.authorization.split(" ")[1];
    const user = await getUserByToken(token);

    if (!text) {
      return res.status(422).json({ message: "O comentário é obrigatório!" });
    }

    try {
      const issue = await Issue.findById(id);

      if (!issue) {
        return res.status(404).json({ message: "Ocorrência não encontrada!" });
      }

      const comment = {
        text,
        userId: user._id,
        userName: user.name,
        createdAt: new Date(),
      };

      issue.comments.push(comment);
      await issue.save();

      res.status(200).json({
        message: "Comentário enviado com sucesso!",
        issue,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao adicionar comentário." });
    }
  }
}

export default IssueController;
