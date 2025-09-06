import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";
import jwt from "jsonwebtoken";

export async function POST(req : NextRequest) {
    try{

        const { email, password } = await req.json();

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

        if(!existingUser){
            return NextResponse.json({
                message : "User does not exist"
            }, {
                status : 404
            })
        };

        
        const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);

        if(!isPasswordCorrect){
            return NextResponse.json({
                message : "Incorrect password"
            }, {
                status : 401
            })
        };

        const payload = {
            id : existingUser.id,
            name : existingUser.name,
            email : existingUser.email
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET as string,  {
            expiresIn : "1h"
        });

        const response = NextResponse.json({
            message: "Login successful"
        });

        response.cookies.set("token", token, {
            httpOnly: true,
            path: "/",
            maxAge: 60 * 60 
        });

        return response;
    }
    catch(error : any){
        return NextResponse.json({
            error : error.message
        },{
            status : 500
        })
    }
}