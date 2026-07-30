const prisma = require('../utils/prisma'); // Prisma client
const bcrypt = require('bcrypt');
const jwt=require('jsonwebtoken');
//1.REGISTER FUNCTION
exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Email və Parolun gəldiyini yoxlayırıq
        if (!email || !password) {
            return res.status(400).json({ message: "Email və parol tələb olunur!" });
        }

        // 2. İstifadəçinin artıq mövcud olub-olmadığını yoxlayırıq (prisma.user kiçik hərf olmalıdır)
        const existingUser = await prisma.user.findUnique({
            where: { email: email }
        });

        if (existingUser) {
            return res.status(400).json({ message: "Bu email artıq qeydiyyatdan keçib!" });
        }

        // 3. Parolu şifrələyirik (Hash)
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Yeni istifadəçini bazada yaradırıq
        const newUser = await prisma.user.create({
            data: {
                email: email,
                password: hashedPassword
            }
        });

        // 5. Uğurlu cavab qaytarırıq (parolu gizlədərək)
        return res.status(201).json({
            message: "İstifadəçi uğurla qeydiyyatdan keçdi!",
            user: {
                id: newUser.id,
                email: newUser.email
            }
        });

    } catch (error) {
        console.log("Qeydiyyat xətası:", error);
        return res.status(500).json({ message: "Server xətası baş verdi!" });
    }
};
//2.LOGIN FUNCTION

exports.login=async(req,res)=>{
    try{
        const{email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({message:"Email və parol daxil edilməlidir"});
        }
        const user=await prisma.user.findUnique({
            where:{email:email}
        });
        if (!user){
            return res.status(400).json({message:"Email və parol yanlışdır!"});
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Email və parol yanlışdır!"});

        }
        const token=jwt.sign(
            {userId:user.id,email:user.email},
            process.env.JWT_SECRET,
            {expiresIn: '30d' }
        );
        return res.status(200).json({
            message:"Giriş uğurludur!",
            token:token,
            user:{
                id:user.Id,
                email:user.email
            }
        });
    }catch(error){
        console.log("Login xətasi:",error);
        return res.status(500).json({message:"Server xetası baş verdi!"});

    }
};