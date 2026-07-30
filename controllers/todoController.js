const prisma=require('../utils/prisma');

exports.getTodos=async (req,res)=>{
    try{
        const userId=req.user.userId;
        const todos=await prisma.Todo.findMany({
            where:{userId:userId},
            orderBy:{createdAt:"desc"}

        });
        return res.status(200).json(todos);

    }catch(error){
        console.log("Todo-ları gətirmə xetası:",error);
        return res.status(500).json({message:"Server xetası baş verdi!"});

    }
};

exports.createTodo = async (req, res) => {
    try {
        const { title, deadline } = req.body;

        if (!title) {
            return res.status(400).json({ 
                success: false, 
                message: "Başlıq (title) daxil edilməlidir!" 
            });
        }

        const newTodo = await prisma.todo.create({
            data: {
                title: title,
                deadline: deadline ? new Date(deadline) : null, // Deadline varsa qəbul edirik, yoxdursa null
                userId: req.user.userId // Token-dən gələn istifadəçi ID-si
            }
        });

        return res.status(201).json({
            success: true,
            data: newTodo
        });
    } catch (error) {
        console.log("Todo yaratma xətası:", error);
        return res.status(500).json({ success: false, message: "Server xətası baş verdi!" });
    }
};

exports.updateTodo=async (req,res)=>{
    try{
        const{id}=req.params;
        const{title,complated}=req.body;
        const userId=req.user.userId;

        const todo= await prisma.Todo.findUnique({
            where:{id:parseInt(id)}
        });
        if(!todo|| todo.userId!==userId){
            return res.status(404).json({message:"Tapşırıq tapımadı və ya sizə aid deyil!"})


        }

        const updateTodo=await prisma.Todo.update({
            where:{id:parseInt(id)},
            data:{
                title:title!==undefined?title:todo.title,
                complated:complated!==undefined?complated:todo.complated
            }
        });
        return res.status(200).json(updateTodo);

    }catch(error){
        console.log("Todo  yenilənməsi xetası:",error);
        return res.status(500).json({messsage:"Server xetası baş verdi!"});

    }
};

exports.deleteTodo=async(req,res)=>{
    try{
        const{id}=req.params;
        const userId=req.user.userId;
        const todo=await prisma.Todo.findUnique({
            where:{id:parseInt(id)}
        });
        if(!todo|| todo.userId!==userId){
            return res.status(404).json({message:"Tapşırıq tapımadı və ya sizə aid deyil!"});
        }
        await prisma.Todo.delete({
            where:{id:parseInt(id)}
        });
        return res.status(200).json({message:"Tapşırıq uğurla silindi!"});

    }catch(error){
        console.log("Todo silmə xetası:",error);
        return res.status(500).json({message:"Server xətası baş verdi!"});
    }
};