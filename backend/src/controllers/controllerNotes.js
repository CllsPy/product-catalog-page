import Note from "../models/Note.js"


export async function getAllNotes(_, res){
    try {
        const notes = await Note.find().sort({createdAt: -1});
        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function createNote(req, res){
    try {
        console.log(req.body)
        const newNote = await Note.create(req.body);
        res.status(201).json(newNote);
    } catch (error) {
        if(error.code === 11000){
            return res.status(409).json({error: "this title already exists"})
        } 
        res.status(400).json({ erro: error.message });
    }
}

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        const updateNote = await Note.findByIdAndUpdate(
            req.params.id,
            {title, content},
            {
                new: true
            }
        );

        if(!updateNote) return res.status(404).json({message: "Note Not Found"})
        
        res.status(200).json("Note Updated");

    } catch (error) {
        if(error.code === 11000){
            return res.status(409).json({error: "this title already exists"})
        }   
        res.status(500).json({ error: error.message });
    }

}

export async function deleteNote(req, res) {
        try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id,);

        if(!deleteNote) return res.status(404).json({message: "Note Not Found"})
        res.status(200).json({message: "Note Deleted"});

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
    
}

