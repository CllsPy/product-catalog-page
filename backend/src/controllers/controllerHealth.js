export async function getHealth(_, res) {
    try {
        res.status(200).json({status: "sucesso"})
    } catch (error) {
        res.status(500).json({ error: error.message})
    }
    
} 