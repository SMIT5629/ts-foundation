import { Request, Response, RequestHandler } from "express";
import { NoteModel } from "../models/notes.model.js";

const createNote = async (req: Request, res: Response) => {
    try {
        const note = await NoteModel.create(req.body);
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to create note" });
    }
};

const getAllNotes: RequestHandler = async (req, res) => {
    try {
        const notes = await NoteModel.find();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch notes" });
    }
};

const getNoteById: RequestHandler = async (req, res) => {
    try {
        const note = await NoteModel.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch note" });
    }
};

const updateNote: RequestHandler = async (req, res) => {
    try {
        const note = await NoteModel.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: "Failed to update note" });
    }
};

const deleteNote: RequestHandler = async (req, res) => {
    try {
        const note = await NoteModel.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete note" });
    }
};

export {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
};