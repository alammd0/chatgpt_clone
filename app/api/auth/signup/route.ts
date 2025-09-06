import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req : NextRequest){
    try{
        const { name, email, password } = await req.json();

        if(!email || !password){
            return NextResponse.json({
                message : "Please provide email and password"
            }, {
                status : 400
            })
        };

        // check if user exits or not 
        const existingUser = await prisma.user.findUnique({
            where : {
                email : email
            }
        });

        if(existingUser){
            return NextResponse.json({
                message : "User already exists"
            },  {
                status : 409
            })
        }

        // if user not exits then hashed the password 
        const hashedPassword = await bcrypt.hash(password, 10);

        // create user 
        const newUser = await prisma.user.create({
            data : {
                name : name,
                email : email,
                password : hashedPassword
            }
        });


        return NextResponse.json({
            message : "User created successfully",
            user : {
                id : newUser.id,
                name : newUser.name,
                email : newUser.email
            }
        })

    }
    catch(error : any){
        return NextResponse.json({
            error : error.message
        }, {
            status : 500
        })
    }
}